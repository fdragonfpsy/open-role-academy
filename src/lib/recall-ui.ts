// L1 "Recall before reveal": progressive enhancement of the key-takeaways section on unit pages.
// Without JavaScript the section stays as authored. Nothing is stored: the notes field and the
// self-score live only on this page (docs/DECISIONS.md 2026-12-06). No timers, no animation.
import { formatScore, takeawaysHeadingIndex } from './recall';

export interface RecallStrings {
  prompt: string;
  notesLabel: string;
  reveal: string;
  skip: string;
  checkLegend: string;
  score: string;
  hint: string;
}

const BTN_PRIMARY = 'min-h-11 rounded-md bg-brand px-4 py-2 font-semibold text-on-brand';
const BTN_LINK = 'min-h-11 px-2 py-2 font-semibold text-brand underline';

function el<K extends keyof HTMLElementTagNameMap>(tag: K, attrs: Record<string, string> = {}, text?: string) {
  const node = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) node.setAttribute(k, v);
  if (text !== undefined) node.textContent = text;
  return node;
}

/** Enhance one `<section data-recall>`. Returns false if the section has no list to hide. */
export function enhanceRecall(section: HTMLElement, s: RecallStrings, idPrefix = 'recall'): boolean {
  if (section.dataset.recallReady) return true;
  const list = section.querySelector<HTMLUListElement | HTMLOListElement>(':scope > ul, :scope > ol');
  if (!list) return false;
  const items = [...list.children].filter((c): c is HTMLLIElement => c.tagName === 'LI');
  if (items.length === 0) return false;
  section.dataset.recallReady = 'true';

  const panel = el('div', { class: 'mb-4 rounded-md border border-line bg-surface p-4', 'data-recall-panel': '' });
  const promptId = `${idPrefix}-prompt`;
  const notesId = `${idPrefix}-notes`;
  panel.append(el('p', { id: promptId, class: 'mb-3' }, formatScore(s.prompt, 0, items.length)));
  panel.append(el('label', { for: notesId, class: 'mb-1 block text-sm font-semibold' }, s.notesLabel));
  const notes = el('textarea', {
    id: notesId,
    rows: '4',
    class: 'mb-3 block w-full rounded-md border border-line-strong bg-paper p-2',
    'aria-describedby': promptId,
    autocomplete: 'off',
    spellcheck: 'true',
  });
  panel.append(notes);
  const actions = el('div', { class: 'flex flex-wrap items-center gap-3' });
  const reveal = el('button', { type: 'button', class: BTN_PRIMARY, 'data-recall-reveal': '' }, s.reveal);
  const skip = el('button', { type: 'button', class: BTN_LINK, 'data-recall-skip': '' }, s.skip);
  actions.append(reveal, skip);
  panel.append(actions);

  list.hidden = true;
  list.before(panel);

  const showPlain = () => {
    panel.remove();
    list.hidden = false;
    list.tabIndex = -1;
    list.focus();
  };

  const showWithCheck = () => {
    // Keep the learner's notes visible for comparison; drop only the buttons.
    actions.remove();
    const fieldset = el('fieldset', { class: 'mb-4', tabindex: '-1', 'data-recall-check': '' });
    fieldset.append(el('legend', { class: 'mb-2 font-semibold' }, s.checkLegend));
    list.before(fieldset);
    fieldset.append(list);
    list.classList.add('list-none!', 'pl-0!');
    items.forEach((li, i) => {
      const box = el('input', { type: 'checkbox', id: `${idPrefix}-had-${i}`, class: 'mt-1 h-5 w-5 shrink-0' });
      const label = el('label', { for: box.id, class: 'flex min-h-6 gap-3' });
      const span = el('span');
      span.append(...li.childNodes);
      label.append(box, span);
      li.append(label);
    });
    const score = el('p', { class: 'mt-3 font-semibold', 'aria-live': 'polite', 'data-recall-score': '' });
    const update = () => {
      const had = fieldset.querySelectorAll('input[type=checkbox]:checked').length;
      score.textContent = formatScore(s.score, had, items.length);
    };
    fieldset.addEventListener('change', update);
    update();
    fieldset.append(score, el('p', { class: 'mt-1 text-sm text-muted' }, s.hint));
    list.hidden = false;
    fieldset.focus();
  };

  reveal.addEventListener('click', showWithCheck);
  skip.addEventListener('click', showPlain);
  return true;
}

/**
 * Wrap the key-takeaways H2 of `root` and everything after it up to the next H2 in `<section data-recall>`.
 * Returns the section, or null if the unit has no takeaways heading.
 */
export function wrapTakeaways(root: HTMLElement): HTMLElement | null {
  const existing = root.querySelector<HTMLElement>(':scope > section[data-recall]');
  if (existing) return existing;
  const h2s = [...root.querySelectorAll<HTMLElement>(':scope > h2')];
  const idx = takeawaysHeadingIndex(h2s.map((h) => h.textContent ?? ''));
  if (idx < 0) return null;
  const heading = h2s[idx]!;
  const section = document.createElement('section');
  section.dataset.recall = '';
  heading.before(section);
  let node: ChildNode | null = heading;
  while (node && !(node !== heading && node instanceof HTMLElement && node.tagName === 'H2')) {
    const next: ChildNode | null = node.nextSibling;
    section.append(node);
    node = next;
  }
  return section;
}

/** Enhance the unit body (`[data-recall-root]`), reading the strings from `#recall-strings`. */
export function initRecall(doc: Document = document): void {
  const data = doc.getElementById('recall-strings')?.textContent;
  const root = doc.querySelector<HTMLElement>('[data-recall-root]');
  if (!data || !root) return;
  const section = wrapTakeaways(root);
  if (section) enhanceRecall(section, JSON.parse(data) as RecallStrings);
}
