import assert from "node:assert/strict";
import test from "node:test";
import Fastify from "fastify";
import { registerTopicAssessmentRoutes } from "./topicAssessments.js";
import type { prisma as prismaClient } from "../lib/prisma.js";

const questions = [
  { id: "q1", correctAnswer: "is" },
  { id: "q2", correctAnswer: "are" },
];
const buildApp = async (options: { level?: string; verifiedLevel?: string | null } = {}) => {
  const created: unknown[] = [];
  const fakePrisma = {
    curriculumTopic: {
      findUnique: async () => ({
        assessment: { questions },
        level: { code: options.level ?? "B1" },
      }),
    },
    userProgress: {
      findUnique: async () => ({ highestVerifiedLevelId: options.verifiedLevel ?? null }),
    },
    topicAssessmentAttempt: {
      create: async (args: unknown) => {
        created.push(args);
        return {
          id: "attempt-1",
          correctAnswers: 2,
          totalQuestions: 2,
          score: 100,
          passed: true,
          createdAt: new Date("2026-12-14T12:00:00.000Z"),
        };
      },
    },
  } as unknown as typeof prismaClient;

  const app = Fastify();
  await registerTopicAssessmentRoutes(app, {
    prisma: fakePrisma,
    requireUserId: async () => "user-1",
  });
  return { app, created };
};
const headers = { origin: "http://localhost:5173" };
const answers = { q1: "is", q2: "are" };

test("blocks a locked topic assessment on the server", async () => {
  const { app, created } = await buildApp({ level: "B1", verifiedLevel: null });
  const response = await app.inject({
    method: "POST",
    url: "/api/v1/topics/topic-1/assessment-attempts",
    headers,
    payload: { answers },
  });
  assert.equal(response.statusCode, 403);
  assert.equal(created.length, 0);
  await app.close();
});

test("allows a locked assessment when opened from the public reference", async () => {
  const { app, created } = await buildApp({ level: "B1", verifiedLevel: null });
  const response = await app.inject({
    method: "POST",
    url: "/api/v1/topics/topic-1/assessment-attempts?source=reference",
    headers,
    payload: { answers },
  });
  assert.equal(response.statusCode, 200);
  assert.equal(created.length, 1);
  assert.equal(response.json().attempt.score, 100);
  await app.close();
});

test("rejects incomplete assessment answers", async () => {
  const { app, created } = await buildApp({ level: "A1" });
  const response = await app.inject({
    method: "POST",
    url: "/api/v1/topics/topic-1/assessment-attempts",
    headers,
    payload: { answers: { q1: "is" } },
  });
  assert.equal(response.statusCode, 400);
  assert.equal(created.length, 0);
  await app.close();
});

test("rejects untrusted origins", async () => {
  const { app } = await buildApp({ level: "A1" });
  const response = await app.inject({
    method: "POST",
    url: "/api/v1/topics/topic-1/assessment-attempts",
    headers: { origin: "https://attacker.example" },
    payload: { answers },
  });
  assert.equal(response.statusCode, 403);
  await app.close();
});
