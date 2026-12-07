/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { QUIZ_QUESTIONS } from './data/dancheongContent';
import {
  attemptMatchMeaning,
  calculateQuizScore,
  createInitialMatchingState,
  recordQuizAnswer,
  selectExpressionInMatcher,
  type AppScreen,
  type MatchingState,
  type QuizAnswerRecord,
} from './utils/dancheongEngine';
import { TopNav } from './components/TopNav';
import { StartScreen } from './components/StartScreen';
import { StoryCardsScreen } from './components/StoryCardsScreen';
import { QuizScreen } from './components/QuizScreen';
import { ExpressionMatchScreen } from './components/ExpressionMatchScreen';
import { EndScreen } from './components/EndScreen';
import { PalaceEavesIcon, PineTreeIcon } from './components/StoryIcons';

function getInitialScreen(): AppScreen {
  if (typeof window !== 'undefined') {
    const params = new URLSearchParams(window.location.search);
    if (params.get('autostart') === '1') {
      return 'story';
    }
  }
  return 'start';
}

export default function App() {
  const [screen, setScreen] = useState<AppScreen>(getInitialScreen);
  const [storyIndex, setStoryIndex] = useState<number>(0);
  const [quizIndex, setQuizIndex] = useState<number>(0);
  const [quizAnswers, setQuizAnswers] = useState<Record<string, QuizAnswerRecord>>({});
  const [matchingState, setMatchingState] = useState<MatchingState>(createInitialMatchingState);

  const navigateTo = (next: AppScreen) => {
    setScreen(next);
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleRestartAll = () => {
    setStoryIndex(0);
    setQuizIndex(0);
    setQuizAnswers({});
    setMatchingState(createInitialMatchingState());
    navigateTo('start');
  };

  const handleSelectQuizAnswer = (questionId: string, selectedFact: boolean) => {
    const question = QUIZ_QUESTIONS.find((q) => q.id === questionId);
    if (!question) return;
    setQuizAnswers((prev) => recordQuizAnswer(prev, question, selectedFact));
  };

  const handleNextQuizQuestion = () => {
    setQuizIndex((prev) => Math.min(prev + 1, QUIZ_QUESTIONS.length - 1));
  };

  const handleRetakeQuiz = () => {
    setQuizAnswers({});
    setQuizIndex(0);
    navigateTo('quiz');
  };

  const handleSelectExpression = (expressionId: string) => {
    setMatchingState((prev) => selectExpressionInMatcher(prev, expressionId));
  };

  const handleAttemptMeaning = (meaningId: string) => {
    setMatchingState((prev) => attemptMatchMeaning(prev, meaningId));
  };

  const handleResetMatches = () => {
    setMatchingState(createInitialMatchingState());
  };

  const quizScore = calculateQuizScore(quizAnswers, QUIZ_QUESTIONS);

  return (
    <div
      data-screen={screen}
      className="hanji-paper flex min-h-screen flex-col text-ink"
    >
      <TopNav
        currentScreen={screen}
        onNavigate={navigateTo}
        onRestart={handleRestartAll}
      />

      <main className="flex-1">
        {screen === 'start' && (
          <StartScreen
            onBegin={() => {
              setStoryIndex(0);
              navigateTo('story');
            }}
          />
        )}

        {screen === 'story' && (
          <StoryCardsScreen
            cardIndex={storyIndex}
            onChangeCardIndex={setStoryIndex}
            onFinishStory={() => navigateTo('quiz')}
          />
        )}

        {screen === 'quiz' && (
          <QuizScreen
            questionIndex={quizIndex}
            answers={quizAnswers}
            onSelectAnswer={handleSelectQuizAnswer}
            onNextQuestion={handleNextQuizQuestion}
            onRetakeQuiz={handleRetakeQuiz}
            onContinueToExpressions={() => navigateTo('expressions')}
          />
        )}

        {screen === 'expressions' && (
          <ExpressionMatchScreen
            matchingState={matchingState}
            onSelectExpression={handleSelectExpression}
            onAttemptMeaning={handleAttemptMeaning}
            onResetMatches={handleResetMatches}
            onFinishExpressions={() => navigateTo('end')}
          />
        )}

        {screen === 'end' && (
          <EndScreen
            correctCount={quizScore.correct}
            matchedExpressionCount={matchingState.matchedIds.length}
            onReadStoryAgain={() => {
              setStoryIndex(0);
              navigateTo('story');
            }}
            onRetakeQuiz={handleRetakeQuiz}
            onStartOver={handleRestartAll}
          />
        )}
      </main>

      <footer className="mt-10 border-t border-hanji-border/80 bg-hanji-surface/45">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-4 py-5 text-center text-xs text-ink-muted sm:flex-row sm:px-6 sm:text-left">
          <div className="flex items-center gap-2">
            <PalaceEavesIcon className="h-4 w-5 shrink-0 text-jade" />
            <span className="font-medium text-ink">Dancheong Decoded</span>
            <span aria-hidden="true">·</span>
            <span>Cultural &amp; English Mini-Guide</span>
          </div>
          <div className="flex items-center gap-2">
            <PineTreeIcon className="h-4 w-4 shrink-0 text-jade" />
            <span>Reference: Encyclopedia of Korean Folk Culture (National Folk Museum of Korea)</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
