import assert from "node:assert/strict";
import test from "node:test";
import { calculateStreakDays, canAccessLessonLevel } from "./progressRules.js";

const date = (value: string) => new Date(value + "T00:00:00.000Z");

test("streak starts at one on the first activity day", () => assert.equal(calculateStreakDays(0, null, date("2026-12-14")), 1));
test("streak does not increase twice on the same day", () => assert.equal(calculateStreakDays(4, date("2026-12-14"), date("2026-12-14")), 4));
test("streak increases after activity on the next day", () => assert.equal(calculateStreakDays(4, date("2026-12-13"), date("2026-12-14")), 5));
test("streak resets after a missed day", () => assert.equal(calculateStreakDays(4, date("2026-12-12"), date("2026-12-14")), 1));
test("unverified users can access A1 only", () => {
  assert.equal(canAccessLessonLevel("A1", null), true);
  assert.equal(canAccessLessonLevel("A2", null), false);
});
test("verified level grants access through that level only", () => {
  assert.equal(canAccessLessonLevel("B1", "b2"), true);
  assert.equal(canAccessLessonLevel("C1", "b2"), false);
  assert.equal(canAccessLessonLevel("UNKNOWN", "c1"), false);
});
