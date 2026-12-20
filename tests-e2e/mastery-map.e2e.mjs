// Keyboard-only e2e for L2 (en and de): mastery map on the dashboard, "Hide game elements" setting (persists, keeps plain
// progress text), level-up moment after a mastery check (shown once per level, plain line when hidden, no animation under
// reduced motion). Usage: `npm run e2e` (builds and serves the site if nothing answers on BASE_URL). Requires `playwright`.
import { createRequire } from 'node:module';
import { launchOptions } from './launch.mjs';

const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const BASE = process.env.BASE_URL ?? 'http://localhost:4321';
const KEY = 'open-role-academy.progress.v1';
const SETTINGS = 'open-role-academy.settings.v1';
const BOUND = { foundation: 800, practitioner: 1100, advanced: 1400 };

const failures = [];
const check = (ok, msg) => {
  if (!ok) failures.push(msg);
  console.log(`${ok ? 'ok  ' : 'FAIL'} ${msg}`);
};

async function tabTo(page, pred, what) {
  for (let i = 0; i < 200; i++) {
    await page.keyboard.press('Tab');
    if (await page.evaluate(pred)) return true;
  }
  check(false, `could not reach ${what} by Tab`);
  return false;
}

const T = {
  en: { targets: /^\d+ of \d+ targets reached$/, levelUp: 'Level up', hideLabel: 'Hide game elements' },
  de: { targets: /^\d+ von \d+ Zielen erreicht$/, levelUp: 'Neues Niveau', hideLabel: 'Spielelemente ausblenden' },
};

/** Answer the whole mastery check correctly, using the keyboard on the correct inputs (answers read from the island props). */
async function passMasteryCheck(page) {
  await page.waitForFunction(() => [...document.querySelectorAll('astro-island')].every((i) => !i.hasAttribute('ssr')));
  const items = await page.evaluate(() => {
    const un = (v) => {
      if (!Array.isArray(v)) return v;
      const [t, x] = v;
      if (t === 1) return x.map(un);
      if (x && typeof x === 'object' && !Array.isArray(x)) return Object.fromEntries(Object.entries(x).map(([k, y]) => [k, un(y)]));
      return x;
    };
    const island = [...document.querySelectorAll('astro-island')].find((i) => (i.getAttribute('component-url') ?? '').includes('MasteryCheck'));
    const props = JSON.parse(island.getAttribute('props')); // top level is a plain object whose values are wrapped
    return un(props.items);
  });
  await tabTo(page, () => document.activeElement?.tagName === 'BUTTON' && document.activeElement.closest('section')?.getAttribute('aria-labelledby') === 'mastery', 'mastery start button');
  await page.keyboard.press('Enter');
  await page.waitForSelector('fieldset');
  for (let n = 0; n < 8 && (await page.locator('fieldset').count()); n++) {
    await page.waitForFunction(() => document.activeElement?.tagName === 'P' && document.activeElement.getAttribute('tabindex') === '-1');
    const stem = await page.evaluate(() => document.activeElement.textContent);
    const item = items.find((i) => i.stem === stem);
    if (!item) {
      check(false, `item for stem "${stem.slice(0, 40)}" found in island props`);
      return;
    }
    for (const [i, o] of item.options.entries()) {
      if (!o.correct) continue;
      await page.evaluate((id) => document.getElementById(id).focus(), `q-${item.id}-${i}`);
      await page.keyboard.press('Space');
    }
    await page.waitForSelector('form button[type=submit]:not([disabled])');
    await page.keyboard.press('Enter');
    await page.waitForSelector('[role=status][aria-live=polite]');
    await page.waitForFunction(() => document.activeElement?.type === 'submit');
    const before = await page.locator('fieldset').first().innerText().catch(() => '');
    await page.keyboard.press('Enter');
    await page.waitForFunction((prev) => { const f = document.querySelector('fieldset'); return !f || f.innerText !== prev; }, before);
  }
  await page.waitForSelector('[role=status][tabindex="-1"]');
}

const seed = (page, comp, level, withSeen) =>
  page.evaluate(([key, comp, level, bound, withSeen]) => {
    const s = JSON.parse(localStorage.getItem(key));
    s.competencies[comp] = { rating: bound + 80, correctByLevel: { foundation: 0, practitioner: 0, advanced: 0, [level]: 1 }, answered: 1, answeredItems: [] };
    if (withSeen === null) delete s.seenLevels;
    else if (withSeen) s.seenLevels = { ...(s.seenLevels ?? {}), [comp]: level };
    localStorage.setItem(key, JSON.stringify(s));
  }, [KEY, comp, level, BOUND[level], withSeen]);

async function run(browser, lang) {
  const prefix = lang === 'de' ? '/de' : '';
  const tag = `[${lang}]`;
  const t = T[lang];
  // German run uses reduced motion: the level-up must not animate there.
  const ctx = await browser.newContext(lang === 'de' ? { reducedMotion: 'reduce' } : {});
  const page = await ctx.newPage();
  const errors = [];
  page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
  page.on('pageerror', (e) => errors.push(String(e)));

  await page.goto(`${BASE}${prefix}/start`);
  await page.waitForSelector('form input[type=radio]');
  await tabTo(page, () => document.activeElement?.type === 'submit', 'start button');
  await page.keyboard.press('Tab');
  await page.keyboard.press('Enter');
  await page.waitForSelector(`a[href="${prefix}/dashboard"]`);

  // Map on the dashboard.
  await page.goto(`${BASE}${prefix}/dashboard`);
  await page.waitForSelector('[data-testid=mastery-map]');
  check((await page.getAttribute('[data-testid=mastery-map]', 'data-game')) === 'on', `${tag} map styling on by default`);
  const progress = (await page.locator('[data-testid=progress]').innerText()).trim();
  check(t.targets.test(progress), `${tag} progress reads "X of Y targets reached" ("${progress}")`);
  check(!/points|punkte/i.test(await page.locator('main').innerText()), `${tag} no points shown`);
  const chips = await page.locator('[data-testid=map-status]').count();
  check(chips >= 1 && chips === (await page.locator('[data-testid=mastery-map] > li').count()), `${tag} every competency has a status word (${chips})`);
  check((await page.locator('[data-testid=mastery-map] [role=meter]').count()) === chips, `${tag} every competency keeps its accessible meter`);
  const link = page.locator('[data-testid=mastery-map] a[href^="#map-"]').first();
  if (await link.count()) {
    await tabTo(page, () => document.activeElement?.getAttribute('href')?.startsWith('#map-'), 'prerequisite link');
    await page.keyboard.press('Enter');
    check(await page.evaluate(() => /^#map-/.test(location.hash) && !!document.querySelector(location.hash)), `${tag} prerequisite link jumps to its competency`);
  } else console.log(`note ${tag} no prerequisite links for this role (nothing to test)`);

  // Hide game elements: reachable by keyboard, persists, keeps plain progress text.
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.evaluate(() => document.activeElement?.blur());
  await tabTo(page, () => document.activeElement?.type === 'checkbox' && !!document.activeElement.closest('section[aria-labelledby=settings-title]'), 'hide-game checkbox');
  check((await page.evaluate(() => document.activeElement.labels?.[0]?.textContent ?? '')).includes(t.hideLabel), `${tag} checkbox has the label "${t.hideLabel}"`);
  await page.keyboard.press('Space');
  await page.waitForFunction(() => document.querySelector('[data-testid=mastery-map]')?.getAttribute('data-game') === 'off');
  check((await page.locator('[data-testid=map-status]').count()) === 0, `${tag} status chips hidden`);
  check(t.targets.test((await page.locator('[data-testid=progress]').innerText()).trim()), `${tag} plain progress text stays`);
  check((await page.locator('[data-testid=mastery-map] [role=meter]').count()) >= 1, `${tag} plain bars stay`);
  check((await page.evaluate((k) => JSON.parse(localStorage.getItem(k)).hideGame, SETTINGS)) === true, `${tag} setting stored locally`);
  await page.reload();
  await page.waitForSelector('[data-testid=mastery-map]');
  check((await page.getAttribute('[data-testid=mastery-map]', 'data-game')) === 'off', `${tag} setting persists after reload`);
  await page.evaluate((k) => localStorage.removeItem(k), SETTINGS);

  // Level-up after a mastery check: go to the recommended unit, seed a state one correct answer short of mastery.
  await page.goto(`${BASE}${prefix}/dashboard`);
  await page.waitForSelector('#next-title ~ a');
  const unitHref = await page.locator('#next-title ~ a').getAttribute('href');
  await page.goto(`${BASE}${unitHref}`);
  const { competency, level } = await page.evaluate(() => {
    const island = [...document.querySelectorAll('astro-island')].find((i) => (i.getAttribute('component-url') ?? '').includes('MasteryCheck'));
    const p = JSON.parse(island.getAttribute('props'));
    return { competency: p.competency[1], level: p.level[1] };
  });
  await seed(page, competency, level, null);
  await page.reload();
  await passMasteryCheck(page);
  const up = page.locator('[data-testid=level-up]');
  check((await up.count()) === 1 && (await up.innerText()).includes(t.levelUp), `${tag} level-up moment shown after the check`);
  const anim = await up.evaluate((el) => getComputedStyle(el).animationName);
  check(lang === 'de' ? anim === 'none' : anim !== 'none', `${tag} animation ${lang === 'de' ? 'off under reduced motion' : 'on otherwise'} (${anim})`);
  check(await page.evaluate(() => document.activeElement?.getAttribute('role') === 'status'), `${tag} result panel (aria status) has focus`);
  const seen = await page.evaluate(([k, c]) => JSON.parse(localStorage.getItem(k)).seenLevels?.[c], [KEY, competency]);
  check(seen === level, `${tag} celebrated level stored (${seen})`);

  // Not twice: reset the competency but keep the flag.
  await seed(page, competency, level, true);
  await page.reload();
  await passMasteryCheck(page);
  check((await page.locator('[data-testid=level-up]').count()) === 0, `${tag} no second level-up for the same level`);

  // Hidden: plain line instead of the moment.
  await page.evaluate(([k, s]) => localStorage.setItem(k, s), [SETTINGS, JSON.stringify({ hideGame: true })]);
  await seed(page, competency, level, null);
  await page.reload();
  await passMasteryCheck(page);
  check((await page.locator('[data-testid=level-up]').count()) === 0 && (await page.locator('[data-testid=level-now]').count()) === 1, `${tag} hidden: plain level line, no moment`);

  check(errors.length === 0, `${tag} no console errors${errors.length ? ': ' + errors.join(' | ') : ''}`);
  await ctx.close();
}

const browser = await chromium.launch(launchOptions(chromium));
try {
  for (const lang of ['en', 'de']) await run(browser, lang);
} finally {
  await browser.close();
}
if (failures.length) {
  console.error(`\n${failures.length} check(s) failed`);
  process.exit(1);
}
console.log('\nAll mastery-map e2e checks passed');
