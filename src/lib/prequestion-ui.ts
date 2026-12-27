// L3 "Pre-question": progressive enhancement of unit pages (docs/LEARNING-DESIGN.md §3).
// A panel before the text asks one question of the unit's competency and level. The learner commits to a guess
// (or skips). The answer and explanation appear in a panel after the text. Nothing is stored and nothing reaches
// the engine (no θ change). No timers, no animation. Without JavaScript the page is unchanged.
import { fmt } from '../i18n';
import { isGuessCorrect } from './prequestion';

export interface PreQuestionStrings {
  title: string;
  intro: string;
  lock: string;
  skip: string;
  locked: string;
  jump: string;
  answerTitle: string;
  yourGuess: string;
  right: string;
  wrong: string;
  correct: string;
  repeatNote: string;
  selectOne: string;
  selectAll: string;
}

export interface PreQuestionData {
  strings: PreQuestionStrings;
  /** True if the same item can come up again in the mastery check of this unit. */
  repeated: boolean;
  item: {
    id: string;
    type: 'single' | 'multi';
    stem: string;
    options: { text: string; correct: boolean }[];
    explanation: string;
  };
}

const BTN_PRIMARY = 'min-h-11 rounded-md bg-brand px-4 py-2 font-semibold text-on-brand disabled:opacity-50';
const BTN_LINK = 'min-h-11 px-2 py-2 font-semibold text-brand underline';

function el<K extends keyof HTMLElementTagNameMap>(tag: K, attrs: Record<string, string> = {}, text?: string) {
  const node = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) node.setAttribute(k, v);
  if (text !== undefined) node.textContent = text;
  return node;
}

/** The panel shown after the text: guess, correct answer and explanation. */
export function buildAnswerPanel(data: PreQuestionData, selected: readonly number[], idPrefix = 'prequestion'): HTMLElement {
  const { strings: s, item } = data;
  const panel = el('section', {
    id: `${idPrefix}-answer`,
    tabindex: '-1',
    'aria-labelledby': `${idPrefix}-answer-title`,
    class: 'mt-12 rounded-md border border-line bg-surface p-4',
    'data-prequestion-answer': '',
  });
  panel.append(el('h2', { id: `${idPrefix}-answer-title`, class: 'mb-2 text-base font-bold' }, s.answerTitle));
  panel.append(el('p', { class: 'mb-2 font-medium' }, item.stem));
  panel.append(el('p', { class: 'mb-2' }, fmt(s.yourGuess, { guess: selected.map((i) => item.options[i]!.text).join('; ') })));
  panel.append(el('p', { class: 'mb-2 font-semibold', 'data-prequestion-verdict': '' }, isGuessCorrect(item, selected) ? s.right : s.wrong));
  panel.append(el('p', { class: 'mb-2' }, fmt(s.correct, { answer: item.options.filter((o) => o.correct).map((o) => o.text).join('; ') })));
  panel.append(el('p', { class: 'mb-2' }, item.explanation));
  if (data.repeated) panel.append(el('p', { class: 'text-sm text-muted' }, s.repeatNote));
  return panel;
}

/** Build the start panel, wire it up and insert it before `root`. Returns the panel. */
export function enhancePreQuestion(root: HTMLElement, data: PreQuestionData, idPrefix = 'prequestion'): HTMLElement | null {
  if (root.previousElementSibling?.hasAttribute('data-prequestion-panel')) return null;
  const { strings: s, item } = data;
  const multi = item.type === 'multi';
  const panel = el('section', {
    id: idPrefix,
    'aria-labelledby': `${idPrefix}-title`,
    class: 'mt-8 rounded-md border border-line bg-surface p-4',
    'data-prequestion-panel': '',
  });
  panel.append(el('h2', { id: `${idPrefix}-title`, class: 'mb-2 text-base font-bold' }, s.title));
  panel.append(el('p', { class: 'mb-3' }, s.intro));

  const form = el('form');
  // A labelled group instead of <fieldset>: same accessible semantics, and it does not collide with the
  // mastery check's fieldset on the same page (the e2e suites select that one by tag name).
  const stemId = `${idPrefix}-stem`;
  const group = el('div', { role: multi ? 'group' : 'radiogroup', 'aria-labelledby': stemId });
  group.append(el('p', { id: stemId, class: 'mb-1 font-medium' }, item.stem));
  const hintId = `${idPrefix}-hint`;
  group.append(el('p', { id: hintId, class: 'mb-2 text-sm text-muted' }, multi ? s.selectAll : s.selectOne));
  const inputs: HTMLInputElement[] = [];
  item.options.forEach((o, i) => {
    const input = el('input', {
      id: `${idPrefix}-opt-${i}`,
      type: multi ? 'checkbox' : 'radio',
      name: `${idPrefix}-opt`,
      class: 'mt-1 h-5 w-5 shrink-0',
      'aria-describedby': hintId,
    });
    inputs.push(input);
    const label = el('label', { for: input.id, class: 'mb-2 flex min-h-11 cursor-pointer items-start gap-3 rounded-md border border-line p-3' });
    label.append(input, el('span', {}, o.text));
    group.append(label);
  });
  form.append(group);

  const actions = el('div', { class: 'mt-2 flex flex-wrap items-center gap-3' });
  const lock = el('button', { type: 'submit', class: BTN_PRIMARY, 'data-prequestion-lock': '' }, s.lock) as HTMLButtonElement;
  lock.disabled = true;
  const skip = el('button', { type: 'button', class: BTN_LINK, 'data-prequestion-skip': '' }, s.skip);
  actions.append(lock, skip);
  form.append(actions);
  panel.append(form);
  root.before(panel);

  const selection = () => inputs.flatMap((input, i) => (input.checked ? [i] : []));
  form.addEventListener('change', () => {
    lock.disabled = selection().length === 0;
  });

  skip.addEventListener('click', () => {
    panel.remove();
    // Focus goes to the heading before the panel, so the next Tab continues into the text.
    const before = document.getElementById('objectives');
    if (before) {
      before.tabIndex = -1;
      before.focus();
    }
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const selected = selection();
    if (selected.length === 0) return;
    const answer = buildAnswerPanel(data, selected, idPrefix);
    root.after(answer);
    form.remove();
    const done = el('div', { tabindex: '-1', role: 'status', 'data-prequestion-locked': '' });
    done.append(el('p', { class: 'mb-2 font-semibold' }, s.locked));
    const jump = el('a', { href: `#${answer.id}`, class: BTN_LINK + ' inline-flex items-center', 'data-prequestion-jump': '' }, s.jump);
    jump.addEventListener('click', (ev) => {
      ev.preventDefault();
      answer.scrollIntoView({ block: 'start' });
      answer.focus();
    });
    done.append(jump);
    panel.append(done);
    done.focus();
  });
  return panel;
}

/** Enhance the unit page: `[data-recall-root]` is the unit body, data comes from `#prequestion-data`. */
export function initPreQuestion(doc: Document = document): void {
  const raw = doc.getElementById('prequestion-data')?.textContent;
  const root = doc.querySelector<HTMLElement>('[data-recall-root]');
  if (!raw || !root) return;
  enhancePreQuestion(root, JSON.parse(raw) as PreQuestionData);
}
