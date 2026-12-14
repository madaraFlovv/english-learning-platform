import assert from "node:assert/strict";
import test from "node:test";
import Fastify from "fastify";
import { registerProgressRoutes } from "./progress.js";
import type { prisma as prismaClient } from "../lib/prisma.js";

const buildApp = (options: { level?: string; verifiedLevel?: string | null } = {}) => {
  let transactionCount = 0;
  const lesson = {
    id: "lesson-1",
    topic: { level: { code: options.level ?? "A1" } },
    exercises: [
      { id: "choice-1", type: "multiple-choice", data: { correctAnswer: "yes", explanation: "Choose yes." } },
      { id: "fill-1", type: "fill-in-the-blanks", data: { correctAnswer: "seven", acceptedAnswers: ["7"], explanation: "A week has seven days." } },
    ],
  };
  const transaction = {
    userProgress: {
      upsert: async () => ({ streakDays: 0, lastActivityDate: null }),
      update: async (args: { data: { streakDays: number; lastActivityDate: Date } }) => ({
        streakDays: args.data.streakDays,
        lastActivityDate: args.data.lastActivityDate,
      }),
    },
    lessonProgress: {
      findUnique: async () => ({ bestScore: 60 }),
      upsert: async (args: unknown) => {
        const input = args as { update: { bestScore: number } };
        return {
          lessonId: "lesson-1",
          status: "COMPLETED",
          bestScore: input.update.bestScore,
          completedAt: new Date("2026-12-14T12:00:00.000Z"),
        };
      },
    },
  };
  const fakePrisma = {
    curriculumLesson: { findUnique: async () => lesson },
    userProgress: { findUnique: async () => ({ highestVerifiedLevelId: options.verifiedLevel ?? null }) },
    $transaction: async (callback: (tx: typeof transaction) => Promise<unknown>) => {
      transactionCount += 1;
      return callback(transaction);
    },
  } as unknown as typeof prismaClient;

  const app = Fastify();
  const ready = registerProgressRoutes(app, {
    prisma: fakePrisma,
    requireUserId: async () => "user-1",
  });
  return { app, ready, get transactionCount() { return transactionCount; } };
};

const headers = { origin: "http://localhost:5173" };

test("grades lesson answers on the server and never trusts a client score", async () => {
  const fixture = buildApp();
  await fixture.ready;
  const response = await fixture.app.inject({
    method: "POST",
    url: "/api/v1/users/me/progress/lessons/lesson-1/attempts",
    headers,
    payload: { answers: { "choice-1": "yes", "fill-1": "wrong" }, score: 100 },
  });
  assert.equal(response.statusCode, 200);
  assert.equal(response.json().correctAnswers, 1);
  assert.equal(response.json().score, 50);
  assert.equal(response.json().lessonProgress.bestScore, 60);
  assert.equal(fixture.transactionCount, 1);
  await fixture.app.close();
});

test("blocks attempts for lessons above the verified level", async () => {
  const fixture = buildApp({ level: "B1", verifiedLevel: null });
  await fixture.ready;
  const response = await fixture.app.inject({
    method: "POST",
    url: "/api/v1/users/me/progress/lessons/lesson-1/attempts",
    headers,
    payload: { answers: { "choice-1": "yes", "fill-1": "seven" } },
  });
  assert.equal(response.statusCode, 403);
  assert.equal(fixture.transactionCount, 0);
  await fixture.app.close();
});

test("rejects incomplete lesson attempts without persisting progress", async () => {
  const fixture = buildApp();
  await fixture.ready;
  const response = await fixture.app.inject({
    method: "POST",
    url: "/api/v1/users/me/progress/lessons/lesson-1/attempts",
    headers,
    payload: { answers: { "choice-1": "yes" } },
  });
  assert.equal(response.statusCode, 400);
  assert.equal(fixture.transactionCount, 0);
  await fixture.app.close();
});

test("checks one exercise using the server-side answer key", async () => {
  const fixture = buildApp();
  await fixture.ready;
  const response = await fixture.app.inject({
    method: "POST",
    url: "/api/v1/lessons/lesson-1/exercise-checks",
    headers,
    payload: { exerciseId: "choice-1", answer: " YES " },
  });
  assert.equal(response.statusCode, 200);
  assert.equal(response.json().result.isCorrect, true);
  await fixture.app.close();
});
