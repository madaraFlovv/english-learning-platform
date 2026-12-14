import type { FastifyInstance } from "fastify";
import { z } from "zod";
import { prisma } from "../lib/prisma.js";
import { requireUserId } from "../utils/requireUser.js";
import { requireTrustedOrigin } from "../utils/requireTrustedOrigin.js";
import { evaluatePlacementAnswers, placementLevels } from "../utils/placementScoring.js";

const answersSchema = z.object({
  answers: z.record(z.string().trim().min(1).max(120), z.string().trim().min(1).max(300)).refine((answers) => Object.keys(answers).length === 20),
});

export const registerPlacementRoutes = async (app: FastifyInstance) => {
  app.post(
    "/api/v1/placement-tests/attempts",
    {
      preHandler: requireTrustedOrigin,
      config: { rateLimit: { max: 5, timeWindow: "15 minutes" } },
    },
    async (request, reply) => {
      const userId = await requireUserId(request, reply);
      if (!userId) return;

      const parsed = answersSchema.safeParse(request.body);
      if (!parsed.success) {
        return reply.code(400).send({
          error: {
            code: "VALIDATION_ERROR",
            message: "A valid set of placement answers is required.",
          },
        });
      }

      let evaluation;
      try {
        evaluation = evaluatePlacementAnswers(parsed.data.answers);
      } catch {
        return reply.code(400).send({
          error: {
            code: "INCOMPLETE_TEST",
            message: "Answer all placement questions before submitting.",
          },
        });
      }

      const {
        level: estimatedLevel,
        correctAnswers,
        totalQuestions,
        levelResults,
      } = evaluation;

      const attempt = await prisma.$transaction(async (tx) => {
        const savedAttempt = await tx.placementAttempt.create({
          data: {
            userId,
            level: estimatedLevel,
            correctAnswers,
            totalQuestions,
            answers: parsed.data.answers,
            levelResults,
          },
          select: {
            id: true,
            level: true,
            correctAnswers: true,
            totalQuestions: true,
            createdAt: true,
          },
        });

        const currentProgress = await tx.userProgress.upsert({
          where: { userId },
          create: {
            userId,
            currentLevelId: estimatedLevel.toLowerCase(),
            highestVerifiedLevelId: estimatedLevel.toLowerCase(),
          },
          update: {},
          select: {
            currentLevelId: true,
            highestVerifiedLevelId: true,
          },
        });

        const currentOrder = placementLevels.findIndex(
          (level) => level.toLowerCase() === currentProgress.highestVerifiedLevelId,
        );
        const newOrder = placementLevels.indexOf(estimatedLevel);

        if (newOrder > currentOrder) {
          await tx.userProgress.update({
            where: { userId },
            data: {
              highestVerifiedLevelId: estimatedLevel.toLowerCase(),
              ...(currentOrder < 0
                ? { currentLevelId: estimatedLevel.toLowerCase() }
                : {}),
            },
          });
        }

        return savedAttempt;
      });

      return {
        attempt: {
          id: attempt.id,
          level: attempt.level,
          levelId: attempt.level.toLowerCase(),
          correctAnswers: attempt.correctAnswers,
          totalQuestions: attempt.totalQuestions,
          levelResults,
          createdAt: attempt.createdAt.toISOString(),
        },
      };
    },
  );
};
