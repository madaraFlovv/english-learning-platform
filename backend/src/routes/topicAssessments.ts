import type { FastifyInstance } from "fastify";
import { z } from "zod";
import { prisma } from "../lib/prisma.js";
import { requireUserId } from "../utils/requireUser.js";
import { requireTrustedOrigin } from "../utils/requireTrustedOrigin.js";
import { canAccessLessonLevel } from "../utils/progressRules.js";

type TopicAssessmentDependencies = {
  prisma: typeof prisma;
  requireUserId: typeof requireUserId;
};

const submissionSchema = z.object({
  answers: z.record(z.string().trim().min(1).max(120), z.string().trim().min(1).max(500))
    .refine((answers) => Object.keys(answers).length <= 10),
});
const querySchema = z.object({ source: z.enum(["reference"]).optional() });
type AssessmentQuestion = { id: string; correctAnswer: string };
type TopicAssessmentData = { questions?: AssessmentQuestion[] };

export const registerTopicAssessmentRoutes = async (
  app: FastifyInstance,
  dependencies: TopicAssessmentDependencies = { prisma, requireUserId },
) => {
  app.post("/api/v1/topics/:topicId/assessment-attempts", {
    preHandler: requireTrustedOrigin,
    config: { rateLimit: { max: 10, timeWindow: "15 minutes" } },
  }, async (request, reply) => {
    const userId = await dependencies.requireUserId(request, reply);
    if (!userId) return;

    const params = z.object({ topicId: z.string().trim().min(1).max(120) }).safeParse(request.params);
    const query = querySchema.safeParse(request.query);
    const body = submissionSchema.safeParse(request.body);
    if (!params.success || !query.success || !body.success) {
      return reply.code(400).send({ error: { code: "VALIDATION_ERROR", message: "Submit valid answers for this topic." } });
    }

    const topic = await dependencies.prisma.curriculumTopic.findUnique({
      where: { id: params.data.topicId },
      select: { assessment: true, level: { select: { code: true } } },
    });
    if (!topic) return reply.code(404).send({ error: { code: "TOPIC_NOT_FOUND", message: "This topic does not exist." } });

    if (query.data.source !== "reference") {
      const progress = await dependencies.prisma.userProgress.findUnique({
        where: { userId },
        select: { highestVerifiedLevelId: true },
      });
      if (!canAccessLessonLevel(topic.level.code, progress?.highestVerifiedLevelId ?? null)) {
        return reply.code(403).send({ error: { code: "LEVEL_LOCKED", message: "This topic assessment is not unlocked yet." } });
      }
    }

    const assessment = topic.assessment as TopicAssessmentData | null;
    const questions = assessment?.questions;
    if (!questions?.length) {
      return reply.code(404).send({ error: { code: "ASSESSMENT_NOT_FOUND", message: "This topic has no assessment." } });
    }
    if (questions.length > 10 || questions.some((question) =>
      typeof question.id !== "string" || !question.id || typeof question.correctAnswer !== "string"
    )) {
      request.log.error({ topicId: params.data.topicId }, "Invalid topic assessment configuration");
      return reply.code(500).send({ error: { code: "INVALID_ASSESSMENT", message: "This topic assessment is not configured correctly." } });
    }

    if (
      questions.some((question) => typeof body.data.answers[question.id] !== "string") ||
      Object.keys(body.data.answers).some((answerId) => !questions.some((question) => question.id === answerId))
    ) {
      return reply.code(400).send({ error: { code: "INCOMPLETE_ASSESSMENT", message: "Answer every question before submitting." } });
    }

    const correctAnswers = questions.filter((question) =>
      body.data.answers[question.id]?.trim().toLocaleLowerCase("en-US") === question.correctAnswer.trim().toLocaleLowerCase("en-US")
    ).length;
    const score = Math.round((correctAnswers / questions.length) * 100);
    const passed = score >= 75;
    const attempt = await dependencies.prisma.topicAssessmentAttempt.create({
      data: { userId, topicId: params.data.topicId, correctAnswers, totalQuestions: questions.length, score, passed },
      select: { id: true, correctAnswers: true, totalQuestions: true, score: true, passed: true, createdAt: true },
    });
    return { attempt: { ...attempt, createdAt: attempt.createdAt.toISOString() } };
  });
};
