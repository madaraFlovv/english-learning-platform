import type { FastifyInstance } from "fastify";
import { z } from "zod";
import { prisma } from "../lib/prisma.js";
import { requireUserId } from "../utils/requireUser.js";
import { requireTrustedOrigin } from "../utils/requireTrustedOrigin.js";

const submissionSchema = z.object({
  answers: z.record(z.string(), z.string().max(500)).refine((answers) => Object.keys(answers).length <= 10),
});

export const registerTopicAssessmentRoutes = async (app: FastifyInstance) => {
  app.post("/api/v1/topics/:topicId/assessment-attempts", {
    preHandler: requireTrustedOrigin,
    config: { rateLimit: { max: 10, timeWindow: "15 minutes" } },
  }, async (request, reply) => {
    const userId = await requireUserId(request, reply);
    if (!userId) return;
    const params = z.object({ topicId: z.string().min(1).max(120) }).safeParse(request.params);
    const body = submissionSchema.safeParse(request.body);
    if (!params.success || !body.success) {
      return reply.code(400).send({ error: { code: "VALIDATION_ERROR", message: "Submit valid answers for this topic." } });
    }
    const topic = await prisma.curriculumTopic.findUnique({ where: { id: params.data.topicId }, select: { assessment: true } });
    const assessment = topic?.assessment as { questions?: { id: string; correctAnswer: string }[] } | null;
    const questions = assessment?.questions;
    if (!questions?.length) return reply.code(404).send({ error: { code: "ASSESSMENT_NOT_FOUND", message: "This topic has no assessment." } });
    if (
      questions.some((question) => typeof body.data.answers[question.id] !== "string") ||
      Object.keys(body.data.answers).some((answerId) => !questions.some((question) => question.id === answerId))
    ) {
      return reply.code(400).send({ error: { code: "INCOMPLETE_ASSESSMENT", message: "Answer every question before submitting." } });
    }
    const correctAnswers = questions.filter((question) => body.data.answers[question.id]?.trim().toLowerCase() === question.correctAnswer.trim().toLowerCase()).length;
    const score = Math.round((correctAnswers / questions.length) * 100);
    const passed = score >= 75;
    const attempt = await prisma.topicAssessmentAttempt.create({
      data: { userId, topicId: params.data.topicId, correctAnswers, totalQuestions: questions.length, score, passed },
      select: { id: true, correctAnswers: true, totalQuestions: true, score: true, passed: true, createdAt: true },
    });
    return { attempt: { ...attempt, createdAt: attempt.createdAt.toISOString() } };
  });
};
