import { computeGaps } from './path';
import { LEVELS, levelRank, type Level } from './levels';
import { masteredLevel } from './mastery';
import type { CompetencyState, EngineCompetency, EngineRole, LearnerState } from './types';

/**
 * Level-up detection (docs/LEARNING-DESIGN.md L2). Purely informational: nothing here changes θ,
 * mastery or the path. A level-up is a mastered level that is higher than before the check AND higher
 * than any level already celebrated for this competency (so θ dropping and recovering does not repeat it).
 */
export function levelUp(
  before: CompetencyState | undefined,
  after: CompetencyState | undefined,
  seen: Level | null | undefined,
): Level | null {
  const was = levelRank(masteredLevel(before));
  const now = levelRank(masteredLevel(after));
  if (now <= was || now <= levelRank(seen ?? null)) return null;
  return LEVELS[now - 1] ?? null;
}

/** Highest level already celebrated for a competency (null = none). */
export function seenLevel(state: LearnerState, competency: string): Level | null {
  return state.seenLevels?.[competency] ?? null;
}

/** Remember that a level was celebrated. Never lowers a stored level. Returns a new state. */
export function markLevelSeen(state: LearnerState, competency: string, level: Level): LearnerState {
  if (levelRank(seenLevel(state, competency)) >= levelRank(level)) return state;
  return { ...state, seenLevels: { ...state.seenLevels, [competency]: level } };
}

export type MapStatus = 'reached' | 'in-progress' | 'not-started';

export interface MapNode {
  competency: string;
  target: Level;
  mastered: Level | null;
  status: MapStatus;
  /** Prerequisites of this competency that are also on the role's map (ids, sorted). */
  prerequisites: string[];
}

export interface MasteryMap {
  nodes: MapNode[];
  reached: number;
  total: number;
}

/**
 * The role's competencies with their status, prerequisites and "X of Y targets reached".
 * Uses only the existing LearnerState and engine mastery; no points.
 */
export function buildMasteryMap(
  role: EngineRole,
  roleLevel: Level,
  state: LearnerState,
  competencies: EngineCompetency[],
): MasteryMap {
  const gaps = computeGaps(role, roleLevel, state);
  const onMap = new Set(gaps.map((g) => g.competency));
  const nodes: MapNode[] = gaps.map((g) => {
    const cs = state.competencies[g.competency];
    const status: MapStatus =
      g.levelGap === 0 ? 'reached' : g.mastered !== null || (cs?.answered ?? 0) > 0 ? 'in-progress' : 'not-started';
    const prerequisites = (competencies.find((c) => c.id === g.competency)?.prerequisites ?? [])
      .filter((p) => onMap.has(p))
      .sort();
    return { competency: g.competency, target: g.target, mastered: g.mastered, status, prerequisites };
  });
  return { nodes, reached: nodes.filter((n) => n.status === 'reached').length, total: nodes.length };
}
