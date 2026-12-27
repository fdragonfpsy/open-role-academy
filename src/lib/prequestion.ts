// L3 "Pre-question at the start of a unit" (docs/LEARNING-DESIGN.md §3): shared, pure logic.
// - `selectPreQuestion` picks the one item shown before the unit text. It is deterministic.
// - `masteryPool` removes that item from the mastery check when this does not shrink the check.
// - `isGuessCorrect` marks the learner's guess. The guess is never stored and never reaches the engine (no θ change).
import { LEVELS, MASTERY_CHECK_ITEMS, type Level } from '../engine';

/** The fields of a quiz item that the selection needs. */
export interface PreQuestionCandidate {
  id: string;
  level: Level;
  difficulty: number;
  options: { correct: boolean }[];
}

function byDifficulty(a: PreQuestionCandidate, b: PreQuestionCandidate): number {
  return a.difficulty - b.difficulty || a.id.localeCompare(b.id);
}

/**
 * Levels ordered by distance from `level`; on a tie the lower level comes first
 * (an easier question is the safer guess when the unit's own level has no items).
 */
export function nearestLevels(level: Level): Level[] {
  const at = LEVELS.indexOf(level);
  return [...LEVELS].sort((a, b) => Math.abs(LEVELS.indexOf(a) - at) - Math.abs(LEVELS.indexOf(b) - at) || LEVELS.indexOf(a) - LEVELS.indexOf(b));
}

/**
 * The pre-question for a unit: among the competency's items at the unit's level (or at the nearest level that has
 * items), ordered by difficulty then id, the lower median. Returns null if there are no items.
 * `items` are the items of the unit's competency.
 */
export function selectPreQuestion<T extends PreQuestionCandidate>(items: readonly T[], level: Level): T | null {
  for (const l of nearestLevels(level)) {
    const atLevel = items.filter((i) => i.level === l).sort(byDifficulty);
    if (atLevel.length > 0) return atLevel[Math.floor((atLevel.length - 1) / 2)]!;
  }
  return null;
}

/**
 * Items the mastery check of this unit may draw from. The pre-question is left out so that the learner is not
 * assessed on an answer they have just been shown, but only if the unit's level keeps at least
 * `MASTERY_CHECK_ITEMS` other items, so the check never gets shorter. Otherwise the pre-question stays in the pool
 * and is repeated on purpose (docs/DECISIONS.md 2026-12-27).
 */
export function masteryPool<T extends PreQuestionCandidate>(items: readonly T[], level: Level, pre: { id: string } | null): T[] {
  if (!pre) return [...items];
  const atLevel = items.filter((i) => i.level === level);
  const others = atLevel.filter((i) => i.id !== pre.id).length;
  if (others < MASTERY_CHECK_ITEMS || others === atLevel.length) return [...items];
  return items.filter((i) => i.id !== pre.id);
}

/** True if the chosen option indexes are exactly the correct set (same rule as the quiz view). */
export function isGuessCorrect(item: { options: { correct: boolean }[] }, selected: readonly number[]): boolean {
  const correct = item.options.map((o, i) => (o.correct ? i : -1)).filter((i) => i >= 0);
  return selected.length === correct.length && correct.every((i) => selected.includes(i));
}
