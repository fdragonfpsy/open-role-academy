// L3 pre-question (docs/LEARNING-DESIGN.md §3): keyboard-only e2e on a unit page, en and de.
// Guess path: panel before the text -> Tab to an option -> select -> "Lock in my guess" -> status message ->
// "See the answer now" -> focus on the answer panel after the text. Skip path: "Skip" removes the panel and keeps
// focus before the text. Without JS the page is unchanged. Nothing is stored. Env: BASE_URL.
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
  en: { title: 'Quick guess before you start', lock: 'Lock in my guess', skip: 'Skip', locked: 'Guess noted. Read on: the answer comes after the text.', jump: 'See the answer now', answer: 'Back to your guess', correct: 'Correct:' },
  de: { title: 'Kurz raten, bevor du startest', lock: 'Meinen Tipp festhalten', skip: 'Überspringen', locked: 'Tipp notiert. Lies weiter: Die Antwort kommt nach dem Text.', jump: 'Antwort jetzt ansehen', answer: 'Zurück zu deinem Tipp', correct: 'Richtig ist:' },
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

async function guessPath(browser, lang) {
  const tag = `[${lang}]`;
  const t = T[lang];
  const { context, page, errors } = await openUnit(browser, lang, { reducedMotion: 'reduce' });
  await page.waitForSelector('[data-prequestion-panel]');

  check((await page.locator('[data-prequestion-panel] h2').innerText()) === t.title, `${tag} panel heading`);
  const order = await page.evaluate(() => {
    const panel = document.querySelector('[data-prequestion-panel]');
    const root = document.querySelector('[data-recall-root]');
    return !!(panel && root && panel.compareDocumentPosition(root) & Node.DOCUMENT_POSITION_FOLLOWING);
  });
  check(order, `${tag} panel comes before the unit text`);
  check((await page.locator('[data-prequestion-answer]').count()) === 0, `${tag} no answer before a guess`);
  const group = await page.$eval('[data-prequestion-panel] [role=radiogroup], [data-prequestion-panel] [role=group]', (g) => ({ name: document.getElementById(g.getAttribute('aria-labelledby') ?? '')?.textContent ?? '', inputs: g.querySelectorAll('input').length }));
  check(group.name.length > 5 && group.inputs >= 2, `${tag} options form a labelled group (${group.inputs} inputs)`);
  check(await page.locator('[data-prequestion-lock]').isDisabled(), `${tag} lock button disabled until an option is chosen`);

  // Targets at least 24 px, no animation under reduced motion.
  const sizes = await page.$$eval('[data-prequestion-panel] label, [data-prequestion-panel] button', (els) => els.map((e) => e.getBoundingClientRect().height));
  check(sizes.length >= 4 && sizes.every((h) => h >= 24), `${tag} options and buttons ≥ 24 px (${sizes.map((h) => Math.round(h)).join(', ')})`);
  const motion = await page.$$eval('[data-prequestion-panel], [data-prequestion-panel] *', (els) =>
    els.every((e) => {
      const s = getComputedStyle(e);
      return s.animationName === 'none' && parseFloat(s.transitionDuration) <= 0.001;
    }),
  );
  check(motion, `${tag} no animation or transition`);

  await tabTo(page, () => { const e = document.activeElement; return !!e?.closest('[data-prequestion-panel]') && (e.type === 'radio' || e.type === 'checkbox'); }, 'first option');
  await page.keyboard.press('Space');
  check(await page.locator('[data-prequestion-lock]').isEnabled(), `${tag} choosing an option enables the lock button`);
  await tabTo(page, (label) => document.activeElement?.textContent === label, 'lock button', t.lock);
  await page.keyboard.press('Enter');
  await page.waitForSelector('[data-prequestion-locked]');
  check(await page.evaluate(() => document.activeElement?.hasAttribute('data-prequestion-locked')), `${tag} focus moves to the status message`);
  check((await page.locator('[data-prequestion-locked] p').innerText()) === t.locked, `${tag} status message`);
  check((await page.locator('[data-prequestion-locked]').getAttribute('role')) === 'status', `${tag} status message has role=status`);

  const afterBody = await page.evaluate(() => {
    const root = document.querySelector('[data-recall-root]');
    const answer = document.querySelector('[data-prequestion-answer]');
    return !!(root && answer && root.compareDocumentPosition(answer) & Node.DOCUMENT_POSITION_FOLLOWING);
  });
  check(afterBody, `${tag} answer panel sits after the unit text`);
  const answerText = await page.locator('[data-prequestion-answer]').innerText();
  check(answerText.includes(t.answer) && answerText.includes(t.correct), `${tag} answer panel names the correct answer`);
  check((await page.locator('[data-prequestion-verdict]').innerText()).length > 10, `${tag} verdict in words, not colour only`);

  await tabTo(page, (label) => document.activeElement?.textContent === label, 'answer link', t.jump);
  await page.keyboard.press('Enter');
  check(await page.evaluate(() => document.activeElement?.hasAttribute('data-prequestion-answer')), `${tag} "see the answer" moves focus to the answer panel`);

  const stored = await page.evaluate(() => Object.keys(localStorage).filter((k) => /pre.?question/i.test(k)));
  check(stored.length === 0, `${tag} nothing stored for the pre-question`);

  // The recall section and the mastery check still work after the pre-question.
  check((await page.locator('[data-recall-panel]').count()) === 1, `${tag} recall panel still present`);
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
  await page.waitForSelector('[data-prequestion-panel]');
  await tabTo(page, (label) => document.activeElement?.textContent === label, 'skip button', t.skip);
  await page.keyboard.press('Enter');
  await page.waitForSelector('[data-prequestion-panel]', { state: 'detached' });
  check(await page.evaluate(() => document.activeElement?.id === 'objectives'), `${tag} focus stays before the text`);
  check((await page.locator('[data-prequestion-answer]').count()) === 0, `${tag} no answer panel after skipping`);
  check(await page.locator('[data-recall-root]').isVisible(), `${tag} unit text visible`);
  await context.close();
}

async function noJs(browser, lang) {
  const tag = `[${lang}] no-JS:`;
  const { context, page } = await openUnit(browser, lang, { javaScriptEnabled: false });
  check((await page.locator('[data-prequestion-panel]').count()) === 0, `${tag} no pre-question panel`);
  check(await page.locator('[data-recall-root]').isVisible(), `${tag} unit text renders as authored`);
  await context.close();
}

const browser = await chromium.launch(launchOptions(chromium));
try {
  for (const lang of ['en', 'de']) {
    await guessPath(browser, lang);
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
console.log('\nAll pre-question e2e checks passed');
