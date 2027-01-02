import { useLayoutEffect, useRef, useState } from 'preact/hooks';
import type { Lang } from '../../config/site';
import {
  isLevelMastered,
  LEVELS,
  levelRank,
  levelUp,
  markLevelSeen,
  markUnitCompleted,
  recordAnswer,
  seenLevel,
  selectMasteryItems,
  type CompetencyState,
  type Level,
} from '../../engine';
import { fmt, localizePath, t } from '../../i18n';
import { todayIso } from '../../lib/storage';
import { useProgress } from '../../lib/use-progress';
import { useSettings } from '../../lib/use-settings';
import type { QuizItem } from '../../lib/types';
import { Icon } from './Icon';
import { QuizItemView } from './QuizItemView';
import { SyncStatus } from './SyncStatus';

interface Props {
  lang: Lang;
  unitId: string;
  competency: string;
  competencyTitle: string;
  level: Level;
  items: QuizItem[];
}

export default function MasteryCheck({ lang, unitId, competency, competencyTitle, level, items }: Props) {
  const { state, loaded, save, retry, status } = useProgress(lang);
  const { settings } = useSettings();
  /** Competency state when the check started: the level-up compares against it. */
  const startRef = useRef<CompetencyState | undefined>(undefined);
  const [leveledUp, setLeveledUp] = useState<Level | null>(null);
  const [queue, setQueue] = useState<QuizItem[] | null>(null);
  const [index, setIndex] = useState(0);
  const [result, setResult] = useState<boolean | null>(null);

  const resultRef = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    if (result !== null) resultRef.current?.focus();
  }, [result]);

  if (!loaded) return null;
  if (!state) {
    return (
      <p class="rounded-md border border-line bg-surface p-4">
        {t(lang, 'mastery.needStart')}{' '}
        <a class="font-semibold text-brand underline underline-offset-2" href={localizePath(lang, '/start')}>
          {t(lang, 'nav.start')}
        </a>
      </p>
    );
  }

  if (result !== null) {
    return (
      <div
        ref={resultRef}
        tabIndex={-1}
        role="status"
        class={`rounded-lg border p-5 sm:p-6 ${result ? 'border-ok bg-ok-soft' : 'border-note bg-note-soft'}`}
      >
        <div class="flex items-start gap-4">
          <span class={`state-badge h-11 w-11 ${result ? 'bg-ok' : 'bg-note'}`}>
            <Icon name={result ? 'check' : 'book-open'} class="h-6 w-6" />
          </span>
          <div class="min-w-0 flex-1">
            <p class="text-lg font-semibold">{result ? t(lang, 'mastery.passed') : t(lang, 'mastery.failed')}</p>
            {leveledUp && !settings.hideGame && (
              <div data-testid="level-up" class="level-up mt-4 flex items-center gap-4 rounded-md border border-signal bg-signal-soft p-4">
                <span class="flex h-7 shrink-0 gap-1" aria-hidden="true">
                  {LEVELS.map((l) => (
                    <span key={l} class={`w-3 rounded-sm ${levelRank(l) <= levelRank(leveledUp) ? 'bg-signal' : 'bg-surface'}`} />
                  ))}
                </span>
                <div>
                  <p class="font-semibold">{t(lang, 'levelup.title')}</p>
                  <p>{fmt(t(lang, 'levelup.text'), { level: t(lang, `level.${leveledUp}`), competency: competencyTitle })}</p>
                </div>
              </div>
            )}
            {leveledUp && settings.hideGame && (
              <p class="mt-3" data-testid="level-now">
                {fmt(t(lang, 'mastery.levelNow'), { level: t(lang, `level.${leveledUp}`), competency: competencyTitle })}
              </p>
            )}
          </div>
        </div>
        <a class="btn-primary mt-5" href={localizePath(lang, '/dashboard')}>
          {t(lang, 'placement.toDashboard')}
        </a>
        <SyncStatus lang={lang} status={status} onRetry={retry} />
      </div>
    );
  }

  if (!queue) {
    return (
      <button
        type="button"
        class="btn-primary"
        onClick={() => {
          startRef.current = state.competencies[competency];
          const selected = selectMasteryItems(items, level, state.competencies[competency]) as QuizItem[];
          setQueue(selected);
          setIndex(0);
        }}
      >
        {t(lang, 'mastery.start')}
      </button>
    );
  }

  const item = queue[index];
  if (!item) return null;
  return (
    <QuizItemView
      key={item.id}
      lang={lang}
      item={item}
      index={index}
      total={queue.length}
      isLast={index + 1 >= queue.length}
      onDone={(correct) => {
        let next = recordAnswer(state, { item, correct, phase: 'learning', today: todayIso() });
        if (index + 1 >= queue.length) {
          next = markUnitCompleted(next, unitId);
          // Informational only: no θ or path change. The flag makes each level celebrate once.
          const up = levelUp(startRef.current, next.competencies[competency], seenLevel(next, competency));
          if (up) {
            next = markLevelSeen(next, competency, up);
            setLeveledUp(up);
          }
          setResult(isLevelMastered(next.competencies[competency], level));
        } else {
          setIndex(index + 1);
        }
        save(next);
      }}
    />
  );
}
