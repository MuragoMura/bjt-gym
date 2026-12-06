import assert from "node:assert/strict";
import test from "node:test";
import { kanaReadiness, n3Readiness } from "../lib/readiness";
import { isPassingScore, scoreQuiz } from "../lib/learning/scoring";
import type { QuizQuestion } from "../lib/learning/types";

test("quiz scores answered questions and deduplicates weak concepts", () => {
  const quiz = [
    { id: "a", correctChoiceId: "yes", conceptTags: ["keigo"] },
    { id: "b", correctChoiceId: "yes", conceptTags: ["particle"] },
    { id: "c", correctChoiceId: "yes", conceptTags: ["particle", "context"] },
  ] as QuizQuestion[];
  const result = scoreQuiz({ moduleId: "business", quiz, answers: { a: "yes", b: "no" } });
  assert.equal(result.percent, 33);
  assert.deepEqual(result.weakConceptTags, ["particle", "context"]);
  assert.equal(isPassingScore(79), false);
  assert.equal(isPassingScore(80), true);
  assert.equal(scoreQuiz({ moduleId: "empty", quiz: [], answers: {} }).percent, 0);
});

test("readiness keeps kana accuracy weighted and N3 sections balanced", () => {
  assert.equal(kanaReadiness({ hiraganaScore: 100, katakanaScore: 100, typingScore: 50, speedScore: 0 }), 85);
  assert.equal(n3Readiness({ vocabScore: 100, grammarScore: 80, listeningScore: 60, readingScore: 40 }), 70);
});
