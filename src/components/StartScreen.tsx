import React from 'react';
import { ArrowRight } from 'lucide-react';
import { HeroPalaceIllustration } from './StoryIllustrations';
import { DancheongRosetteIcon, PineTreeIcon } from './StoryIcons';

interface StartScreenProps {
  onBegin: () => void;
}

export function StartScreen({ onBegin }: StartScreenProps) {
  return (
    <section
      aria-labelledby="start-heading"
      className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-12 lg:py-16"
    >
      <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
        {/* Editorial Storybook Text Column */}
        <div className="order-2 flex flex-col justify-center lg:order-1 lg:col-span-6">
          <p className="mb-3 flex items-center gap-2 text-xs font-semibold tracking-wider text-jade-dark">
            <PineTreeIcon className="h-5 w-5 shrink-0 text-jade" />
            <span>For International Exchange Students in Their First Semester in Korea</span>
          </p>

          <h1
            id="start-heading"
            className="font-serif text-3xl leading-[1.15] font-semibold tracking-tight text-ink sm:text-4xl lg:text-[46px]"
          >
            <span className="block">Dancheong Decoded:</span>
            <span className="mt-1 block text-jade-dark">Hidden in Plain Sight</span>
          </h1>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-ink-muted sm:text-lg">
            Most people think Dancheong is just colorful royal decoration, but its main purpose was
            actually protecting the building. Layers of natural mineral pigments shielded pine wood
            from moisture, sunlight, and insects—acting as a natural preservative that helped
            palaces survive for centuries.
          </p>

          {/* Clean unboxed journey metadata (zero-pill discipline) */}
          <div className="mt-6 border-y border-hanji-border py-4">
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1.5 text-sm font-medium text-ink">
              <span className="whitespace-nowrap">6 Illustrated Story Cards</span>
              <span aria-hidden="true" className="text-vermilion">
                ·
              </span>
              <span className="whitespace-nowrap">5-Question Quiz</span>
              <span aria-hidden="true" className="text-vermilion">
                ·
              </span>
              <span className="whitespace-nowrap">3 English Expressions</span>
            </div>
            <p className="mt-1.5 text-xs text-ink-muted">
              Takes about 4 minutes · Unlock your Palace Insider badge at the end
            </p>
          </div>

          <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
            <button
              type="button"
              onClick={onBegin}
              className="inline-flex min-h-[52px] w-full items-center justify-center gap-2.5 rounded-xl bg-vermilion px-7 py-3 text-base font-semibold text-hanji shadow-sm transition-all hover:bg-vermilion-dark active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-vermilion sm:w-auto"
            >
              <span>Begin</span>
              <ArrowRight className="h-5 w-5 shrink-0" aria-hidden="true" />
            </button>
          </div>

          <p className="mt-6 flex items-center gap-2 text-xs text-ink-muted">
            <DancheongRosetteIcon className="h-4 w-4 shrink-0" />
            <span>
              Historical facts adapted from the Encyclopedia of Korean Folk Culture (National
              Folk Museum of Korea).
            </span>
          </p>
        </div>

        {/* Storybook Visual Column */}
        <div className="order-1 lg:order-2 lg:col-span-6">
          <figure className="overflow-hidden rounded-2xl border border-hanji-border bg-hanji-card p-3 shadow-sm sm:p-4">
            <HeroPalaceIllustration className="w-full rounded-xl" />
            <figcaption className="mt-3 flex items-center justify-between gap-3 px-1 text-xs text-ink-muted">
              <span className="font-serif italic">
                Sweeping palace eaves framed by Korean red pine
              </span>
              <span className="shrink-0 font-medium text-jade-dark">
                Jade · Vermilion · Hanji
              </span>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
