import type { Lang } from '../../config/site';
import { LEVELS, levelRank, type LearnerState, type Level, type MapNode, type MasteryMap as MapData } from '../../engine';
import { fmt, t, type UiKey } from '../../i18n';

interface Props {
  lang: Lang;
  map: MapData;
  state: LearnerState;
  title: (competencyId: string) => string;
  /** false = "Hide game elements": plain list, no card styling, no status chips, no prerequisite links. */
  game: boolean;
}

const levelLabel = (lang: Lang, level: Level | null) => (level ? t(lang, `level.${level}`) : t(lang, 'level.none'));

const STATUS_KEY: Record<MapNode['status'], UiKey> = {
  reached: 'map.status.reached',
  'in-progress': 'map.status.inProgress',
  'not-started': 'map.status.notStarted',
};
const CARD: Record<MapNode['status'], string> = {
  reached: 'border-ok bg-ok-soft',
  'in-progress': 'border-line bg-paper',
  'not-started': 'border-line bg-surface',
};

/**
 * The role's competencies as a map (docs/LEARNING-DESIGN.md L2): current level against target, status as words,
 * prerequisites as in-page links. A plain list for screen readers; the bars keep role="meter".
 * Progress is "X of Y targets reached", never points.
 */
export function MasteryMap({ lang, map, state, title, game }: Props) {
  return (
    <>
      <p class="mb-3 text-sm text-muted" data-testid="progress">
        {fmt(t(lang, 'map.targetsReached'), { x: String(map.reached), y: String(map.total) })}
      </p>
      <ul class={game ? 'grid gap-3 sm:grid-cols-2' : 'space-y-4'} data-testid="mastery-map" data-game={game ? 'on' : 'off'}>
        {map.nodes.map((n) => {
          const current = levelRank(n.mastered);
          const target = levelRank(n.target);
          const name = title(n.competency);
          return (
            <li key={n.competency} id={`map-${n.competency}`} class={game ? `rounded-lg border p-3 ${CARD[n.status]}` : ''}>
              <div class="flex flex-wrap justify-between gap-2">
                <span class="font-medium">
                  {name}
                  {game && (
                    <span class="ml-2 inline-block whitespace-nowrap rounded-sm border border-current px-1.5 py-0.5 text-xs font-semibold" data-testid="map-status">
                      {t(lang, STATUS_KEY[n.status])}
                    </span>
                  )}
                </span>
                <span class="text-sm text-muted">
                  {t(lang, 'dashboard.current')}: {levelLabel(lang, n.mastered)} · {t(lang, 'dashboard.target')}: {levelLabel(lang, n.target)} ·{' '}
                  {t(lang, 'dashboard.rating')}: {Math.round(state.competencies[n.competency]?.rating ?? 0)}
                </span>
              </div>
              <div
                class="mt-1 flex h-3 gap-0.5"
                role="meter"
                aria-valuemin={0}
                aria-valuemax={LEVELS.length}
                aria-valuenow={current}
                aria-label={`${name}: ${levelLabel(lang, n.mastered)} / ${levelLabel(lang, n.target)}`}
              >
                {LEVELS.map((l, i) => (
                  <div
                    key={l}
                    class={`flex-1 rounded-sm ${i < current ? 'bg-signal' : i < target ? 'border border-signal bg-signal-soft' : 'bg-sunken'}`}
                  />
                ))}
              </div>
              {game && n.prerequisites.length > 0 && (
                <p class="mt-2 text-sm">
                  {t(lang, 'map.buildsOn')}:{' '}
                  {n.prerequisites.map((p, i) => (
                    <span key={p}>
                      {i > 0 && ', '}
                      <a class="text-brand underline" href={`#map-${p}`}>
                        {title(p)}
                      </a>
                    </span>
                  ))}
                </p>
              )}
            </li>
          );
        })}
      </ul>
    </>
  );
}
