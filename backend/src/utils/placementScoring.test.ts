import assert from "node:assert/strict";
import test from "node:test";
import { evaluatePlacementAnswers, placementAnswerKey } from "./placementScoring.js";

const allCorrect = () => ({ ...placementAnswerKey });

test("all correct answers produce C1", () => {
  const result = evaluatePlacementAnswers(allCorrect());
  assert.equal(result.level, "C1");
  assert.equal(result.correctAnswers, 20);
  assert.equal(result.totalQuestions, 20);
});

test("failing A1 prevents higher levels from being unlocked", () => {
  const answers = allCorrect();
  answers["a1-1"] = "are";
  answers["a1-2"] = "is";
  const result = evaluatePlacementAnswers(answers);
  assert.equal(result.level, "A1");
  assert.equal(result.levelResults[0]?.passed, false);
});

test("answer comparison ignores surrounding whitespace and letter case", () => {
  const answers = allCorrect();
  answers["a1-1"] = "  IS ";
  const result = evaluatePlacementAnswers(answers);
  assert.equal(result.levelResults[0]?.correctAnswers, 4);
});

test("missing and unknown question IDs are rejected", () => {
  const missing = allCorrect();
  delete missing["c1-4"];
  assert.throws(() => evaluatePlacementAnswers(missing));
  assert.throws(() => evaluatePlacementAnswers({ ...allCorrect(), unknown: "answer" }));
  assert.throws(() => evaluatePlacementAnswers({ ...allCorrect(), toString: "answer" }));
});
