import React, { useState } from 'react';
import { BookOpen, Check, Copy, RotateCcw, Share2 } from 'lucide-react';
import { ENGLISH_EXPRESSIONS, QUIZ_QUESTIONS, STORY_CARDS } from '../data/dancheongContent';
import {
  buildShareSummary,
  getPalaceInsiderBadge,
} from '../utils/dancheongEngine';
import { PalaceSealBadge, PineTreeIcon } from './StoryIcons';

interface EndScreenProps {
  correctCount: number;
  matchedExpressionCount: number;
  onReadStoryAgain: () => void;
  onRetakeQuiz: () => void;
  onStartOver: () => void;
}

export function EndScreen({
  correctCount,
  matchedExpressionCount,
  onReadStoryAgain,
  onRetakeQuiz,
  onStartOver,
}: EndScreenProps) {
  const badge = getPalaceInsiderBadge(correctCount, QUIZ_QUESTIONS.length);
  const shareText = buildShareSummary(
    correctCount,
    QUIZ_QUESTIONS.length,
    matchedExpressionCount
  );

  const [shareStatus, setShareStatus] = useState<'idle' | 'copied' | 'preview'>('idle');

  const handleShare = async () => {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(shareText);
        setShareStatus('copied');
        return;
      }
    } catch {
      // Fallback below if clipboard API is unavailable in sandboxed iframe
    }
    setShareStatus('preview');
  };

  return (
    <section
      aria-labelledby="end-heading"
      className="mx-auto max-w-5xl px-4 py-8 sm:px-6 sm:py-12"
    >
      {/* Badge & Score Celebration Card */}
      <div className="rounded-2xl border border-hanji-border bg-hanji-card p-6 shadow-sm sm:p-10">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
          {/* Seal Emblem */}
          <div className="flex flex-col items-center justify-center lg:col-span-4">
            <PalaceSealBadge className="h-40 w-40 sm:h-44 sm:w-44" />
            <p className="mt-3 text-xs font-semibold tracking-wider text-jade-dark">
              Badge Unlocked
            </p>
          </div>

          {/* Score & Summary */}
          <div className="text-center lg:col-span-8 lg:text-left">
            <p className="text-xs font-semibold text-vermilion-dark">
              {badge.tier}
            </p>
            <h1
              id="end-heading"
              className="mt-1 font-serif text-3xl font-semibold text-ink sm:text-4xl"
            >
              You Unlocked the &ldquo;{badge.title}&rdquo; Badge
            </h1>
            <p className="mt-3 max-w-xl text-base leading-relaxed text-ink-muted mx-auto lg:mx-0">
              {badge.message}
            </p>

            {/* Clean unboxed summary metrics */}
            <div className="mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 border-y border-hanji-border py-4 lg:justify-start">
              <div>
                <span className="block text-xs text-ink-muted">Quiz Score</span>
                <span className="font-serif text-2xl font-bold text-ink tabular-nums">
                  {correctCount} / {QUIZ_QUESTIONS.length}
                </span>
              </div>
              <span aria-hidden="true" className="hidden h-8 w-px bg-hanji-border sm:block" />
              <div>
                <span className="block text-xs text-ink-muted">Story Cards</span>
                <span className="font-serif text-2xl font-bold text-jade-dark tabular-nums">
                  {STORY_CARDS.length} / {STORY_CARDS.length}
                </span>
              </div>
              <span aria-hidden="true" className="hidden h-8 w-px bg-hanji-border sm:block" />
              <div>
                <span className="block text-xs text-ink-muted">Expressions Matched</span>
                <span className="font-serif text-2xl font-bold text-vermilion-dark tabular-nums">
                  {matchedExpressionCount} / {ENGLISH_EXPRESSIONS.length}
                </span>
              </div>
            </div>

            {/* Primary Share CTA + Secondary Review Links */}
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3 lg:justify-start">
              <button
                type="button"
                onClick={handleShare}
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-vermilion px-6 py-2.5 text-sm font-semibold text-hanji whitespace-nowrap transition-colors hover:bg-vermilion-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-vermilion"
              >
                {shareStatus === 'copied' ? (
                  <>
                    <Check className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>Copied Summary to Share</span>
                  </>
                ) : (
                  <>
                    <Share2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>Share</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={onReadStoryAgain}
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl border border-hanji-border bg-hanji px-4 py-2.5 text-sm font-semibold text-ink whitespace-nowrap transition-colors hover:bg-hanji-surface focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-jade"
              >
                <BookOpen className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Review Story</span>
              </button>

              <button
                type="button"
                onClick={onRetakeQuiz}
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl border border-hanji-border bg-hanji px-4 py-2.5 text-sm font-semibold text-ink whitespace-nowrap transition-colors hover:bg-hanji-surface focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-jade"
              >
                <RotateCcw className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Retake Quiz</span>
              </button>
            </div>

            {/* Shareable summary confirmation box */}
            {shareStatus !== 'idle' && (
              <div
                role="status"
                aria-live="polite"
                className="mt-5 rounded-xl border border-jade/30 bg-jade-soft/60 p-4 text-left"
              >
                <p className="flex items-center gap-2 text-xs font-semibold text-jade-dark">
                  {shareStatus === 'copied' ? (
                    <Check className="h-4 w-4 shrink-0" aria-hidden="true" />
                  ) : (
                    <Copy className="h-4 w-4 shrink-0" aria-hidden="true" />
                  )}
                  <span>
                    {shareStatus === 'copied'
                      ? 'Your Palace Insider card has been copied — paste it into a message to friends!'
                      : 'Copy the message below to share with classmates:'}
                  </span>
                </p>
                <pre className="mt-2 whitespace-pre-wrap font-sans text-xs leading-relaxed text-ink">
                  {shareText}
                </pre>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Pocket English Expression Reference */}
      <div className="mt-8 rounded-2xl border border-hanji-border bg-hanji-card p-6 sm:p-8">
        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="flex items-center gap-2 text-xs font-semibold text-jade-dark">
              <PineTreeIcon className="h-5 w-5 shrink-0 text-jade" />
              <span>Palace Tour Pocket Phrasebook</span>
            </p>
            <h2 className="mt-1 font-serif text-xl font-semibold text-ink sm:text-2xl">
              3 Expressions to Use on Your Next Visit
            </h2>
          </div>

          <button
            type="button"
            onClick={onStartOver}
            className="hidden min-h-[42px] items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-medium text-ink-muted whitespace-nowrap transition-colors hover:bg-hanji-surface hover:text-ink sm:inline-flex"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            <span>Start Over</span>
          </button>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-3">
          {ENGLISH_EXPRESSIONS.map((expr, idx) => (
            <div
              key={expr.id}
              className="rounded-xl border border-hanji-border bg-hanji p-4"
            >
              <span className="text-xs font-semibold text-vermilion tabular-nums">
                0{idx + 1}.
              </span>
              <h3 className="mt-1 font-serif text-lg font-semibold text-ink">
                {expr.phrase}
              </h3>
              <p className="mt-1.5 text-sm text-ink-muted">{expr.meaning}</p>
              <p className="mt-3 border-t border-hanji-border pt-2.5 text-xs leading-relaxed italic text-jade-dark">
                &ldquo;{expr.example}&rdquo;
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
