import { describe, expect, it } from 'vitest';
import { MASTERY_CHECK_ITEMS, selectMasteryItems, type Level } from '../src/engine';
import { isGuessCorrect, masteryPool, nearestLevels, selectPreQuestion } from '../src/lib/prequestion';
import { loadContent } from '../src/validator/load';
import { de } from '../src/i18n/de';
import { en } from '../src/i18n/en';

const item = (id: string, level: Level, difficulty: number) => ({
  id,
  competency: 'c',
  level,
  difficulty,
  options: [{ correct: true }, { correct: false }],
});
const make = (level: Level, n: number, base = 950) => Array.from({ length: n }, (_, i) => item(`${level[0]}${i}`, level, base + i * 10));

describe('nearestLevels', () => {
  it('orders by distance, lower level first on a tie', () => {
    expect(nearestLevels('foundation')).toEqual(['foundation', 'practitioner', 'advanced']);
    expect(nearestLevels('practitioner')).toEqual(['practitioner', 'foundation', 'advanced']);
    expect(nearestLevels('advanced')).toEqual(['advanced', 'practitioner', 'foundation']);
  });
});

describe('selectPreQuestion', () => {
  it('takes the lower median of the unit level by difficulty then id, independent of input order', () => {
    const items = [...make('foundation', 4), ...make('practitioner', 3, 1250)];
    expect(selectPreQuestion(items, 'foundation')?.id).toBe('f1');
    expect(selectPreQuestion([...items].reverse(), 'foundation')?.id).toBe('f1');
    expect(selectPreQuestion(items, 'practitioner')?.id).toBe('p1');
  });
  it('breaks difficulty ties by id', () => {
    const items = [item('b', 'foundation', 950), item('a', 'foundation', 950)];
    expect(selectPreQuestion(items, 'foundation')?.id).toBe('a');
  });
  it('falls back to the nearest level that has items', () => {
    const items = [...make('foundation', 2), ...make('advanced', 2, 1550)];
    expect(selectPreQuestion(items, 'practitioner')?.level).toBe('foundation');
    expect(selectPreQuestion(make('advanced', 2, 1550), 'foundation')?.level).toBe('advanced');
  });
  it('returns null without items', () => {
    expect(selectPreQuestion([], 'foundation')).toBeNull();
  });
});

describe('masteryPool', () => {
  it('keeps the pre-question when excluding it would shorten the check', () => {
    for (const n of [2, 3, 4]) {
      const items = make('foundation', n);
      const pre = selectPreQuestion(items, 'foundation');
      expect(masteryPool(items, 'foundation', pre).map((i) => i.id)).toEqual(items.map((i) => i.id));
    }
  });
  it('leaves the pre-question out when enough other items remain, and the check keeps its full length', () => {
    const items = make('foundation', 6);
    const pre = selectPreQuestion(items, 'foundation')!;
    const pool = masteryPool(items, 'foundation', pre);
    expect(pool.some((i) => i.id === pre.id)).toBe(false);
    const picked = selectMasteryItems(pool, 'foundation', undefined);
    expect(picked).toHaveLength(MASTERY_CHECK_ITEMS);
    expect(picked.some((i) => i.id === pre.id)).toBe(false);
  });
  it('is a no-op with no pre-question or when the pre-question is at another level', () => {
    const items = [...make('foundation', 6), ...make('advanced', 2, 1550)];
    expect(masteryPool(items, 'foundation', null)).toHaveLength(8);
    expect(masteryPool(items, 'foundation', items.find((i) => i.level === 'advanced')!)).toHaveLength(8);
  });
  it('does not change θ or answered items: it only filters the list', () => {
    const items = make('practitioner', 5, 1250);
    const copy = JSON.stringify(items);
    masteryPool(items, 'practitioner', items[2]!);
    expect(JSON.stringify(items)).toBe(copy);
  });
});

describe('isGuessCorrect', () => {
  const single = { options: [{ correct: false }, { correct: true }, { correct: false }] };
  const multi = { options: [{ correct: true }, { correct: false }, { correct: true }] };
  it('marks single and multi answers exactly', () => {
    expect(isGuessCorrect(single, [1])).toBe(true);
    expect(isGuessCorrect(single, [0])).toBe(false);
    expect(isGuessCorrect(multi, [2, 0])).toBe(true);
    expect(isGuessCorrect(multi, [0])).toBe(false);
    expect(isGuessCorrect(multi, [0, 1, 2])).toBe(false);
    expect(isGuessCorrect(single, [])).toBe(false);
  });
});

describe('pre-question copy', () => {
  const keys = Object.keys(en).filter((k) => k.startsWith('prequestion.'));
  it('exists in en and de', () => {
    expect(keys.length).toBeGreaterThan(8);
    for (const k of keys) expect(de[k as keyof typeof de], k).toBeTruthy();
  });
  it('has no timer, streak, points or loss wording', () => {
    const banned = /(timer|countdown|streak|points?|punkte|verlier|lose|minutes left|serie)/i;
    for (const k of keys) {
      // "Punkte" never appears here; guard the copy against game and pressure wording.
      expect(banned.test(en[k as keyof typeof en]), `en ${k}`).toBe(false);
      expect(banned.test(de[k as keyof typeof de]), `de ${k}`).toBe(false);
    }
  });
});

describe('all published content', () => {
  const bundle = loadContent(process.cwd());
  type RawItem = { id: string; competency: string; level: Level; difficulty: number; options: { correct: boolean }[] };
  const itemsOf = new Map<string, RawItem[]>();
  for (const f of bundle.items) {
    const d = f.data as { competency: string; items: RawItem[] };
    itemsOf.set(d.competency, d.items.map((i) => ({ id: i.id, competency: d.competency, level: i.level, difficulty: i.difficulty, options: i.options })));
  }
  const units = bundle.units.map((u) => u.data as { competency: string; level: Level });

  it('gives every unit a pre-question', () => {
    expect(units.length).toBeGreaterThan(100);
    for (const u of units) expect(selectPreQuestion(itemsOf.get(u.competency) ?? [], u.level), `${u.competency} ${u.level}`).not.toBeNull();
  });
  it('never shortens a mastery check and never changes which level the check draws from', () => {
    for (const u of units) {
      const items = itemsOf.get(u.competency) ?? [];
      const pre = selectPreQuestion(items, u.level);
      const before = selectMasteryItems(items, u.level, undefined);
      const after = selectMasteryItems(masteryPool(items, u.level, pre), u.level, undefined);
      expect(after.length, `${u.competency} ${u.level}`).toBe(before.length);
      expect(after.every((i) => i.level === u.level)).toBe(true);
    }
  });
});
