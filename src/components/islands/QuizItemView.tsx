import { useEffect, useLayoutEffect, useRef, useState } from 'preact/hooks';
import type { Lang } from '../../config/site';
import { t, type UiKey } from '../../i18n';
import type { QuizItem } from '../../lib/types';
import { Icon } from './Icon';

interface Props {
  lang: Lang;
  item: QuizItem;
  index: number;
  total: number;
  /** Called after the learner has seen the feedback and continues. */
  onDone: (correct: boolean) => void;
  isLast: boolean;
}

type ChoiceState = 'right' | 'wrong' | 'missed' | 'plain';

const TAG: Record<Exclude<ChoiceState, 'plain'>, { key: UiKey; icon: 'check' | 'x' }> = {
  right: { key: 'quiz.tagRight', icon: 'check' },
  wrong: { key: 'quiz.tagWrong', icon: 'x' },
  missed: { key: 'quiz.tagMissed', icon: 'check' },
};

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

  const stateOf = (correct: boolean, i: number): ChoiceState | undefined => {
    if (!checked) return undefined;
    if (correct) return selected.includes(i) ? 'right' : 'missed';
    return selected.includes(i) ? 'wrong' : 'plain';
  };

  const name = `q-${item.id}`;
  return (
    <form
      class="rounded-lg border border-line bg-surface p-5 sm:p-6"
      onSubmit={(e) => {
        e.preventDefault();
        if (!checked) setChecked(true);
        else onDone(isCorrect);
      }}
    >
      <fieldset>
        <legend class="mb-3 w-full p-0">
          <span class="block text-sm font-semibold text-muted">
            {t(lang, 'quiz.question')} {index + 1} {t(lang, 'quiz.of')} {total}
          </span>
          <span class="block text-sm text-muted">{multi ? t(lang, 'quiz.selectAll') : t(lang, 'quiz.selectOne')}</span>
        </legend>
        <p ref={stemRef} tabIndex={-1} class="mb-5 text-lg font-medium">{item.stem}</p>
        <div class="space-y-3">
          {item.options.map((o, i) => {
            const id = `${name}-${i}`;
            const state = stateOf(o.correct, i);
            const tag = state && state !== 'plain' ? TAG[state] : undefined;
            return (
              <label key={id} for={id} class="choice" data-state={state}>
                <input
                  id={id}
                  type={multi ? 'checkbox' : 'radio'}
                  name={name}
                  checked={selected.includes(i)}
                  disabled={checked}
                  onChange={() => toggle(i)}
                />
                <span class="min-w-0">
                  <span class="block">{o.text}</span>
                  {tag && (
                    <span class="choice-tag">
                      <Icon name={tag.icon} />
                      {t(lang, tag.key)}
                    </span>
                  )}
                </span>
              </label>
            );
          })}
        </div>
      </fieldset>
      {checked && (
        <div class="mt-5 rounded-md bg-sunken p-4" role="status" aria-live="polite">
          <p class="flex items-center gap-2.5 font-semibold">
            <span class={`state-badge h-6 w-6 ${isCorrect ? 'bg-ok' : 'bg-note'}`}>
              <Icon name={isCorrect ? 'check' : 'x'} />
            </span>
            {isCorrect ? t(lang, 'quiz.correct') : t(lang, 'quiz.incorrect')}
          </p>
          <p class="mt-2">{item.explanation}</p>
        </div>
      )}
      <button ref={submitRef} type="submit" disabled={selected.length === 0} class="btn-primary mt-5">
        {!checked ? t(lang, 'quiz.check') : isLast ? t(lang, 'quiz.finish') : t(lang, 'quiz.next')}
      </button>
    </form>
  );
}
