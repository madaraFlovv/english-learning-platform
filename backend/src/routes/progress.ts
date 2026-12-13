import type { FastifyInstance } from "fastify";
import { z } from "zod";
import { prisma } from "../lib/prisma.js";
import { requireUserId } from "../utils/requireUser.js";

const lessonParamsSchema = z.object({
  lessonId: z.string().trim().min(1).max(120).regex(/^[a-z0-9-]+$/),
});
const lessonResultSchema = z.object({
  score: z.number().int().min(0).max(100),
});

const serializeProgress = (progress: {
  currentLevelId: string;
  highestVerifiedLevelId: string | null;
  streakDays: number;
  coins: number;
  lessonProgress: {
    lessonId: string;
    status: "NOT_STARTED" | "IN_PROGRESS" | "COMPLETED";
    bestScore: number;
    completedAt: Date | null;
  }[];
}) => ({
  currentLevelId: progress.currentLevelId,
  highestVerifiedLevelId: progress.highestVerifiedLevelId,
  streakDays: progress.streakDays,
  coins: progress.coins,
  completedLessonsCount: progress.lessonProgress.filter((item) => item.status === "COMPLETED").length,
  lessonProgress: progress.lessonProgress.map((item) => ({
    lessonId: item.lessonId,
    status: item.status.toLowerCase().replace("_", "-"),
    bestScore: item.bestScore,
    completedAt: item.completedAt?.toISOString(),
  })),
});

export const registerProgressRoutes = async (app: FastifyInstance) => {
  app.get("/api/v1/users/me/progress", async (request, reply) => {
    const userId = await requireUserId(request, reply);
    if (!userId) return;

    const progress = await prisma.userProgress.upsert({
      where: { userId },
      create: { userId },
      update: {},
      include: { lessonProgress: { orderBy: { updatedAt: "desc" } } },
    });

    return { progress: serializeProgress(progress) };
  });

  app.put("/api/v1/users/me/progress/lessons/:lessonId", async (request, reply) => {
    const userId = await requireUserId(request, reply);
    if (!userId) return;

    const params = lessonParamsSchema.safeParse(request.params);
    const body = lessonResultSchema.safeParse(request.body);
    if (!params.success || !body.success) {
      return reply.code(400).send({
        error: { code: "VALIDATION_ERROR", message: "A valid lesson ID and score from 0 to 100 are required." },
      });
    }

    const { lessonId } = params.data;
    const { score } = body.data;
    const lessonProgress = await prisma.lessonProgress.upsert({
      where: { userId_lessonId: { userId, lessonId } },
      create: {
        userId,
        lessonId,
        status: "COMPLETED",
        bestScore: score,
        completedAt: new Date(),
      },
      update: {
        status: "COMPLETED",
        bestScore: { set: score },
        completedAt: new Date(),
      },
      select: { lessonId: true, status: true, bestScore: true, completedAt: true },
    });

    // Keep the best result when a lesson is repeated.
    const best = await prisma.lessonProgress.update({
      where: { userId_lessonId: { userId, lessonId } },
      data: { bestScore: Math.max(lessonProgress.bestScore, score) },
      select: { lessonId: true, status: true, bestScore: true, completedAt: true },
    });

    return {
      lessonProgress: {
        lessonId: best.lessonId,
        status: best.status.toLowerCase().replace("_", "-"),
        bestScore: best.bestScore,
        completedAt: best.completedAt?.toISOString(),
      },
    };
  });
};
