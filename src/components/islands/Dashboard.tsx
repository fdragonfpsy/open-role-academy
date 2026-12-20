import { useState } from 'preact/hooks';
import type { Lang } from '../../config/site';
import {
  buildLearningPath,
  buildMasteryMap,
  exportProgress,
  importProgress,
  recordAnswer,
  reviewQueue,
  type LearnerState,
  type Level,
} from '../../engine';
import { localizePath, t } from '../../i18n';
import { todayIso } from '../../lib/storage';
import { useProgress } from '../../lib/use-progress';
import { useSettings } from '../../lib/use-settings';
import type { CompetencyView, QuizItem, RoleView, UnitView } from '../../lib/types';
import { MasteryMap } from './MasteryMap';
import { QuizItemView } from './QuizItemView';
import { SyncStatus } from './SyncStatus';

interface Props {
  lang: Lang;
  roles: RoleView[];
  competencies: CompetencyView[];
  units: UnitView[];
  items: QuizItem[];
}

const levelLabel = (lang: Lang, level: Level | null) => (level ? t(lang, `level.${level}`) : t(lang, 'level.none'));

export default function Dashboard({ lang, roles, competencies, units, items }: Props) {
  const { state, loaded, save, clear, retry, status } = useProgress(lang);
  const { settings, update } = useSettings();
  const [message, setMessage] = useState('');
  const [reviewing, setReviewing] = useState<QuizItem[] | null>(null);
  const [reviewIndex, setReviewIndex] = useState(0);

  const onImport = async (e: Event) => {
    const input = e.currentTarget as HTMLInputElement;
    const file = input.files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      try {
        JSON.parse(text);
      } catch {
        throw new Error(t(lang, 'dashboard.importInvalidJson'));
      }
      let imported: LearnerState;
      try {
        imported = importProgress(text);
      } catch {
        throw new Error(t(lang, 'dashboard.importInvalidFile'));
      }
      if (!roles.some((r) => r.id === imported.roleId)) throw new Error(t(lang, 'dashboard.importUnknownRole'));
      save(imported);
      setMessage(t(lang, 'dashboard.importOk'));
    } catch (err) {
      setMessage(`${t(lang, 'dashboard.importError')}: ${(err as Error).message}`);
    } finally {
      input.value = '';
    }
  };

  const importControl = (
    <label class="inline-block cursor-pointer rounded-md border border-brand min-h-11 px-4 py-2 font-semibold text-brand">
      {t(lang, 'dashboard.import')}
      <input type="file" accept="application/json,.json" class="sr-only" onChange={onImport} />
    </label>
  );

  if (!loaded) return null;
  if (!state) {
    return (
      <div class="space-y-4">
        <p>{t(lang, 'dashboard.empty')}</p>
        <div class="flex flex-wrap gap-3">
          <a class="inline-block rounded-md bg-brand min-h-11 px-4 py-2 font-semibold text-on-brand" href={localizePath(lang, '/start')}>
            {t(lang, 'nav.start')}
          </a>
          {importControl}
        </div>
        {message && <p role="status">{message}</p>}
      </div>
    );
  }

  const role = roles.find((r) => r.id === state.roleId);
  if (!role) return <p>{t(lang, 'dashboard.empty')}</p>;
  const roleLevel = state.selfLevel;
  const path = buildLearningPath(role, roleLevel, state, competencies, units);
  const map = buildMasteryMap(role, roleLevel, state, competencies);
  const today = todayIso();
  const due = reviewQueue(state, today);
  const compTitle = (id: string) => competencies.find((c) => c.id === id)?.title ?? id;
  const unitView = (id: string) => units.find((u) => u.id === id);

  const download = () => {
    const blob = new Blob([exportProgress(state, new Date())], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `open-role-academy-progress-${today}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const next = path[0];
  return (
    <div class="space-y-8">
      <section aria-labelledby="next-title" class="rounded-lg border border-brand bg-brand-soft p-5">
        <h2 id="next-title" class="mb-2 text-lg font-semibold">{t(lang, 'dashboard.next')}</h2>
        {next ? (
          <a class="text-lg text-brand underline" href={localizePath(lang, `/units/${next.unit.id}`)}>
            {unitView(next.unit.id)?.title ?? next.unit.id} · {levelLabel(lang, next.level)}
          </a>
        ) : (
          <p>{t(lang, 'dashboard.allDone')}</p>
        )}
      </section>

      <section aria-labelledby="comp-title">
        <h2 id="comp-title" class="mb-1 text-lg font-semibold">{t(lang, 'dashboard.competencies')}</h2>
        <MasteryMap lang={lang} map={map} state={state} title={compTitle} game={!settings.hideGame} />
      </section>

      <section aria-labelledby="path-title">
        <h2 id="path-title" class="mb-3 text-lg font-semibold">{t(lang, 'dashboard.path')}</h2>
        {path.length === 0 ? (
          <p>{t(lang, 'dashboard.allDone')}</p>
        ) : (
          <ol class="list-decimal space-y-1 pl-6">
            {path.map((step) => (
              <li key={step.unit.id}>
                <a class="text-brand underline" href={localizePath(lang, `/units/${step.unit.id}`)}>
                  {unitView(step.unit.id)?.title ?? step.unit.id}
                </a>{' '}
                <span class="text-sm text-muted">
                  ({levelLabel(lang, step.level)}, {unitView(step.unit.id)?.minutes} {t(lang, 'unit.minutes')})
                </span>
              </li>
            ))}
          </ol>
        )}
      </section>

      <section aria-labelledby="review-title">
        <h2 id="review-title" class="mb-3 text-lg font-semibold">{t(lang, 'dashboard.reviews')}</h2>
        {reviewing && reviewing[reviewIndex] ? (
          <QuizItemView
            key={reviewing[reviewIndex]!.id}
            lang={lang}
            item={reviewing[reviewIndex]!}
            index={reviewIndex}
            total={reviewing.length}
            isLast={reviewIndex + 1 >= reviewing.length}
            onDone={(correct) => {
              const item = reviewing[reviewIndex]!;
              const nextState = recordAnswer(state, { item, correct, phase: 'review', today });
              save(nextState);
              if (reviewIndex + 1 >= reviewing.length) {
                setReviewing(null);
                setMessage(t(lang, 'dashboard.reviewsDone'));
              } else setReviewIndex(reviewIndex + 1);
            }}
          />
        ) : due.length === 0 ? (
          <p>{t(lang, 'dashboard.reviewsEmpty')}</p>
        ) : (
          <div class="space-y-3">
            <ul class="list-disc pl-6">
              {due.map((c) => (
                <li key={c.itemId}>
                  {compTitle(c.competency)} — {t(lang, 'dashboard.reviewDue')} {c.due}
                </li>
              ))}
            </ul>
            <button
              type="button"
              class="rounded-md bg-brand min-h-11 px-4 py-2 font-semibold text-on-brand"
              onClick={() => {
                setReviewing(due.map((c) => items.find((i) => i.id === c.itemId)).filter((i): i is QuizItem => !!i));
                setReviewIndex(0);
              }}
            >
              {t(lang, 'dashboard.reviewStart')}
            </button>
          </div>
        )}
      </section>

      <section aria-labelledby="settings-title" class="space-y-2 border-t border-line pt-6">
        <h2 id="settings-title" class="text-lg font-semibold">{t(lang, 'settings.title')}</h2>
        <label class="flex min-h-11 items-start gap-3">
          <input
            type="checkbox"
            class="mt-1 h-5 w-5"
            checked={settings.hideGame}
            onChange={(e) => update({ hideGame: (e.currentTarget as HTMLInputElement).checked })}
            aria-describedby="hide-game-hint"
          />
          <span>
            <span class="font-medium">{t(lang, 'settings.hideGame')}</span>
            <span id="hide-game-hint" class="block text-sm text-muted">{t(lang, 'settings.hideGame.hint')}</span>
          </span>
        </label>
      </section>

      <section class="space-y-3 border-t border-line pt-6">
        <p class="text-sm text-muted">{t(lang, 'dashboard.storage')}</p>
        <SyncStatus lang={lang} status={status} onRetry={retry} />
        <div class="flex flex-wrap gap-3">
          <button type="button" class="rounded-md border border-brand min-h-11 px-4 py-2 font-semibold text-brand" onClick={download}>
            {t(lang, 'dashboard.export')}
          </button>
          {importControl}
          <button
            type="button"
            class="rounded-md border border-danger min-h-11 px-4 py-2 font-semibold text-danger"
            onClick={() => {
              if (window.confirm(t(lang, 'dashboard.resetConfirm'))) {
                clear();
                setMessage(t(lang, status === 'local' ? 'dashboard.reset.done' : 'sync.resetKept'));
              }
            }}
          >
            {t(lang, 'dashboard.reset')}
          </button>
        </div>
        {message && <p role="status">{message}</p>}
      </section>
    </div>
  );
}
