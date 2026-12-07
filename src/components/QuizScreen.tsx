import React from 'react';
import { ArrowRight, CheckCircle2, RotateCcw, XCircle } from 'lucide-react';
import { QUIZ_QUESTIONS } from '../data/dancheongContent';
import {
  calculateQuizScore,
  type QuizAnswerRecord,
} from '../utils/dancheongEngine';
import { PalaceEavesIcon } from './StoryIcons';

interface QuizScreenProps {
  questionIndex: number;
  answers: Record<string, QuizAnswerRecord>;
  onSelectAnswer: (questionId: string, selectedFact: boolean) => void;
  onNextQuestion: () => void;
  onRetakeQuiz: () => void;
  onContinueToExpressions: () => void;
}

export function QuizScreen({
  questionIndex,
  answers,
  onSelectAnswer,
  onNextQuestion,
  onRetakeQuiz,
  onContinueToExpressions,
}: QuizScreenProps) {
  const safeIndex = Math.max(0, Math.min(questionIndex, QUIZ_QUESTIONS.length - 1));
  const question = QUIZ_QUESTIONS[safeIndex];
  const currentAnswer = answers[question.id];
  const isAnswered = Boolean(currentAnswer);
  const isLast = safeIndex === QUIZ_QUESTIONS.length - 1;
  const score = calculateQuizScore(answers, QUIZ_QUESTIONS);
  const progressPercent = Math.round(((safeIndex + 1) / QUIZ_QUESTIONS.length) * 100);

  return (
    <section
      aria-labelledby="quiz-heading"
      className="mx-auto max-w-4xl px-4 py-6 sm:px-6 sm:py-10"
    >
      {/* Header & Progress */}
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="flex items-center gap-2 text-xs font-semibold text-jade-dark">
            <PalaceEavesIcon className="h-4 w-5 shrink-0 text-jade" />
            <span>Myth or Fact Quiz</span>
          </p>
          <h1
            id="quiz-heading"
            className="mt-1 font-serif text-2xl font-semibold text-ink sm:text-3xl"
          >
            Test Your Palace Eye
          </h1>
        </div>

        <div className="flex items-center gap-3 text-sm text-ink-muted tabular-nums">
          <span>
            Question <strong className="font-semibold text-ink">{question.number}</strong> of{' '}
            {QUIZ_QUESTIONS.length}
          </span>
          <span aria-hidden="true">·</span>
          <span>
            Score:{' '}
            <strong className="font-semibold text-jade-dark">
              {score.correct}/{QUIZ_QUESTIONS.length}
            </strong>
          </span>
        </div>
      </div>

      {/* Progress Track */}
      <div
        aria-hidden="true"
        className="mb-6 h-1.5 w-full overflow-hidden rounded-full bg-hanji-surface"
      >
        <div
          className="h-full rounded-full bg-vermilion transition-all duration-200"
          style={{ width: `${progressPercent}%` }}
        />
      </div>

      {/* Main Quiz Card */}
      <div className="overflow-hidden rounded-2xl border border-hanji-border bg-hanji-card shadow-sm">
        <div
          key={question.id}
          className="animate-fade-rise p-5 sm:p-8 lg:p-10"
        >
            <p className="text-xs font-medium text-ink-muted">
              Claim {question.number} of {QUIZ_QUESTIONS.length} · {question.topic}
            </p>

            <blockquote className="mt-4 font-serif text-xl leading-snug font-semibold text-ink sm:text-2xl lg:text-[28px]">
              &ldquo;{question.claim}&rdquo;
            </blockquote>

            <p className="mt-3 text-sm text-ink-muted">
              Is this claim a true historical fact or a common myth?
            </p>

            {/* O / X Choice Buttons */}
            <div className="mt-6 grid grid-cols-2 gap-3 sm:gap-4">
              {/* FACT (O) */}
              <button
                type="button"
                disabled={isAnswered}
                onClick={() => onSelectAnswer(question.id, true)}
                className={`group flex min-h-[76px] flex-col items-center justify-center gap-1.5 rounded-xl border-2 px-4 py-4 text-center transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-jade sm:min-h-[88px] sm:flex-row sm:gap-3 ${
                  isAnswered
                    ? question.isFact
                      ? 'border-jade bg-jade-soft text-jade-dark'
                      : currentAnswer?.selectedFact === true
                        ? 'border-vermilion bg-vermilion-soft text-vermilion-dark'
                        : 'border-hanji-border bg-hanji/50 text-ink-muted opacity-55'
                    : 'border-hanji-border bg-hanji hover:border-jade hover:bg-jade-soft/60 active:scale-[0.99] text-ink'
                }`}
              >
                <span
                  aria-hidden="true"
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border-2 font-serif text-lg font-bold ${
                    isAnswered && question.isFact
                      ? 'border-jade bg-jade text-hanji'
                      : 'border-jade text-jade-dark group-hover:bg-jade group-hover:text-hanji'
                  }`}
                >
                  O
                </span>
                <div className="text-center sm:text-left">
                  <span className="block text-base font-bold">Fact</span>
                  <span className="block text-xs opacity-80">True statement</span>
                </div>
              </button>

              {/* MYTH (X) */}
              <button
                type="button"
                disabled={isAnswered}
                onClick={() => onSelectAnswer(question.id, false)}
                className={`group flex min-h-[76px] flex-col items-center justify-center gap-1.5 rounded-xl border-2 px-4 py-4 text-center transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-vermilion sm:min-h-[88px] sm:flex-row sm:gap-3 ${
                  isAnswered
                    ? !question.isFact
                      ? 'border-jade bg-jade-soft text-jade-dark'
                      : currentAnswer?.selectedFact === false
                        ? 'border-vermilion bg-vermilion-soft text-vermilion-dark'
                        : 'border-hanji-border bg-hanji/50 text-ink-muted opacity-55'
                    : 'border-hanji-border bg-hanji hover:border-vermilion hover:bg-vermilion-soft/60 active:scale-[0.99] text-ink'
                }`}
              >
                <span
                  aria-hidden="true"
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border-2 font-serif text-lg font-bold ${
                    isAnswered && !question.isFact
                      ? 'border-jade bg-jade text-hanji'
                      : 'border-vermilion text-vermilion-dark group-hover:bg-vermilion group-hover:text-hanji'
                  }`}
                >
                  X
                </span>
                <div className="text-center sm:text-left">
                  <span className="block text-base font-bold">Myth</span>
                  <span className="block text-xs opacity-80">Common misconception</span>
                </div>
              </button>
            </div>

            {/* Immediate Dual-Coded Explanation Reveal */}
            {isAnswered && currentAnswer && (
              <div
                aria-live="polite"
                className={`animate-fade-rise mt-6 rounded-xl border p-5 ${
                  currentAnswer.isCorrect
                    ? 'border-jade/35 bg-jade-soft/70'
                    : 'border-vermilion/35 bg-vermilion-soft/75'
                }`}
              >
                <div className="flex items-start gap-3">
                  {currentAnswer.isCorrect ? (
                    <CheckCircle2
                      className="mt-0.5 h-5 w-5 shrink-0 text-jade-dark"
                      aria-hidden="true"
                    />
                  ) : (
                    <XCircle
                      className="mt-0.5 h-5 w-5 shrink-0 text-vermilion-dark"
                      aria-hidden="true"
                    />
                  )}
                  <div>
                    <p
                      className={`text-sm font-bold ${
                        currentAnswer.isCorrect ? 'text-jade-dark' : 'text-vermilion-dark'
                      }`}
                    >
                      {currentAnswer.isCorrect ? 'Correct!' : 'Not quite!'} · Answer:{' '}
                      {question.isFact ? 'Fact (O)' : 'Myth (X)'}
                    </p>
                    <p className="mt-1.5 text-sm leading-relaxed text-ink">
                      {question.explanation}
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* Bottom Controls */}
            <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-hanji-border pt-5">
              <button
                type="button"
                onClick={onRetakeQuiz}
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl px-3 py-2 text-sm font-medium text-ink-muted whitespace-nowrap transition-colors hover:bg-hanji-surface hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-jade"
              >
                <RotateCcw className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Reset Quiz</span>
              </button>

              {isAnswered && (
                <button
                  type="button"
                  onClick={isLast ? onContinueToExpressions : onNextQuestion}
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-jade px-6 py-2.5 text-sm font-semibold text-hanji whitespace-nowrap transition-colors hover:bg-jade-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-jade"
                >
                  <span>{isLast ? 'Match Expressions' : 'Next Question'}</span>
                  <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </button>
              )}
            </div>
        </div>
      </div>
    </section>
  );
}
