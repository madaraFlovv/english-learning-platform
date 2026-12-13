import type { FastifyInstance } from "fastify";
import { z } from "zod";
import { prisma } from "../lib/prisma.js";
import { requireUserId } from "../utils/requireUser.js";
import { requireTrustedOrigin } from "../utils/requireTrustedOrigin.js";

const lessonParamsSchema = z.object({
  lessonId: z.string().trim().min(1).max(120).regex(/^[a-z0-9-]+$/),
});
const currentLevelSchema = z.object({ levelId: z.enum(["a1", "a2", "b1", "b2", "c1"]) });
const levelOrder = ["a1", "a2", "b1", "b2", "c1"];
const knownLessonIds = new Set([
  "introductions", "personal-information", "numbers-and-dates", "present-simple",
  "present-simple-affirmative", "present-simple-third-person", "present-simple-adverbs", "present-simple-practice",
  "present-simple-negatives", "present-simple-questions", "question-words", "daily-routines",
  "family-and-friends", "food-and-drinks", "past-simple-introduction", "past-simple-regular",
  "past-simple-irregular", "future-will", "future-going-to", "future-comparison",
  "countable-uncountable", "some-any", "much-many", "comparative-adjectives",
  "superlative-adjectives", "as-as", "present-perfect-introduction", "present-perfect-ever-never",
  "present-perfect-for-since", "past-continuous-introduction", "past-continuous-interruptions",
  "past-continuous-storytelling", "modal-ability", "modal-obligation", "modal-advice",
  "zero-conditional", "first-conditional", "conditional-practice", "past-perfect",
  "present-perfect-continuous", "perfect-tenses-comparison", "second-conditional",
  "third-conditional", "mixed-conditionals", "reported-statements", "reported-questions",
  "reported-commands", "passive-voice", "defining-relative-clauses", "non-defining-relative-clauses",
  "inversion", "cleft-sentences", "ellipsis-substitution", "modal-deduction-present",
  "modal-deduction-past", "modal-perfect-forms", "advanced-collocations", "idioms-and-expressions",
  "register-and-style", "academic-writing", "argumentation", "advanced-discussion",
]);
const lessonResultSchema = z.object({
  score: z.number().int().min(0).max(100),
});

const serializeProgress = (progress: {
  currentLevelId: string;
  highestVerifiedLevelId: string | null;
  streakDays: number;
  coins: number;
  lastActivityDate: Date | null;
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
  lastActivityDate: progress.lastActivityDate?.toISOString().slice(0, 10) ?? null,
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
    });
    const lessonProgress = await prisma.lessonProgress.findMany({
      where: { userId },
      orderBy: { updatedAt: "desc" },
      select: {
        lessonId: true,
        status: true,
        bestScore: true,
        completedAt: true,
      },
    });

    return { progress: serializeProgress({ ...progress, lessonProgress }) };
  });

  app.put("/api/v1/users/me/progress/current-level", { preHandler: requireTrustedOrigin }, async (request, reply) => {
    const userId = await requireUserId(request, reply);
    if (!userId) return;
    const parsed = currentLevelSchema.safeParse(request.body);
    if (!parsed.success) return reply.code(400).send({ error: { code: "VALIDATION_ERROR", message: "Choose a valid CEFR level." } });
    const current = await prisma.userProgress.findUnique({ where: { userId }, select: { highestVerifiedLevelId: true } });
    const requestedOrder = levelOrder.indexOf(parsed.data.levelId);
    const verifiedOrder = levelOrder.indexOf(current?.highestVerifiedLevelId ?? "a1");
    if (requestedOrder > verifiedOrder) return reply.code(403).send({ error: { code: "LEVEL_LOCKED", message: "This level has not been verified yet." } });
    const progress = await prisma.userProgress.upsert({ where: { userId }, create: { userId, currentLevelId: parsed.data.levelId }, update: { currentLevelId: parsed.data.levelId }, select: { currentLevelId: true } });
    return { currentLevelId: progress.currentLevelId };
  });

  app.put("/api/v1/users/me/progress/lessons/:lessonId", { preHandler: requireTrustedOrigin }, async (request, reply) => {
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
    if (!knownLessonIds.has(lessonId)) {
      return reply.code(404).send({
        error: { code: "LESSON_NOT_FOUND", message: "This lesson does not exist in the curriculum." },
      });
    }
    const existing = await prisma.lessonProgress.findUnique({
      where: { userId_lessonId: { userId, lessonId } },
      select: { bestScore: true },
    });
    const today = new Date();
    const activityDate = new Date(Date.UTC(today.getUTCFullYear(), today.getUTCMonth(), today.getUTCDate()));
    const userProgress = await prisma.userProgress.upsert({
      where: { userId }, create: { userId, streakDays: 1, lastActivityDate: activityDate }, update: {},
      select: { streakDays: true, lastActivityDate: true },
    });
    const previousDate = userProgress.lastActivityDate;
    const previousDay = previousDate ? new Date(previousDate).getTime() : 0;
    const dayDifference = previousDay ? Math.round((activityDate.getTime() - previousDay) / 86400000) : 0;
    if (!previousDate || dayDifference > 1) {
      await prisma.userProgress.update({ where: { userId }, data: { streakDays: 1, lastActivityDate: activityDate } });
    } else if (dayDifference === 1) {
      await prisma.userProgress.update({ where: { userId }, data: { streakDays: { increment: 1 }, lastActivityDate: activityDate } });
    }
    const best = await prisma.lessonProgress.upsert({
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
        bestScore: Math.max(existing?.bestScore ?? 0, score),
        completedAt: new Date(),
      },
      select: { lessonId: true, status: true, bestScore: true, completedAt: true },
    });

    const updatedProgress = await prisma.userProgress.findUniqueOrThrow({
      where: { userId },
      select: { streakDays: true, lastActivityDate: true },
    });

    return {
      streakDays: updatedProgress.streakDays,
      lastActivityDate: updatedProgress.lastActivityDate?.toISOString().slice(0, 10) ?? null,
      lessonProgress: {
        lessonId: best.lessonId,
        status: best.status.toLowerCase().replace("_", "-"),
        bestScore: best.bestScore,
        completedAt: best.completedAt?.toISOString(),
      },
    };
  });
};
