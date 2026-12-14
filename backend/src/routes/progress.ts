import type { FastifyInstance } from "fastify";
import { z } from "zod";
import { prisma } from "../lib/prisma.js";
import { requireUserId } from "../utils/requireUser.js";
import { requireTrustedOrigin } from "../utils/requireTrustedOrigin.js";
import { checkLessonExerciseAnswer, evaluateLessonAnswers } from "../utils/lessonExerciseScoring.js";
const lessonParamsSchema = z.object({ lessonId: z.string().trim().min(1).max(120).regex(/^[a-z0-9-]+$/) });
const currentLevelSchema = z.object({ levelId: z.enum(["a1", "a2", "b1", "b2", "c1"]) });
const levelOrder = ["A1", "A2", "B1", "B2", "C1"] as const;
const answerSchema = z.object({ exerciseId: z.string().trim().min(1).max(120), answer: z.string().trim().min(1).max(500) });
const attemptSchema = z.object({ answers: z.record(z.string(), z.string().max(500)).refine((answers) => Object.keys(answers).length <= 20) });
const serializeProgress = (progress: {
  currentLevelId: string; highestVerifiedLevelId: string | null; streakDays: number; coins: number; lastActivityDate: Date | null;
  lessonProgress: { lessonId: string; status: "NOT_STARTED" | "IN_PROGRESS" | "COMPLETED"; bestScore: number; completedAt: Date | null }[];
}) => ({
  currentLevelId: progress.currentLevelId, highestVerifiedLevelId: progress.highestVerifiedLevelId,
  streakDays: progress.streakDays, coins: progress.coins,
  lastActivityDate: progress.lastActivityDate?.toISOString().slice(0, 10) ?? null,
  completedLessonsCount: progress.lessonProgress.filter((item) => item.status === "COMPLETED").length,
  lessonProgress: progress.lessonProgress.map((item) => ({ lessonId: item.lessonId, status: item.status.toLowerCase().replace("_", "-"), bestScore: item.bestScore, completedAt: item.completedAt?.toISOString() })),
});
const findAccessibleLesson = async (userId: string, lessonId: string) => {
  const lesson = await prisma.curriculumLesson.findUnique({
    where: { id: lessonId },
    select: { id: true, topic: { select: { level: { select: { code: true } } } }, exercises: { orderBy: { order: "asc" }, select: { id: true, type: true, data: true } } },
  });
  if (!lesson) return { error: "not_found" as const };
  const progress = await prisma.userProgress.findUnique({ where: { userId }, select: { highestVerifiedLevelId: true } });
  const verifiedOrder = Math.max(0, levelOrder.indexOf((progress?.highestVerifiedLevelId ?? "a1").toUpperCase() as typeof levelOrder[number]));
  const lessonOrder = levelOrder.indexOf(lesson.topic.level.code);
  if (lessonOrder < 0 || lessonOrder > verifiedOrder) return { error: "locked" as const };
  return { lesson };
};
const isSerializationConflict = (error: unknown) => typeof error === "object" && error !== null && "code" in error && error.code === "P2034";
export const registerProgressRoutes = async (app: FastifyInstance) => {
  app.get("/api/v1/users/me/progress", async (request, reply) => {
    const userId = await requireUserId(request, reply);
    if (!userId) return;
    const progress = await prisma.userProgress.upsert({ where: { userId }, create: { userId }, update: {} });
    const lessonProgress = await prisma.lessonProgress.findMany({ where: { userId }, orderBy: { updatedAt: "desc" }, select: { lessonId: true, status: true, bestScore: true, completedAt: true } });
    return { progress: serializeProgress({ ...progress, lessonProgress }) };
  });
  app.put("/api/v1/users/me/progress/current-level", { preHandler: requireTrustedOrigin }, async (request, reply) => {
    const userId = await requireUserId(request, reply);
    if (!userId) return;
    const parsed = currentLevelSchema.safeParse(request.body);
    if (!parsed.success) return reply.code(400).send({ error: { code: "VALIDATION_ERROR", message: "Choose a valid CEFR level." } });
    const current = await prisma.userProgress.findUnique({ where: { userId }, select: { highestVerifiedLevelId: true } });
    const requestedOrder = levelOrder.indexOf(parsed.data.levelId.toUpperCase() as typeof levelOrder[number]);
    const verifiedOrder = Math.max(0, levelOrder.indexOf((current?.highestVerifiedLevelId ?? "a1").toUpperCase() as typeof levelOrder[number]));
    if (requestedOrder < 0 || requestedOrder > verifiedOrder) return reply.code(403).send({ error: { code: "LEVEL_LOCKED", message: "This level has not been verified yet." } });
    const progress = await prisma.userProgress.upsert({ where: { userId }, create: { userId, currentLevelId: parsed.data.levelId }, update: { currentLevelId: parsed.data.levelId }, select: { currentLevelId: true } });
    return { currentLevelId: progress.currentLevelId };
  });
  app.post("/api/v1/lessons/:lessonId/exercise-checks", { preHandler: requireTrustedOrigin, config: { rateLimit: { max: 60, timeWindow: "15 minutes" } } }, async (request, reply) => {
    const userId = await requireUserId(request, reply);
    if (!userId) return;
    const params = lessonParamsSchema.safeParse(request.params);
    const body = answerSchema.safeParse(request.body);
    if (!params.success || !body.success) return reply.code(400).send({ error: { code: "VALIDATION_ERROR", message: "Submit a valid answer for this exercise." } });
    const result = await findAccessibleLesson(userId, params.data.lessonId);
    if ("error" in result) {
      if (result.error === "not_found") return reply.code(404).send({ error: { code: "LESSON_NOT_FOUND", message: "This lesson does not exist." } });
      return reply.code(403).send({ error: { code: "LEVEL_LOCKED", message: "This lesson is not unlocked yet." } });
    }
    const exercise = result.lesson.exercises.find((item) => item.id === body.data.exerciseId);
    if (!exercise) return reply.code(404).send({ error: { code: "EXERCISE_NOT_FOUND", message: "This exercise does not belong to this lesson." } });
    try { return { result: checkLessonExerciseAnswer(exercise, body.data.answer) }; }
    catch { return reply.code(500).send({ error: { code: "INVALID_EXERCISE", message: "This exercise is not configured correctly." } }); }
  });
  app.post("/api/v1/users/me/progress/lessons/:lessonId/attempts", { preHandler: requireTrustedOrigin, config: { rateLimit: { max: 20, timeWindow: "15 minutes" } } }, async (request, reply) => {
    const userId = await requireUserId(request, reply);
    if (!userId) return;
    const params = lessonParamsSchema.safeParse(request.params);
    const body = attemptSchema.safeParse(request.body);
    if (!params.success || !body.success) return reply.code(400).send({ error: { code: "VALIDATION_ERROR", message: "Submit every exercise answer for this lesson." } });
    const result = await findAccessibleLesson(userId, params.data.lessonId);
    if ("error" in result) {
      if (result.error === "not_found") return reply.code(404).send({ error: { code: "LESSON_NOT_FOUND", message: "This lesson does not exist." } });
      return reply.code(403).send({ error: { code: "LEVEL_LOCKED", message: "This lesson is not unlocked yet." } });
    }
    let evaluation;
    try { evaluation = evaluateLessonAnswers(result.lesson.exercises, body.data.answers); }
    catch { return reply.code(400).send({ error: { code: "INCOMPLETE_ATTEMPT", message: "Answer every exercise in this lesson before submitting." } }); }
    const now = new Date();
    const activityDate = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate()));
    const saveAttempt = async () => {
      for (let retry = 0; retry < 3; retry += 1) {
        try {
          return await prisma.$transaction(async (tx) => {
            const currentProgress = await tx.userProgress.upsert({ where: { userId }, create: { userId }, update: {}, select: { streakDays: true, lastActivityDate: true } });
            const previousDate = currentProgress.lastActivityDate;
            const dayDifference = previousDate ? Math.round((activityDate.getTime() - previousDate.getTime()) / 86400000) : null;
            let streakDays = currentProgress.streakDays;
            if (dayDifference === null || dayDifference > 1) streakDays = 1;
            else if (dayDifference === 1) streakDays += 1;
            const updatedProgress = await tx.userProgress.update({ where: { userId }, data: { streakDays, lastActivityDate: activityDate }, select: { streakDays: true, lastActivityDate: true } });
            const existing = await tx.lessonProgress.findUnique({ where: { userId_lessonId: { userId, lessonId: params.data.lessonId } }, select: { bestScore: true } });
            const savedLesson = await tx.lessonProgress.upsert({
              where: { userId_lessonId: { userId, lessonId: params.data.lessonId } },
              create: { userId, lessonId: params.data.lessonId, status: "COMPLETED", bestScore: evaluation.score, completedAt: now },
              update: { status: "COMPLETED", bestScore: Math.max(existing?.bestScore ?? 0, evaluation.score), completedAt: now },
              select: { lessonId: true, status: true, bestScore: true, completedAt: true },
            });
            return { updatedProgress, savedLesson };
          }, { isolationLevel: "Serializable" });
        } catch (error) { if (!isSerializationConflict(error) || retry === 2) throw error; }
      }
      throw new Error("Could not save lesson progress after serialization retries.");
    };
    const { updatedProgress, savedLesson } = await saveAttempt();
    return {
      ...evaluation, streakDays: updatedProgress.streakDays,
      lastActivityDate: updatedProgress.lastActivityDate?.toISOString().slice(0, 10) ?? null,
      lessonProgress: { lessonId: savedLesson.lessonId, status: savedLesson.status.toLowerCase().replace("_", "-"), bestScore: savedLesson.bestScore, completedAt: savedLesson.completedAt?.toISOString() },
    };
  });
};
