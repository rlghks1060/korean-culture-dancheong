import React from 'react';
import { ArrowRight, Check, Info, RotateCcw } from 'lucide-react';
import { ENGLISH_EXPRESSIONS } from '../data/dancheongContent';
import {
  getShuffledMeaningExpressions,
  isMatchingComplete,
  type MatchingState,
} from '../utils/dancheongEngine';
import { PineTreeIcon } from './StoryIcons';

interface ExpressionMatchScreenProps {
  matchingState: MatchingState;
  onSelectExpression: (expressionId: string) => void;
  onAttemptMeaning: (meaningId: string) => void;
  onResetMatches: () => void;
  onFinishExpressions: () => void;
}

const MEANING_LETTERS = ['A', 'B', 'C'];

export function ExpressionMatchScreen({
  matchingState,
  onSelectExpression,
  onAttemptMeaning,
  onResetMatches,
  onFinishExpressions,
}: ExpressionMatchScreenProps) {
  const shuffledMeanings = getShuffledMeaningExpressions(ENGLISH_EXPRESSIONS);
  const completed = isMatchingComplete(matchingState, ENGLISH_EXPRESSIONS.length);
  const matchedExpressions = ENGLISH_EXPRESSIONS.filter((expr) =>
    matchingState.matchedIds.includes(expr.id)
  );

  return (
    <section
      aria-labelledby="expressions-heading"
      className="mx-auto max-w-5xl px-4 py-6 sm:px-6 sm:py-10"
    >
      {/* Header */}
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="flex items-center gap-2 text-xs font-semibold text-jade-dark">
            <PineTreeIcon className="h-5 w-5 shrink-0 text-jade" />
            <span>English Expression Review</span>
          </p>
          <h1
            id="expressions-heading"
            className="mt-1 font-serif text-2xl font-semibold text-ink sm:text-3xl"
          >
            Match the Story Expressions
          </h1>
          <p className="mt-1.5 text-sm text-ink-muted">
            Tap one expression from the Dancheong story, then tap its matching meaning.
          </p>
        </div>

        <div className="flex items-center gap-3 text-sm font-medium text-ink-muted tabular-nums">
          <span>
            Matched:{' '}
            <strong className="font-semibold text-jade-dark">
              {matchingState.matchedIds.length}/{ENGLISH_EXPRESSIONS.length}
            </strong>
          </span>
        </div>
      </div>

      {/* Live Guidance / Feedback Strip */}
      <div
        role="status"
        aria-live="polite"
        className={`mb-6 flex items-start gap-2.5 rounded-xl border px-4 py-3 text-sm ${
          matchingState.lastFeedback.type === 'match'
            ? 'border-jade/35 bg-jade-soft text-jade-dark'
            : matchingState.lastFeedback.type === 'mismatch'
              ? 'border-vermilion/35 bg-vermilion-soft text-vermilion-dark'
              : 'border-hanji-border bg-hanji-card text-ink'
        }`}
      >
        {matchingState.lastFeedback.type === 'match' ? (
          <Check className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
        ) : (
          <Info className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
        )}
        <span className="font-medium">{matchingState.lastFeedback.message}</span>
      </div>

      {/* Two-Column Matching Board */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-12">
        {/* Column 1: 3 Expressions */}
        <div className="md:col-span-5">
          <h2 className="mb-3 text-xs font-semibold tracking-wide text-ink-muted">
            1. English Expressions
          </h2>
          <div className="space-y-3">
            {ENGLISH_EXPRESSIONS.map((expr, index) => {
              const isMatched = matchingState.matchedIds.includes(expr.id);
              const isSelected = matchingState.selectedExpressionId === expr.id;

              return (
                <button
                  key={expr.id}
                  type="button"
                  disabled={isMatched}
                  onClick={() => onSelectExpression(expr.id)}
                  aria-pressed={isSelected}
                  className={`flex min-h-[72px] w-full items-center justify-between gap-3 rounded-xl border-2 px-4 py-3.5 text-left transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-jade ${
                    isMatched
                      ? 'border-jade/40 bg-jade-soft/75 text-jade-dark'
                      : isSelected
                        ? 'border-vermilion bg-vermilion-soft/70 text-ink shadow-sm'
                        : 'border-hanji-border bg-hanji-card text-ink hover:border-jade/60 hover:bg-hanji-surface/60'
                  }`}
                >
                  <div>
                    <span className="block text-xs font-medium text-ink-muted tabular-nums">
                      Expression {index + 1}
                    </span>
                    <span className="mt-0.5 block font-serif text-lg font-semibold">
                      &ldquo;{expr.phrase}&rdquo;
                    </span>
                  </div>

                  <span className="shrink-0 text-xs font-semibold">
                    {isMatched ? (
                      <span className="inline-flex items-center gap-1 text-jade-dark">
                        <Check className="h-4 w-4" aria-hidden="true" />
                        Matched
                      </span>
                    ) : isSelected ? (
                      <span className="text-vermilion-dark">Selected</span>
                    ) : (
                      <span className="text-ink-muted">Select</span>
                    )}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Column 2: 3 Meanings */}
        <div className="md:col-span-7">
          <h2 className="mb-3 text-xs font-semibold tracking-wide text-ink-muted">
            2. Meanings
          </h2>
          <div className="space-y-3">
            {shuffledMeanings.map((item, idx) => {
              const isMatched = matchingState.matchedIds.includes(item.id);
              const letter = MEANING_LETTERS[idx] ?? String(idx + 1);

              return (
                <button
                  key={item.id}
                  type="button"
                  disabled={isMatched}
                  onClick={() => onAttemptMeaning(item.id)}
                  className={`flex min-h-[72px] w-full items-start gap-3.5 rounded-xl border-2 px-4 py-3.5 text-left transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-jade ${
                    isMatched
                      ? 'border-jade/40 bg-jade-soft/75 text-jade-dark'
                      : matchingState.selectedExpressionId
                        ? 'border-hanji-border bg-hanji-card text-ink hover:border-jade hover:bg-jade-soft/40'
                        : 'border-hanji-border bg-hanji-card text-ink hover:bg-hanji-surface/60'
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-md text-xs font-bold ${
                      isMatched
                        ? 'bg-jade text-hanji'
                        : 'bg-hanji-surface text-ink-muted'
                    }`}
                  >
                    {isMatched ? <Check className="h-4 w-4" /> : letter}
                  </span>

                  <div className="min-w-0 flex-1">
                    <p className="text-sm leading-relaxed font-medium text-ink sm:text-[15px]">
                      {item.meaning}
                    </p>
                    {isMatched && (
                      <p className="mt-1.5 text-xs font-semibold text-jade-dark">
                        Paired with &ldquo;{item.phrase}&rdquo;
                      </p>
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Story Examples Unlocked as User Matches */}
      <div className="mt-8 rounded-2xl border border-hanji-border bg-hanji-card p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-serif text-lg font-semibold text-ink">
            Story Examples ({matchedExpressions.length} of {ENGLISH_EXPRESSIONS.length} unlocked)
          </h2>
          {matchingState.matchedIds.length > 0 && (
            <button
              type="button"
              onClick={onResetMatches}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold text-ink-muted transition-colors hover:bg-hanji-surface hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-jade"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Reset Matches</span>
            </button>
          )}
        </div>

        {matchedExpressions.length === 0 ? (
          <p className="mt-2 text-sm text-ink-muted">
            Match each expression above to unlock its Dancheong story sentence and everyday usage
            tip.
          </p>
        ) : (
          <ul className="mt-4 divide-y divide-hanji-border">
            {matchedExpressions.map((expr) => (
              <li key={expr.id} className="py-3.5 first:pt-1 last:pb-0">
                <p className="font-serif text-base font-semibold text-jade-dark">
                  {expr.phrase}
                </p>
                <p className="mt-1 text-sm text-ink">
                  &ldquo;{expr.example}&rdquo;
                </p>
                <p className="mt-1 text-xs text-ink-muted">{expr.usageTip}</p>
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* Bottom Action Bar */}
      <div className="mt-7 flex flex-col items-stretch justify-between gap-3 sm:flex-row sm:items-center">
        <p className="text-sm text-ink-muted">
          {completed
            ? 'All three expressions matched! Unlock your Palace Insider summary.'
            : `Match ${ENGLISH_EXPRESSIONS.length - matchingState.matchedIds.length} more to finish your guide.`}
        </p>

        <button
          type="button"
          disabled={!completed}
          onClick={onFinishExpressions}
          className="inline-flex min-h-[50px] items-center justify-center gap-2 rounded-xl bg-vermilion px-6 py-3 text-sm font-semibold text-hanji whitespace-nowrap transition-colors hover:bg-vermilion-dark disabled:cursor-not-allowed disabled:bg-hanji-border disabled:text-ink-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-vermilion"
        >
          <span>See Your Results</span>
          <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
        </button>
      </div>
    </section>
  );
}
