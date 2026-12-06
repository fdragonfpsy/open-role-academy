import { describe, expect, it } from 'vitest';
import { findTakeawaySections, formatScore, isTakeawaysHeading, takeawaysHeadingIndex, TAKEAWAY_HEADINGS } from '../src/lib/recall';

describe('isTakeawaysHeading', () => {
  it('matches every authored heading in both languages, ignoring case and spacing', () => {
    for (const heading of [...TAKEAWAY_HEADINGS.en, ...TAKEAWAY_HEADINGS.de]) expect(isTakeawaysHeading(heading)).toBe(true);
    expect(isTakeawaysHeading('  key   TAKEAWAYS ')).toBe(true);
  });
  it('does not match other headings', () => {
    for (const heading of ['Worked example', 'Why this matters', 'Key takeaways for managers', 'Beispiel']) expect(isTakeawaysHeading(heading)).toBe(false);
  });
});

describe('takeawaysHeadingIndex', () => {
  it('finds the takeaways heading among the H2s', () => {
    expect(takeawaysHeadingIndex(['Why this matters', 'Worked example', 'Key takeaways'])).toBe(2);
    expect(takeawaysHeadingIndex(['Warum das wichtig ist', 'Kernaussagen', 'Danach'])).toBe(1);
  });
  it('returns -1 when there is none', () => {
    expect(takeawaysHeadingIndex(['Intro', 'Beispiel'])).toBe(-1);
    expect(takeawaysHeadingIndex([])).toBe(-1);
  });
});

describe('findTakeawaySections', () => {
  it('counts top-level bullets and stops at the next H2', () => {
    const body = '## Intro\n\ntext\n\n## Key takeaways\n\n- one\n- two\n  - nested\n* three\n\n## After\n\n- not counted\n';
    expect(findTakeawaySections(body)).toEqual([{ heading: 'Key takeaways', bullets: 3 }]);
  });
  it('keeps counting across H3 subheadings and ignores fenced code', () => {
    const body = '## Das Wichtigste in Kürze\n\n- a\n\n### Sub\n\n- b\n\n```\n## Key takeaways\n- c\n```\n';
    expect(findTakeawaySections(body)).toEqual([{ heading: 'Das Wichtigste in Kürze', bullets: 2 }]);
  });
  it('finds none or several', () => {
    expect(findTakeawaySections('## Intro\n\n- a\n')).toEqual([]);
    expect(findTakeawaySections('## Key takeaways\n- a\n## Kernpunkte\n- b\n')).toHaveLength(2);
  });
});

describe('formatScore', () => {
  it('fills the placeholders', () => {
    expect(formatScore('You had {had} of {total} points.', 3, 5)).toBe('You had 3 of 5 points.');
    expect(formatScore('Welche {total} Punkte?', 0, 4)).toBe('Welche 4 Punkte?');
  });
});
