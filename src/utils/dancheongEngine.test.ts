import test from 'node:test';
import assert from 'node:assert/strict';
import {
  ENGLISH_EXPRESSIONS,
  QUIZ_QUESTIONS,
  STORY_CARDS,
} from '../data/dancheongContent';
import {
  attemptMatchMeaning,
  buildShareSummary,
  calculateQuizScore,
  clampStoryIndex,
  createInitialMatchingState,
  getPalaceInsiderBadge,
  getShuffledMeaningExpressions,
  getStoryProgressPercent,
  isMatchingComplete,
  recordQuizAnswer,
  selectExpressionInMatcher,
} from './dancheongEngine';

test('content meets PRD counts, required expressions, and English-only constraint', () => {
  assert.equal(STORY_CARDS.length, 6);
  assert.equal(QUIZ_QUESTIONS.length, 5);
  assert.equal(ENGLISH_EXPRESSIONS.length, 3);

  const phrases = ENGLISH_EXPRESSIONS.map((e) => e.phrase);
  assert.deepEqual(phrases, [
    'hidden in plain sight',
    'stand the test of time',
    'ward off',
  ]);

  assert.deepEqual(
    ENGLISH_EXPRESSIONS.map((e) => e.meaning),
    [
      'visible, but nobody notices',
      'to stay strong, valuable, or preserved for a long time',
      'to keep away or protect against something bad',
    ]
  );

  assert.deepEqual(
    ENGLISH_EXPRESSIONS.map((e) => e.example),
    [
      'The protective science of Dancheong is hidden in plain sight right above your head on palace roofs.',
      'Layers of natural mineral pigments helped Korean wooden palaces stand the test of time.',
      'Dancheong helped ward off moisture and insects—and symbolically, bad luck too.',
    ]
  );

  // Verify zero Hangul characters appear in any educational copy
  const hangulRegex = /[\uAC00-\uD7AF\u1100-\u11FF\u3130-\u318F]/;
  const serialized = JSON.stringify({
    STORY_CARDS,
    QUIZ_QUESTIONS,
    ENGLISH_EXPRESSIONS,
  });
  assert.equal(hangulRegex.test(serialized), false, 'All content text must be in English');
});

test('story card index clamping and progress calculation', () => {
  assert.equal(clampStoryIndex(-2), 0);
  assert.equal(clampStoryIndex(0), 0);
  assert.equal(clampStoryIndex(5), 5);
  assert.equal(clampStoryIndex(99), 5);

  assert.equal(getStoryProgressPercent(0, 6), 17);
  assert.equal(getStoryProgressPercent(5, 6), 100);
});

test('quiz scoring records answers once and calculates totals accurately', () => {
  let answers = {};
  answers = recordQuizAnswer(answers, QUIZ_QUESTIONS[0], false); // correct (Myth)
  answers = recordQuizAnswer(answers, QUIZ_QUESTIONS[0], true); // ignored duplicate
  answers = recordQuizAnswer(answers, QUIZ_QUESTIONS[1], true); // correct (Fact)
  answers = recordQuizAnswer(answers, QUIZ_QUESTIONS[2], true); // incorrect (actually Myth)

  const score = calculateQuizScore(answers);
  assert.equal(score.answered, 3);
  assert.equal(score.correct, 2);
  assert.equal(score.total, 5);
});

test('expression matching state machine handles selection, mismatches, and completion', () => {
  let state = createInitialMatchingState();
  assert.equal(isMatchingComplete(state), false);

  // Attempting to tap meaning before selecting expression returns guidance without mutating matches
  state = attemptMatchMeaning(state, 'ward-off');
  assert.equal(state.matchedIds.length, 0);
  assert.equal(state.lastFeedback.type, 'mismatch');

  // Select first expression, try wrong meaning
  state = selectExpressionInMatcher(state, 'hidden-in-plain-sight');
  assert.equal(state.selectedExpressionId, 'hidden-in-plain-sight');
  state = attemptMatchMeaning(state, 'ward-off');
  assert.equal(state.matchedIds.length, 0);
  assert.equal(state.attempts, 1);
  assert.equal(state.lastFeedback.type, 'mismatch');

  // Match all 3 correctly
  state = attemptMatchMeaning(state, 'hidden-in-plain-sight');
  assert.equal(state.matchedIds.length, 1);
  assert.equal(state.selectedExpressionId, null);
  assert.equal(state.lastFeedback.type, 'match');

  state = selectExpressionInMatcher(state, 'stand-the-test-of-time');
  state = attemptMatchMeaning(state, 'stand-the-test-of-time');

  state = selectExpressionInMatcher(state, 'ward-off');
  state = attemptMatchMeaning(state, 'ward-off');

  assert.equal(isMatchingComplete(state), true);
  assert.equal(state.matchedIds.length, 3);
});

test('shuffled meanings preserve all expressions in non-trivial order', () => {
  const shuffled = getShuffledMeaningExpressions();
  assert.equal(shuffled.length, 3);
  assert.notEqual(shuffled[0].id, ENGLISH_EXPRESSIONS[0].id);
});

test('Palace Insider badge and share summary include expected English text', () => {
  const perfectBadge = getPalaceInsiderBadge(5, 5);
  assert.equal(perfectBadge.title, 'Palace Insider');

  const summary = buildShareSummary(4, 5, 3);
  assert.ok(summary.includes('Palace Insider'));
  assert.ok(summary.includes('4/5'));
  assert.ok(summary.includes('hidden in plain sight'));
});
