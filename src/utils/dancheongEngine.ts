import {
  ENGLISH_EXPRESSIONS,
  QUIZ_QUESTIONS,
  SHUFFLED_MEANING_IDS,
  STORY_CARDS,
  type EnglishExpression,
  type QuizQuestion,
} from '../data/dancheongContent';

export type AppScreen = 'start' | 'story' | 'quiz' | 'expressions' | 'end';

export interface QuizAnswerRecord {
  questionId: string;
  selectedFact: boolean;
  isCorrect: boolean;
}

export interface MatchingState {
  selectedExpressionId: string | null;
  matchedIds: string[];
  attempts: number;
  lastFeedback: {
    type: 'idle' | 'match' | 'mismatch';
    message: string;
    expressionId?: string;
    meaningId?: string;
  };
}

export interface PalaceBadge {
  title: string;
  tier: string;
  message: string;
}

export function clampStoryIndex(index: number, total: number = STORY_CARDS.length): number {
  if (total <= 0) return 0;
  return Math.max(0, Math.min(index, total - 1));
}

export function getStoryProgressPercent(index: number, total: number = STORY_CARDS.length): number {
  if (total <= 0) return 0;
  const clamped = clampStoryIndex(index, total);
  return Math.round(((clamped + 1) / total) * 100);
}

export function evaluateQuizAnswer(
  question: QuizQuestion,
  selectedFact: boolean
): QuizAnswerRecord {
  return {
    questionId: question.id,
    selectedFact,
    isCorrect: question.isFact === selectedFact,
  };
}

export function recordQuizAnswer(
  existingAnswers: Record<string, QuizAnswerRecord>,
  question: QuizQuestion,
  selectedFact: boolean
): Record<string, QuizAnswerRecord> {
  // Prevent overwriting an already answered question so score stays deterministic
  if (existingAnswers[question.id]) {
    return existingAnswers;
  }
  return {
    ...existingAnswers,
    [question.id]: evaluateQuizAnswer(question, selectedFact),
  };
}

export function calculateQuizScore(
  answers: Record<string, QuizAnswerRecord>,
  questions: QuizQuestion[] = QUIZ_QUESTIONS
): { correct: number; answered: number; total: number } {
  let correct = 0;
  let answered = 0;
  for (const q of questions) {
    const record = answers[q.id];
    if (record) {
      answered += 1;
      if (record.isCorrect) {
        correct += 1;
      }
    }
  }
  return { correct, answered, total: questions.length };
}

export function createInitialMatchingState(): MatchingState {
  return {
    selectedExpressionId: null,
    matchedIds: [],
    attempts: 0,
    lastFeedback: {
      type: 'idle',
      message: 'Select an English expression, then tap its matching meaning.',
    },
  };
}

export function selectExpressionInMatcher(
  state: MatchingState,
  expressionId: string
): MatchingState {
  if (state.matchedIds.includes(expressionId)) {
    return state;
  }
  const nextSelected = state.selectedExpressionId === expressionId ? null : expressionId;
  return {
    ...state,
    selectedExpressionId: nextSelected,
    lastFeedback: nextSelected
      ? {
          type: 'idle',
          message: 'Now choose the matching meaning on the list.',
          expressionId: nextSelected,
        }
      : {
          type: 'idle',
          message: 'Select an English expression, then tap its matching meaning.',
        },
  };
}

export function attemptMatchMeaning(
  state: MatchingState,
  meaningId: string,
  expressions: EnglishExpression[] = ENGLISH_EXPRESSIONS
): MatchingState {
  if (state.matchedIds.includes(meaningId)) {
    return state;
  }
  if (!state.selectedExpressionId) {
    return {
      ...state,
      lastFeedback: {
        type: 'mismatch',
        message: 'First select one of the three English expressions, then tap its meaning.',
        meaningId,
      },
    };
  }

  const isCorrect = state.selectedExpressionId === meaningId;
  const matchedExpr = expressions.find((item) => item.id === state.selectedExpressionId);

  if (isCorrect) {
    const nextMatched = [...state.matchedIds, meaningId];
    return {
      selectedExpressionId: null,
      matchedIds: nextMatched,
      attempts: state.attempts + 1,
      lastFeedback: {
        type: 'match',
        message: matchedExpr
          ? `Matched "${matchedExpr.phrase}"! Read the story example below.`
          : 'Correct match!',
        expressionId: state.selectedExpressionId,
        meaningId,
      },
    };
  }

  return {
    ...state,
    attempts: state.attempts + 1,
    lastFeedback: {
      type: 'mismatch',
      message: matchedExpr
        ? `Not quite for "${matchedExpr.phrase}". Re-read the clue and try another meaning.`
        : 'Not quite. Try another meaning.',
      expressionId: state.selectedExpressionId,
      meaningId,
    },
  };
}

export function isMatchingComplete(
  state: MatchingState,
  total: number = ENGLISH_EXPRESSIONS.length
): boolean {
  return state.matchedIds.length >= total;
}

export function getShuffledMeaningExpressions(
  expressions: EnglishExpression[] = ENGLISH_EXPRESSIONS,
  order: string[] = SHUFFLED_MEANING_IDS
): EnglishExpression[] {
  const byId = new Map(expressions.map((expr) => [expr.id, expr]));
  const ordered: EnglishExpression[] = [];
  for (const id of order) {
    const found = byId.get(id);
    if (found) ordered.push(found);
  }
  for (const expr of expressions) {
    if (!ordered.some((item) => item.id === expr.id)) {
      ordered.push(expr);
    }
  }
  return ordered;
}

export function getPalaceInsiderBadge(correctCount: number, totalQuestions: number = QUIZ_QUESTIONS.length): PalaceBadge {
  const ratio = totalQuestions > 0 ? correctCount / totalQuestions : 0;
  if (ratio === 1) {
    return {
      title: 'Palace Insider',
      tier: 'Master Scholar · Perfect Score',
      message:
        'You decoded every secret of Korean palace paintwork—from mineral chemistry to five-color cosmology.',
    };
  }
  if (ratio >= 0.6) {
    return {
      title: 'Palace Insider',
      tier: 'Royal Courtyard Explorer',
      message:
        'You spotted the hidden wood-preserving science behind Dancheong and mastered three useful English expressions.',
    };
  }
  return {
    title: 'Palace Insider',
    tier: 'First-Semester Discoverer',
    message:
      'You unlocked the story behind Korea\'s painted palace eaves. Next time you visit a palace, look up and share what you learned!',
  };
}

export function buildShareSummary(
  correctCount: number,
  totalQuestions: number = QUIZ_QUESTIONS.length,
  matchedExpressions: number = ENGLISH_EXPRESSIONS.length
): string {
  return [
    `I unlocked the "Palace Insider" badge on Dancheong Decoded!`,
    `Quiz score: ${correctCount}/${totalQuestions} · Expressions mastered: ${matchedExpressions}/${ENGLISH_EXPRESSIONS.length} ("hidden in plain sight", "stand the test of time", "ward off").`,
    `Surprising fact: Traditional Korean Dancheong paintwork wasn't just royal decoration—its natural mineral pigments protected pine wood from moisture, sun, and insects for centuries.`,
  ].join('\n');
}
