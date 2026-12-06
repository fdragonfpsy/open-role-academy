// L1 "Recall before reveal" (docs/LEARNING-DESIGN.md §3): shared, pure logic.
// - `takeawaysHeadingIndex` lets the page script find each unit's key-takeaways section (src/lib/recall-ui.ts).
// - `findTakeawaySections` lets the content validator check that every unit has exactly one such section.
// - `formatScore` builds the self-score line. The self-score is shown to the learner only; it never reaches the engine.

/** Headings of the key-takeaways section as authored in the units (exact text, per language). */
export const TAKEAWAY_HEADINGS = {
  en: ['Key takeaways'],
  de: [
    'Das Wichtigste in Kürze',
    'Wichtigste Erkenntnisse',
    'Wichtige Erkenntnisse',
    'Wichtigste Punkte',
    'Wichtige Punkte',
    'Kernaussagen',
    'Kernpunkte',
  ],
} as const;

const ALL_HEADINGS = new Set<string>([...TAKEAWAY_HEADINGS.en, ...TAKEAWAY_HEADINGS.de].map((h) => h.toLowerCase()));

/** True if a heading text names the key-takeaways section (either language; case and surrounding space ignored). */
export function isTakeawaysHeading(text: string): boolean {
  return ALL_HEADINGS.has(text.replace(/\s+/g, ' ').trim().toLowerCase());
}

/**
 * Index of the key-takeaways heading among a page's H2 texts, or -1. Used by the page script, which wraps
 * that heading and everything after it up to the next H2 in `<section data-recall>`.
 */
export function takeawaysHeadingIndex(h2Texts: readonly string[]): number {
  return h2Texts.findIndex(isTakeawaysHeading);
}

export interface TakeawaySection {
  heading: string;
  /** Number of top-level list items (`- ` or `* ` at column 0) in the section. */
  bullets: number;
}

/** Find key-takeaways sections in a unit's Markdown body (for the validator). */
export function findTakeawaySections(body: string): TakeawaySection[] {
  const out: TakeawaySection[] = [];
  let current: TakeawaySection | null = null;
  let inFence = false;
  for (const line of body.split(/\r?\n/)) {
    if (/^(```|~~~)/.test(line)) inFence = !inFence;
    if (inFence) continue;
    const h = /^(#{1,6})\s+(.+?)\s*#*\s*$/.exec(line);
    if (h) {
      if (h[1]!.length <= 2) current = null;
      if (h[1]!.length === 2 && isTakeawaysHeading(h[2]!)) {
        current = { heading: h[2]!, bullets: 0 };
        out.push(current);
      }
      continue;
    }
    if (current && /^[-*+]\s+\S/.test(line)) current.bullets++;
  }
  return out;
}

/** Replace `{had}` and `{total}` in a UI template. */
export function formatScore(template: string, had: number, total: number): string {
  return template.replace('{had}', String(had)).replace('{total}', String(total));
}
