import { describe, expect, it } from 'vitest';
import {
  buildMasteryMap,
  createLearnerState,
  exportProgress,
  importProgress,
  levelUp,
  markLevelSeen,
  recordAnswer,
  seenLevel,
  type CompetencyState,
  type EngineCompetency,
  type EngineItem,
  type EngineRole,
  type LearnerState,
} from '../src/engine';
import { mergeStates } from '../src/lib/progress-merge';
import { DEFAULT_SETTINGS, parseSettings } from '../src/lib/settings';
import { en } from '../src/i18n/en';
import { de } from '../src/i18n/de';

const NOW = new Date('2026-01-10T09:00:00Z');
const role: EngineRole = {
  id: 'demo',
  competencies: [
    { id: 'a', priority: 1, targets: { foundation: 'foundation', practitioner: 'practitioner', advanced: 'advanced' } },
    { id: 'b', priority: 2, targets: { foundation: 'foundation', practitioner: 'foundation', advanced: 'foundation' } },
    { id: 'c', priority: 3, targets: { foundation: null, practitioner: 'foundation', advanced: 'foundation' } },
  ],
};
const competencies: EngineCompetency[] = [
  { id: 'a', prerequisites: ['b', 'outside'] },
  { id: 'b', prerequisites: [] },
  { id: 'c', prerequisites: ['a'] },
];
const cs = (rating: number, f = 0, p = 0, a = 0, answered = 0): CompetencyState => ({
  rating,
  correctByLevel: { foundation: f, practitioner: p, advanced: a },
  answered,
  answeredItems: [],
});

describe('levelUp', () => {
  it('fires when the mastered level rises above the start and the celebrated level', () => {
    expect(levelUp(cs(900, 1), cs(1000, 2), null)).toBe('foundation');
    expect(levelUp(cs(1000, 2), cs(1150, 2, 2), 'foundation')).toBe('practitioner');
  });
  it('does not fire without a rise, and not twice for the same level', () => {
    expect(levelUp(cs(1000, 2), cs(1010, 3), null)).toBeNull();
    expect(levelUp(cs(900, 1), cs(1000, 2), 'foundation')).toBeNull();
    // θ fell below the band and recovered: already celebrated
    expect(levelUp(cs(1050, 2), cs(1120, 2, 2), 'practitioner')).toBeNull();
  });
  it('treats a missing start state as nothing mastered', () => {
    expect(levelUp(undefined, cs(1000, 2), undefined)).toBe('foundation');
  });
  it('never changes the rating: it is a pure read', () => {
    const before = cs(900, 1);
    const after = cs(1000, 2);
    levelUp(before, after, null);
    expect(before.rating).toBe(900);
    expect(after.rating).toBe(1000);
  });
});

describe('markLevelSeen', () => {
  it('stores the level once and never lowers it', () => {
    const s0 = createLearnerState(role, 'foundation', NOW);
    expect(seenLevel(s0, 'a')).toBeNull();
    const s1 = markLevelSeen(s0, 'a', 'practitioner');
    expect(seenLevel(s1, 'a')).toBe('practitioner');
    expect(markLevelSeen(s1, 'a', 'foundation')).toBe(s1);
    expect(markLevelSeen(s1, 'a', 'practitioner')).toBe(s1);
    expect(seenLevel(markLevelSeen(s1, 'a', 'advanced'), 'a')).toBe('advanced');
    expect(s0.seenLevels).toBeUndefined();
  });
  it('does not touch ratings or review cards', () => {
    const s0 = createLearnerState(role, 'foundation', NOW);
    const s1 = markLevelSeen(s0, 'b', 'foundation');
    expect(s1.competencies).toEqual(s0.competencies);
    expect(s1.reviews).toEqual(s0.reviews);
  });
  it('survives export and import (round trip) and old files without the field', () => {
    const s = markLevelSeen(createLearnerState(role, 'practitioner', NOW), 'a', 'foundation');
    expect(importProgress(exportProgress(s, NOW))).toEqual(s);
    const plain = createLearnerState(role, 'practitioner', NOW);
    const back = importProgress(exportProgress(plain, NOW));
    expect(back.seenLevels).toBeUndefined();
  });
  it('is kept by the account merge, higher level wins, and is absent when nobody has it', () => {
    const local: LearnerState = { ...createLearnerState(role, 'foundation', NOW), seenLevels: { a: 'practitioner' } };
    const remote: LearnerState = { ...createLearnerState(role, 'foundation', NOW), seenLevels: { a: 'foundation', b: 'foundation' } };
    const ctx = { localChangedAt: '2026-01-02T00:00:00Z', remoteUpdatedAt: '2026-01-01T00:00:00Z' };
    expect(mergeStates(local, remote, ctx)?.seenLevels).toEqual({ a: 'practitioner', b: 'foundation' });
    const none = createLearnerState(role, 'foundation', NOW);
    expect('seenLevels' in (mergeStates(none, { ...none }, ctx) ?? {})).toBe(false);
  });
});

describe('buildMasteryMap', () => {
  it('lists the role competencies for the level, with status and in-map prerequisites only', () => {
    const s = createLearnerState(role, 'foundation', NOW);
    const map = buildMasteryMap(role, 'foundation', s, competencies);
    expect(map.nodes.map((n) => n.competency)).toEqual(['a', 'b']); // c has no target at foundation
    expect(map.total).toBe(2);
    expect(map.reached).toBe(0);
    expect(map.nodes[0]!.prerequisites).toEqual(['b']); // 'outside' is not on the map
    expect(map.nodes.every((n) => n.status === 'not-started')).toBe(true);
  });
  it('marks in-progress after an answer and reached when the target level is mastered', () => {
    let s = createLearnerState(role, 'foundation', NOW);
    const it1: EngineItem = { id: 'i1', competency: 'b', level: 'foundation', difficulty: 950 };
    const it2: EngineItem = { id: 'i2', competency: 'b', level: 'foundation', difficulty: 960 };
    s = recordAnswer(s, { item: it1, correct: true, phase: 'learning', today: '2026-01-10' });
    let map = buildMasteryMap(role, 'foundation', s, competencies);
    expect(map.nodes.find((n) => n.competency === 'b')!.status).toBe('in-progress');
    s = recordAnswer(s, { item: it2, correct: true, phase: 'learning', today: '2026-01-10' });
    map = buildMasteryMap(role, 'foundation', s, competencies);
    const b = map.nodes.find((n) => n.competency === 'b')!;
    expect(b.status).toBe('reached');
    expect(map.reached).toBe(1);
    expect(map.nodes.find((n) => n.competency === 'a')!.status).toBe('not-started');
  });
  it('uses the role level for targets', () => {
    const s = createLearnerState(role, 'practitioner', NOW);
    expect(buildMasteryMap(role, 'practitioner', s, competencies).nodes.map((n) => n.competency)).toEqual(['a', 'b', 'c']);
  });
});

describe('settings', () => {
  it('defaults to showing game elements and ignores bad data', () => {
    expect(parseSettings(null)).toEqual(DEFAULT_SETTINGS);
    expect(parseSettings('not json')).toEqual(DEFAULT_SETTINGS);
    expect(parseSettings('{"hideGame":"yes"}')).toEqual(DEFAULT_SETTINGS);
    expect(parseSettings('null')).toEqual(DEFAULT_SETTINGS);
    expect(parseSettings('{"hideGame":true}')).toEqual({ hideGame: true });
  });
});

describe('L2 copy', () => {
  it('has no points, streak or loss wording in the new strings (en and de)', () => {
    const keys = Object.keys(en).filter((k) => /^(map|levelup|settings)\./.test(k) || k === 'mastery.levelNow') as (keyof typeof en)[];
    expect(keys.length).toBeGreaterThanOrEqual(10);
    for (const table of [en, de]) {
      for (const k of keys) expect(table[k]).not.toMatch(/\b(points?|punkte?|streak|serie|lose|verlier)/i);
    }
  });
});
