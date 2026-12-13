import type { FastifyInstance } from "fastify";
import { z } from "zod";
import { prisma } from "../lib/prisma.js";
import { requireUserId } from "../utils/requireUser.js";

const levelOrder = ["A1", "A2", "B1", "B2", "C1"] as const;
const answerKey: Record<string, string> = {
  "a1-1": "is", "a1-2": "are", "a1-3": "is", "a1-4": "children",
  "a2-1": "went", "a2-2": "much", "a2-3": "since", "a2-4": "more interesting",
  "b1-1": "have seen", "b1-2": "will stay", "b1-3": "should", "b1-4": "lived",
  "b2-1": "had started", "b2-2": "will be completed", "b2-3": "had known", "b2-4": "being",
  "c1-1": "have I heard", "c1-2": "would have acted", "c1-3": "which",
  "c1-4": "The results deteriorated considerably.",
};
const normalize = (value: string) => value.trim().toLocaleLowerCase();
const answersSchema = z.object({
  answers: z.record(z.string(), z.string().max(300)),
});

export const registerPlacementRoutes = async (app: FastifyInstance) => {
  app.post("/api/v1/placement-tests/attempts", async (request, reply) => {
    const userId = await requireUserId(request, reply);
    if (!userId) return;

    const parsed = answersSchema.safeParse(request.body);
    if (!parsed.success) {
      return reply.code(400).send({
        error: { code: "VALIDATION_ERROR", message: "A valid set of placement answers is required." },
      });
    }

    const answers = parsed.data.answers;
    const expectedIds = Object.keys(answerKey);
    if (expectedIds.some((id) => typeof answers[id] !== "string") ||
        Object.keys(answers).some((id) => !(id in answerKey))) {
      return reply.code(400).send({
        error: { code: "INCOMPLETE_TEST", message: "Answer all placement questions before submitting." },
      });
    }

    const levelResults = levelOrder.map((level, index) => {
      const ids = expectedIds.filter((id) => id.startsWith(level.toLowerCase() + "-"));
      const correctAnswers = ids.filter((id) => normalize(answers[id] ?? "") === normalize(answerKey[id] ?? "")).length;
      return {
        level,
        correctAnswers,
        totalQuestions: ids.length,
        passed: correctAnswers >= Math.ceil(ids.length * 0.75),
        order: index,
      };
    });

    let estimatedLevel = levelOrder[0];
    for (const result of levelResults) {
      if (!result.passed) break;
      estimatedLevel = result.level;
    }

    const correctAnswers = expectedIds.filter((id) =>
      normalize(answers[id] ?? "") === normalize(answerKey[id] ?? ""),
    ).length;

    const attempt = await prisma.$transaction(async (tx) => {
      const saved = await tx.placementAttempt.create({
        data: {
          userId,
          level: estimatedLevel,
          correctAnswers,
          totalQuestions: expectedIds.length,
          answers,
          levelResults,
        },
        select: { id: true, level: true, correctAnswers: true, totalQuestions: true, createdAt: true },
      });

      const existing = await tx.userProgress.upsert({
        where: { userId },
        create: { userId, currentLevelId: estimatedLevel.toLowerCase(), highestVerifiedLevelId: estimatedLevel.toLowerCase() },
        update: {},
        select: { highestVerifiedLevelId: true, currentLevelId: true },
      });

      const existingOrder = levelOrder.findIndex((level) => level.toLowerCase() === existing.highestVerifiedLevelId);
      const newOrder = levelOrder.indexOf(estimatedLevel);
      if (newOrder > existingOrder) {
        await tx.userProgress.update({
          where: { userId },
          data: {
            highestVerifiedLevelId: estimatedLevel.toLowerCase(),
            ...(existingOrder < 0 ? { currentLevelId: estimatedLevel.toLowerCase() } : {}),
          },
        });
      }
      return saved;
    });

    return {
      attempt: {
        id: attempt.id,
        level: attempt.level,
        levelId: attempt.level.toLowerCase(),
        correctAnswers: attempt.correctAnswers,
        totalQuestions: attempt.totalQuestions,
        levelResults: levelResults.map(({ order: _order, ...result }) => result),
        createdAt: attempt.createdAt.toISOString(),
      },
    };
  });
};
