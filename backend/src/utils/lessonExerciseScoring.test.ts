import assert from "node:assert/strict";
import test from "node:test";
import { checkLessonExerciseAnswer, evaluateLessonAnswers, type LessonExerciseForScoring } from "./lessonExerciseScoring.js";
const exercises: LessonExerciseForScoring[] = [
  { id: "choice-1", type: "multiple-choice", data: { correctAnswer: "goes", explanation: "Use -es with she." } },
  { id: "fill-1", type: "fill-in-the-blanks", data: { correctAnswer: "seven", acceptedAnswers: ["7"], explanation: "A week has seven days." } },
];
test("checks multiple-choice answers case-insensitively", () => {
  assert.equal(checkLessonExerciseAnswer(exercises[0]!, " GOES ").isCorrect, true);
  assert.equal(checkLessonExerciseAnswer(exercises[0]!, "go").isCorrect, false);
});
test("accepts configured alternatives for fill-in-the-blanks", () => assert.equal(checkLessonExerciseAnswer(exercises[1]!, "7").isCorrect, true));
test("calculates the final score on the server", () => {
  assert.deepEqual(evaluateLessonAnswers(exercises, { "choice-1": "goes", "fill-1": "wrong" }), { correctAnswers: 1, totalQuestions: 2, score: 50 });
});
test("rejects missing, extra, and duplicate exercise identifiers", () => {
  assert.throws(() => evaluateLessonAnswers(exercises, { "choice-1": "goes" }));
  assert.throws(() => evaluateLessonAnswers(exercises, { "choice-1": "goes", "fill-1": "7", extra: "x" }));
  assert.throws(() => evaluateLessonAnswers([...exercises, exercises[0]!], { "choice-1": "goes", "fill-1": "7" }));
});
test("rejects malformed exercise definitions", () => assert.throws(() => checkLessonExerciseAnswer({ id: "broken", type: "multiple-choice", data: { explanation: "Missing key." } }, "anything")));
