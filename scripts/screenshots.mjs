// Design screenshots (docs/DESIGN.md §4): key pages in en and de at 1280 px and 390 px.
// Usage: npm run build, then `npm run screenshots -- [label]` (starts `astro preview` itself if BASE_URL is not answering).
// Output: reports/screenshots/<label>/<page>-<lang>-<width>.png (gitignored). Env: BASE_URL, E2E_CHROME_PATH.
import { createRequire } from 'node:module';
import { mkdirSync } from 'node:fs';
import { spawn, spawnSync } from 'node:child_process';
import { launchOptions } from '../tests-e2e/launch.mjs';

const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const BASE = process.env.BASE_URL ?? 'http://localhost:4321';
const KEY = 'open-role-academy.progress.v1';
const label = process.argv[2] ?? 'current';
const out = `reports/screenshots/${label}`;
mkdirSync(out, { recursive: true });

const UNIT = '/units/information-security-basics-foundation';
const pages = [
  { name: 'home', path: '/' },
  { name: 'start', path: '/start' },
  { name: 'catalog', path: '/catalog' },
  { name: 'dashboard-empty', path: '/dashboard' },
  { name: 'dashboard-progress', path: '/dashboard', seed: true },
  { name: 'unit', path: UNIT, full: true },
  { name: 'mastery', path: UNIT, anchor: '#mastery' },
];
const widths = [
  { w: 1280, h: 800 },
  { w: 390, h: 844 },
];

async function up() {
  try {
    return (await fetch(`${BASE}/`)).ok;
  } catch {
    return false;
  }
}


/** D4: quiz states on a unit page (pre-question, mastery check before/selected/checked right/checked wrong, result). */
async function quizStates(page, prefix, lang, w) {
  const shot = (name, loc) => loc.screenshot({ path: `${out}/${name}-${lang}-${w}.png` });
  await page.goto(`${BASE}${prefix}/start`);
  await page.waitForSelector('form input[type=radio]');
  await page.locator('form button[type=button]').first().click();
  await page.waitForSelector(`a[href="${prefix}/dashboard"]`);
  await page.goto(`${BASE}${prefix}${UNIT}`);
  await page.waitForFunction(() => [...document.querySelectorAll('astro-island')].every((i) => !i.hasAttribute('ssr')));
  const pre = page.locator('[data-prequestion-panel]');
  await pre.waitFor();
  await shot('prequestion', pre);
  await pre.locator('input').first().check();
  await pre.locator('[data-prequestion-lock]').click();
  await shot('prequestion-locked', pre);
  await page.locator('[data-prequestion-answer]').waitFor();
  await shot('prequestion-answer', page.locator('[data-prequestion-answer]'));
  const items = await page.evaluate(() => {
    const un = (v) => {
      if (!Array.isArray(v)) return v;
      const [t, x] = v;
      if (t === 1) return x.map(un);
      if (x && typeof x === 'object' && !Array.isArray(x)) return Object.fromEntries(Object.entries(x).map(([k, y]) => [k, un(y)]));
      return x;
    };
    const island = [...document.querySelectorAll('astro-island')].find((i) => (i.getAttribute('component-url') ?? '').includes('MasteryCheck'));
    return un(JSON.parse(island.getAttribute('props')).items);
  });
  const sec = page.locator('section[aria-labelledby=mastery]');
  await shot('mastery-start', sec);
  await sec.locator('button').click();
  for (let n = 0; n < 8 && (await page.locator('fieldset').count()); n++) {
    await page.waitForFunction(() => document.activeElement?.tagName === 'P');
    const stem = await page.evaluate(() => document.activeElement.textContent);
    const item = items.find((i) => i.stem === stem);
    const wantRight = n !== 1; // second question is answered wrongly, to show both states
    const picks = item.options.flatMap((o, i) => (o.correct === wantRight ? [i] : [])).slice(0, item.type === 'multi' ? 9 : 1);
    if (n === 0) await shot('quiz-empty', sec);
    for (const i of picks) await page.locator(`#q-${item.id}-${i}`).check();
    if (n <= 1) await shot(`quiz-selected-${n}`, sec);
    await page.locator('form button[type=submit]').click();
    await page.waitForSelector('[role=status][aria-live=polite]');
    if (n <= 1) await shot(`quiz-checked-${n}`, sec);
    await page.locator('form button[type=submit]').click();
    await page.waitForTimeout(150);
  }
  await page.waitForSelector('[role=status][tabindex="-1"]');
  await page.waitForTimeout(700);
  await shot('quiz-result', sec);
}

let server;
if (!(await up())) {
  const port = new URL(BASE).port || '4321';
  server = spawn('npx', ['astro', 'preview', '--host', '127.0.0.1', '--port', port], { stdio: 'ignore' });
  for (let i = 0; i < 60 && !(await up()); i++) await new Promise((r) => setTimeout(r, 1000));
}

const browser = await chromium.launch(launchOptions(chromium));
try {
  for (const lang of ['en', 'de']) {
    const prefix = lang === 'de' ? '/de' : '';
    for (const { w, h } of widths) {
      const ctx = await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1 });
      const page = await ctx.newPage();
      await page.goto(`${BASE}${prefix}/`);
      for (const p of pages) {
        // Seeded progress: onboarding with "skip placement" for the default role and level.
        if (p.seed) {
          await page.goto(`${BASE}${prefix}/start`);
          await page.waitForSelector('form input[type=radio]');
          await page.locator('form button[type=button]').first().click();
          await page.waitForSelector(`a[href="${prefix}/dashboard"]`);
        } else if (p.name === 'dashboard-empty') {
          await page.evaluate((k) => localStorage.removeItem(k), KEY);
        }
        await page.goto(`${BASE}${prefix}${p.path}`);
        await page.waitForLoadState('networkidle');
        if (p.anchor) await page.locator(p.anchor).scrollIntoViewIfNeeded();
        await page.screenshot({ path: `${out}/${p.name}-${lang}-${w}.png`, fullPage: p.full === true ? false : !p.anchor });
      }
      await quizStates(page, prefix, lang, w);
      await ctx.close();
    }
  }
} finally {
  await browser.close();
  if (server) {
    // `astro preview` daemonises: killing the npx wrapper leaves the server running (and stale after the next build).
    spawnSync('npx', ['astro', 'preview', 'stop'], { stdio: 'ignore' });
    server.kill();
  }
}
console.log(`screenshots written to ${out}`);
