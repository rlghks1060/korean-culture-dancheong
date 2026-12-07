import React, { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, BookOpen } from 'lucide-react';
import { STORY_CARDS, type StoryCard } from '../data/dancheongContent';
import { clampStoryIndex, getStoryProgressPercent } from '../utils/dancheongEngine';
import { StoryCardIllustration } from './StoryIllustrations';
import { PineTreeIcon } from './StoryIcons';

interface StoryCardsScreenProps {
  cardIndex: number;
  onChangeCardIndex: (index: number) => void;
  onFinishStory: () => void;
}

/** Highlights a featured English expression cleanly inside story body prose */
function renderHighlightedBody(body: string, phrase?: string) {
  if (!phrase) return body;
  const lowerBody = body.toLowerCase();
  const idx = lowerBody.indexOf(phrase.toLowerCase());
  if (idx === -1) return body;
  const before = body.slice(0, idx);
  const match = body.slice(idx, idx + phrase.length);
  const after = body.slice(idx + phrase.length);
  return (
    <>
      {before}
      <mark className="rounded bg-jade-soft px-1.5 py-0.5 font-semibold text-jade-dark">
        {match}
      </mark>
      {after}
    </>
  );
}

export function StoryCardsScreen({
  cardIndex,
  onChangeCardIndex,
  onFinishStory,
}: StoryCardsScreenProps) {
  const safeIndex = clampStoryIndex(cardIndex, STORY_CARDS.length);
  const card: StoryCard = STORY_CARDS[safeIndex];
  const isFirst = safeIndex === 0;
  const isLast = safeIndex === STORY_CARDS.length - 1;
  const progressPercent = getStoryProgressPercent(safeIndex, STORY_CARDS.length);

  const [direction, setDirection] = useState<number>(1);
  const touchStartX = useRef<number | null>(null);
  const touchStartY = useRef<number | null>(null);

  const goToIndex = (target: number) => {
    const clamped = clampStoryIndex(target, STORY_CARDS.length);
    if (clamped === safeIndex) return;
    setDirection(clamped > safeIndex ? 1 : -1);
    onChangeCardIndex(clamped);
  };

  const handlePrev = () => {
    if (!isFirst) goToIndex(safeIndex - 1);
  };

  const handleNext = () => {
    if (isLast) {
      onFinishStory();
    } else {
      goToIndex(safeIndex + 1);
    }
  };

  // Support left/right keyboard navigation
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) {
        return;
      }
      if (e.key === 'ArrowRight') {
        if (safeIndex < STORY_CARDS.length - 1) {
          setDirection(1);
          onChangeCardIndex(safeIndex + 1);
        }
      } else if (e.key === 'ArrowLeft') {
        if (safeIndex > 0) {
          setDirection(-1);
          onChangeCardIndex(safeIndex - 1);
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [safeIndex, onChangeCardIndex]);

  const handleTouchStart = (e: React.TouchEvent) => {
    const touch = e.touches[0];
    touchStartX.current = touch.clientX;
    touchStartY.current = touch.clientY;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null || touchStartY.current === null) return;
    const touch = e.changedTouches[0];
    const deltaX = touch.clientX - touchStartX.current;
    const deltaY = touch.clientY - touchStartY.current;
    touchStartX.current = null;
    touchStartY.current = null;

    // Trigger swipe only on clear horizontal gesture
    if (Math.abs(deltaX) > 48 && Math.abs(deltaX) > Math.abs(deltaY) * 1.2) {
      if (deltaX < 0 && !isLast) {
        goToIndex(safeIndex + 1);
      } else if (deltaX > 0 && !isFirst) {
        goToIndex(safeIndex - 1);
      }
    }
  };

  return (
    <section
      aria-labelledby="story-card-title"
      className="mx-auto max-w-6xl px-4 py-6 sm:px-6 sm:py-10"
    >
      {/* Top Progress & Chapter Header */}
      <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-semibold text-jade-dark">
            Storybook · Card {card.number} of {STORY_CARDS.length}
          </p>
          <p className="mt-1 text-xs text-ink-muted">
            Swipe left or right, or use the buttons below to explore each chapter.
          </p>
        </div>

        {/* Interactive Story Card Selector Dots */}
        <div
          role="tablist"
          aria-label="Story card chapters"
          className="flex items-center gap-1.5"
        >
          {STORY_CARDS.map((item, idx) => {
            const active = idx === safeIndex;
            const visited = idx <= safeIndex;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={active}
                aria-label={`Card ${item.number}: ${item.title}`}
                onClick={() => goToIndex(idx)}
                className="flex min-h-[40px] min-w-[36px] items-center justify-center rounded-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-jade"
              >
                <span
                  className={`block h-2 rounded-full transition-all duration-200 ${
                    active
                      ? 'w-7 bg-vermilion'
                      : visited
                        ? 'w-2.5 bg-jade'
                        : 'w-2.5 bg-hanji-border'
                  }`}
                />
              </button>
            );
          })}
        </div>
      </div>

      {/* Thin hairline reading progress track */}
      <div
        aria-hidden="true"
        className="mb-6 h-1 w-full overflow-hidden rounded-full bg-hanji-surface"
      >
        <div
          className="h-full rounded-full bg-jade transition-all duration-200"
          style={{ width: `${progressPercent}%` }}
        />
      </div>

      {/* Main Swipeable Storybook Spread */}
      <div
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        className="overflow-hidden rounded-2xl border border-hanji-border bg-hanji-card shadow-sm"
      >
        <article
          key={card.id}
          className={`grid grid-cols-1 lg:grid-cols-12 lg:items-stretch ${
            direction > 0 ? 'animate-slide-right' : 'animate-slide-left'
          }`}
        >
            {/* Illustration Panel */}
            <div className="flex flex-col justify-between bg-hanji-surface/55 p-4 sm:p-6 lg:col-span-6 lg:border-r lg:border-hanji-border lg:p-8">
              <div className="flex flex-1 items-center justify-center">
                <StoryCardIllustration
                  cardId={card.id}
                  className="w-full max-w-lg rounded-xl"
                />
              </div>
              <p className="mt-4 font-serif text-xs italic text-ink-muted">
                {card.figureCaption}
              </p>
            </div>

            {/* Editorial Reading Panel */}
            <div className="flex flex-col justify-between p-5 sm:p-8 lg:col-span-6 lg:p-10">
              <div>
                <div className="flex items-center gap-2 text-xs font-medium text-ink-muted">
                  <span className="font-semibold text-vermilion tabular-nums">
                    0{card.number}
                  </span>
                  <span aria-hidden="true">/</span>
                  <span>{card.category}</span>
                </div>

                <h1
                  id="story-card-title"
                  className="mt-2 font-serif text-2xl leading-tight font-semibold text-ink sm:text-3xl"
                >
                  {card.title}
                </h1>

                <p className="mt-3 font-serif text-base font-medium text-jade-dark sm:text-lg">
                  {card.lead}
                </p>

                <p className="mt-4 text-[15px] leading-relaxed text-ink sm:text-base sm:leading-7">
                  {renderHighlightedBody(card.body, card.featuredExpression?.phrase)}
                </p>

                {/* Featured English Expression Callout when present */}
                {card.featuredExpression && (
                  <div className="mt-5 rounded-xl border border-jade/25 bg-jade-soft/60 p-4">
                    <div className="flex items-center gap-2 text-xs font-semibold text-jade-dark">
                      <BookOpen className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>English Expression Spotlight</span>
                    </div>
                    <p className="mt-1.5 text-sm text-ink">
                      <span className="font-serif font-semibold">
                        &ldquo;{card.featuredExpression.phrase}&rdquo;
                      </span>{' '}
                      — {card.featuredExpression.meaning}.
                    </p>
                  </div>
                )}

                {/* Palace Field Note */}
                <div className="mt-5 rounded-xl border border-hanji-border bg-hanji/75 p-4">
                  <p className="flex items-start gap-2.5 text-sm leading-relaxed text-ink-muted">
                    <PineTreeIcon className="mt-0.5 h-5 w-5 shrink-0 text-jade" />
                    <span>
                      <strong className="font-semibold text-ink">Palace note:</strong>{' '}
                      {card.fieldNote}
                    </span>
                  </p>
                </div>
              </div>

              {/* Card Navigation Controls (Thumb-Friendly) */}
              <div className="mt-8 flex items-center justify-between gap-3 border-t border-hanji-border pt-5">
                <button
                  type="button"
                  onClick={handlePrev}
                  disabled={isFirst}
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl border border-hanji-border bg-hanji-card px-4 py-2.5 text-sm font-semibold text-ink whitespace-nowrap transition-colors hover:bg-hanji-surface disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-jade"
                >
                  <ArrowLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Previous</span>
                </button>

                <span className="text-xs font-medium text-ink-muted tabular-nums">
                  {card.number} / {STORY_CARDS.length}
                </span>

                <button
                  type="button"
                  onClick={handleNext}
                  className={`inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold text-hanji whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 ${
                    isLast
                      ? 'bg-vermilion hover:bg-vermilion-dark focus-visible:outline-vermilion'
                      : 'bg-jade hover:bg-jade-dark focus-visible:outline-jade'
                  }`}
                >
                  <span>{isLast ? 'Take the Quiz' : 'Next Card'}</span>
                  <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </button>
              </div>
          </div>
        </article>
      </div>
    </section>
  );
}
