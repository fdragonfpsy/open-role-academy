// Design screenshots (docs/DESIGN.md §4): key pages in en and de at 1280 px and 390 px.
// Usage: npm run build, then `npm run screenshots -- [label]` (starts `astro preview` itself if BASE_URL is not answering).
// Output: reports/screenshots/<label>/<page>-<lang>-<width>.png (gitignored). Env: BASE_URL, E2E_CHROME_PATH.
import { createRequire } from 'node:module';
import { mkdirSync } from 'node:fs';
import { spawn } from 'node:child_process';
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
      await ctx.close();
    }
  }
} finally {
  await browser.close();
  server?.kill();
}
console.log(`screenshots written to ${out}`);
