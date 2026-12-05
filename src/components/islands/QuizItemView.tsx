import { useEffect, useLayoutEffect, useRef, useState } from 'preact/hooks';
import type { Lang } from '../../config/site';
import { t } from '../../i18n';
import type { QuizItem } from '../../lib/types';

interface Props {
  lang: Lang;
  item: QuizItem;
  index: number;
  total: number;
  /** Called after the learner has seen the feedback and continues. */
  onDone: (correct: boolean) => void;
  isLast: boolean;
}

/** Shows one single/multiple-choice item with feedback and explanation. Keyboard accessible (native inputs). */
export function QuizItemView({ lang, item, index, total, onDone, isLast }: Props) {
  const [selected, setSelected] = useState<number[]>([]);
  const [checked, setChecked] = useState(false);
  const stemRef = useRef<HTMLParagraphElement>(null);
  const submitRef = useRef<HTMLButtonElement>(null);
  const multi = item.type === 'multi';
  const correctSet = item.options.map((o, i) => (o.correct ? i : -1)).filter((i) => i >= 0);
  const isCorrect =
    selected.length === correctSet.length && correctSet.every((i) => selected.includes(i));

  const toggle = (i: number) => {
    if (checked) return;
    if (multi) setSelected(selected.includes(i) ? selected.filter((s) => s !== i) : [...selected, i]);
    else setSelected([i]);
  };

  // Focus management: new question -> stem; answer checked -> action button (disabled inputs would drop focus to <body>).
  // Layout effect: focus lands before first paint, so it can never steal focus from a control the user already tabbed to.
  useLayoutEffect(() => stemRef.current?.focus(), []);
  useEffect(() => {
    if (checked) submitRef.current?.focus();
  }, [checked]);

  const name = `q-${item.id}`;
  return (
    <form
      class="rounded-lg border border-line bg-surface p-5"
      onSubmit={(e) => {
        e.preventDefault();
        if (!checked) setChecked(true);
        else onDone(isCorrect);
      }}
    >
      <fieldset>
        <legend class="mb-1 text-sm text-muted">
          {t(lang, 'quiz.question')} {index + 1} {t(lang, 'quiz.of')} {total} ·{' '}
          {multi ? t(lang, 'quiz.selectAll') : t(lang, 'quiz.selectOne')}
        </legend>
        <p ref={stemRef} tabIndex={-1} class="mb-4 text-lg font-medium">{item.stem}</p>
        <div class="space-y-2">
          {item.options.map((o, i) => {
            const id = `${name}-${i}`;
            const state = checked ? (o.correct ? 'border-ok bg-ok-soft' : selected.includes(i) ? 'border-danger bg-danger-soft' : 'border-line') : 'border-line';
            return (
              <label key={id} for={id} class={`flex cursor-pointer items-start gap-3 rounded-md border p-3 ${state}`}>
                <input
                  id={id}
                  type={multi ? 'checkbox' : 'radio'}
                  name={name}
                  class="mt-1"
                  checked={selected.includes(i)}
                  disabled={checked}
                  onChange={() => toggle(i)}
                />
                <span>{o.text}</span>
              </label>
            );
          })}
        </div>
      </fieldset>
      {checked && (
        <div class="mt-4 rounded-md bg-sunken p-3" role="status" aria-live="polite">
          <p class={`font-semibold ${isCorrect ? 'text-ok' : 'text-danger'}`}>
            {isCorrect ? t(lang, 'quiz.correct') : t(lang, 'quiz.incorrect')}
          </p>
          <p class="mt-1">{item.explanation}</p>
        </div>
      )}
      <button
        ref={submitRef}
        type="submit"
        disabled={selected.length === 0}
        class="mt-4 rounded-md bg-brand min-h-11 px-4 py-2 font-semibold text-on-brand disabled:opacity-50"
      >
        {!checked ? t(lang, 'quiz.check') : isLast ? t(lang, 'quiz.finish') : t(lang, 'quiz.next')}
      </button>
    </form>
  );
}
