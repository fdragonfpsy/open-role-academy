// L1 recall-before-reveal (docs/LEARNING-DESIGN.md §3): keyboard-only e2e on a unit page, en and de.
// Reveal path: prompt -> notes -> "Show takeaways" -> focus on the self-check -> tick a point -> score -> on to the mastery check.
// Skip path: "Skip and show" opens the list at once. Without JS the list renders as authored. Env: BASE_URL.
import { createRequire } from 'node:module';
import { launchOptions } from './launch.mjs';

const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const BASE = process.env.BASE_URL ?? 'http://localhost:4321';
const UNIT = 'account-management-upselling-foundation';

const failures = [];
const check = (ok, msg) => {
  if (!ok) failures.push(msg);
  console.log(`${ok ? 'ok  ' : 'FAIL'} ${msg}`);
};

async function tabTo(page, pred, what, arg) {
  for (let i = 0; i < 150; i++) {
    await page.keyboard.press('Tab');
    if (await page.evaluate(pred, arg)) return true;
  }
  check(false, `could not reach ${what} by Tab`);
  return false;
}

const T = {
  en: { reveal: 'Show takeaways', skip: 'Skip and show', legend: 'Which of these points did you have?', score: (h, n) => `You had ${h} of ${n} points.` },
  de: { reveal: 'Kernpunkte anzeigen', skip: 'Überspringen und anzeigen', legend: 'Welche dieser Punkte hattest du?', score: (h, n) => `Du hattest ${h} von ${n} Punkten.` },
};

async function openUnit(browser, lang, opts = {}) {
  const context = await browser.newContext(opts);
  const page = await context.newPage();
  const errors = [];
  page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
  page.on('pageerror', (e) => errors.push(String(e)));
  await page.goto(`${BASE}${lang === 'de' ? '/de' : ''}/units/${UNIT}`);
  return { context, page, errors };
}

async function revealPath(browser, lang) {
  const tag = `[${lang}]`;
  const t = T[lang];
  const { context, page, errors } = await openUnit(browser, lang, { reducedMotion: 'reduce' });
  await page.waitForSelector('[data-recall-panel]');

  const total = await page.locator('section[data-recall] ul > li').count();
  check(total >= 2, `${tag} takeaways section wrapped (${total} points)`);
  check(await page.locator('section[data-recall] ul').isHidden(), `${tag} takeaways hidden before recall`);
  const prompt = await page.locator('[data-recall-panel] p').first().innerText();
  check(prompt.includes(String(total)), `${tag} prompt names the number of points`);

  // Notes field: labelled, reachable, typing works.
  check((await page.locator('[data-recall-panel] label').count()) === 1, `${tag} notes field has a label`);
  await tabTo(page, () => document.activeElement?.tagName === 'TEXTAREA', 'notes field');
  await page.keyboard.type('keep customers, useful contact');

  // Targets at least 24 px; no animation or transition under reduced motion.
  const sizes = await page.$$eval('[data-recall-panel] button', (bs) => bs.map((b) => b.getBoundingClientRect().height));
  check(sizes.length === 2 && sizes.every((h) => h >= 24), `${tag} reveal/skip targets ≥ 24 px (${sizes.join(', ')})`);

  await tabTo(page, (label) => document.activeElement?.textContent === label, 'show-takeaways button', t.reveal);
  await page.keyboard.press('Enter');
  await page.waitForSelector('[data-recall-check]');
  check(await page.evaluate(() => document.activeElement?.hasAttribute('data-recall-check')), `${tag} reveal moves focus to the self-check`);
  check(await page.locator('section[data-recall] ul').isVisible(), `${tag} takeaways visible after reveal`);
  check((await page.locator('[data-recall-check] legend').innerText()) === t.legend, `${tag} self-check legend`);
  check((await page.locator('textarea').inputValue()).includes('useful contact'), `${tag} notes stay visible for comparison`);
  check((await page.locator('[data-recall-score]').getAttribute('aria-live')) === 'polite', `${tag} score is an aria-live region`);

  await page.keyboard.press('Tab');
  check(await page.evaluate(() => document.activeElement?.type === 'checkbox'), `${tag} Tab reaches the first point`);
  await page.keyboard.press('Space');
  await page.keyboard.press('Tab');
  await page.keyboard.press('Space');
  await page.waitForFunction((s) => document.querySelector('[data-recall-score]')?.textContent === s, t.score(2, total));
  check(true, `${tag} self-score updates (${t.score(2, total)})`);
  const labelH = await page.$eval('[data-recall-check] label', (l) => l.getBoundingClientRect().height);
  check(labelH >= 24, `${tag} checkbox label target ≥ 24 px (${labelH})`);
  const motion = await page.$$eval('[data-recall-check], [data-recall-check] *', (els) =>
    els.every((e) => {
      const s = getComputedStyle(e);
      // The global reduced-motion reset sets 0.01 ms; anything up to 1 ms counts as no motion.
      return s.animationName === 'none' && parseFloat(s.transitionDuration) <= 0.001;
    }),
  );
  check(motion, `${tag} no animation or transition in the recall section`);

  // Nothing stored: the self-check and notes leave localStorage untouched.
  const stored = await page.evaluate(() => Object.keys(localStorage).filter((k) => /recall/i.test(k)));
  check(stored.length === 0, `${tag} nothing stored for recall`);

  // Keyboard path continues to the mastery check (without onboarding it offers a "start learning first" link).
  await page.waitForFunction(() => [...document.querySelectorAll('astro-island')].every((i) => !i.hasAttribute('ssr')));
  const reached = await tabTo(page, () => document.activeElement?.closest('section')?.getAttribute('aria-labelledby') === 'mastery', 'mastery check section');
  if (reached) check(true, `${tag} keyboard path continues to the mastery check`);
  check(errors.length === 0, `${tag} no console errors${errors.length ? ': ' + errors.join(' | ') : ''}`);
  await context.close();
}

async function skipPath(browser, lang) {
  const tag = `[${lang}] skip:`;
  const t = T[lang];
  const { context, page } = await openUnit(browser, lang);
  await page.waitForSelector('[data-recall-panel]');
  await tabTo(page, (label) => document.activeElement?.textContent === label, 'skip button', t.skip);
  await page.keyboard.press('Enter');
  await page.waitForSelector('[data-recall-panel]', { state: 'detached' });
  check(await page.locator('section[data-recall] ul').isVisible(), `${tag} takeaways visible`);
  check(await page.evaluate(() => document.activeElement?.tagName === 'UL'), `${tag} focus moves to the list`);
  check((await page.locator('section[data-recall] input[type=checkbox]').count()) === 0, `${tag} no self-check after skipping`);
  await context.close();
}

async function noJs(browser, lang) {
  const tag = `[${lang}] no-JS:`;
  const { context, page } = await openUnit(browser, lang, { javaScriptEnabled: false });
  check((await page.locator('[data-recall-panel]').count()) === 0, `${tag} no recall panel`);
  // Since D3 the section is wrapped at build time, so the list is present and visible without JavaScript.
  const list = page.locator('[data-recall-root] > section[data-recall] > ul').last();
  const items = await list.locator('li').count();
  check(items >= 2 && (await list.isVisible()), `${tag} takeaways render as authored (${items})`);
  await context.close();
}

const browser = await chromium.launch(launchOptions(chromium));
try {
  for (const lang of ['en', 'de']) {
    await revealPath(browser, lang);
    await skipPath(browser, lang);
    await noJs(browser, lang);
  }
} finally {
  await browser.close();
}
if (failures.length) {
  console.error(`\n${failures.length} check(s) failed`);
  process.exit(1);
}
console.log('\nAll recall e2e checks passed');
