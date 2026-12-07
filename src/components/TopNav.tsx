import React from 'react';
import { RotateCcw } from 'lucide-react';
import type { AppScreen } from '../utils/dancheongEngine';
import { PalaceEavesIcon } from './StoryIcons';

interface TopNavProps {
  currentScreen: AppScreen;
  onNavigate: (screen: AppScreen) => void;
  onRestart: () => void;
}

const NAV_ITEMS: { id: AppScreen; label: string }[] = [
  { id: 'start', label: 'Start' },
  { id: 'story', label: 'Story' },
  { id: 'quiz', label: 'Quiz' },
  { id: 'expressions', label: 'Expressions' },
  { id: 'end', label: 'Summary' },
];

export function TopNav({ currentScreen, onNavigate, onRestart }: TopNavProps) {
  return (
    <header className="sticky top-0 z-30 border-b border-hanji-border bg-hanji/95 backdrop-blur-sm">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-4 px-4 sm:gap-8 sm:px-6">
        {/* Zone 1: Single-line brand wordmark */}
        <button
          type="button"
          onClick={() => onNavigate('start')}
          className="flex min-h-[44px] shrink-0 items-center gap-2.5 text-left text-ink transition-opacity hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-jade"
        >
          <PalaceEavesIcon className="h-6 w-7 shrink-0 text-ink" />
          <span className="font-serif text-lg font-semibold tracking-tight whitespace-nowrap">
            Dancheong Decoded
          </span>
        </button>

        {/* Zone 2: Clean single-line text navigation links */}
        <nav
          aria-label="Storybook chapters"
          className="hidden items-center gap-6 md:flex"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = currentScreen === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`relative min-h-[44px] shrink-0 text-sm font-medium whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-jade ${
                  isActive
                    ? 'text-jade-dark'
                    : 'text-ink-muted hover:text-ink'
                }`}
              >
                {item.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute right-0 bottom-2 left-0 h-0.5 bg-vermilion"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Single contextual primary action */}
        <div className="flex shrink-0 items-center">
          {currentScreen === 'start' ? (
            <button
              type="button"
              onClick={() => onNavigate('story')}
              className="min-h-[40px] shrink-0 rounded-lg bg-jade px-4 py-2 text-sm font-semibold text-hanji whitespace-nowrap transition-colors hover:bg-jade-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-jade"
            >
              Begin
            </button>
          ) : (
            <button
              type="button"
              onClick={onRestart}
              className="inline-flex min-h-[40px] shrink-0 items-center gap-1.5 rounded-lg border border-hanji-border bg-hanji-card px-3.5 py-2 text-sm font-medium text-ink whitespace-nowrap transition-colors hover:bg-hanji-surface focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-jade"
            >
              <RotateCcw className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>Start Over</span>
            </button>
          )}
        </div>
      </div>

      {/* Compact mobile stage step strip — keeps total sticky height compact */}
      <nav
        aria-label="Mobile chapters"
        className="flex items-center justify-between border-t border-hanji-border/70 px-3 md:hidden"
      >
        {NAV_ITEMS.map((item) => {
          const isActive = currentScreen === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onNavigate(item.id)}
              aria-current={isActive ? 'page' : undefined}
              className={`relative flex min-h-[38px] flex-1 items-center justify-center px-1 text-xs font-medium whitespace-nowrap transition-colors ${
                isActive ? 'text-jade-dark font-semibold' : 'text-ink-muted'
              }`}
            >
              {item.label}
              {isActive && (
                <span
                  aria-hidden="true"
                  className="absolute right-2 bottom-0 left-2 h-0.5 bg-vermilion"
                />
              )}
            </button>
          );
        })}
      </nav>
    </header>
  );
}
