import type { FastifyInstance } from "fastify";
import { z } from "zod";
import { prisma } from "../lib/prisma.js";
import { requireUserId } from "../utils/requireUser.js";
import { requireTrustedOrigin } from "../utils/requireTrustedOrigin.js";

import { evaluatePlacementAnswers, placementLevels } from "../utils/placementScoring.js";
const answersSchema = z.object({
  answers: z.record(z.string(), z.string().max(300)),
});

export const registerPlacementRoutes = async (app: FastifyInstance) => {
  app.post("/api/v1/placement-tests/attempts", { preHandler: requireTrustedOrigin, config: { rateLimit: { max: 5, timeWindow: "15 minutes" } } }, async (request, reply) => {
    const userId = await requireUserId(request, reply);
    if (!userId) return;

    const parsed = answersSchema.safeParse(request.body);
    if (!parsed.success) {
      return reply.code(400).send({
        error: { code: "VALIDATION_ERROR", message: "A valid set of placement answers is required." },
      });
    }

    const answers = parsed.data.answers;
    let evaluation;
    try {
      evaluation = evaluatePlacementAnswers(answers);
    } catch {
      return reply.code(400).send({
        error: { code: "INCOMPLETE_TEST", message: "Answer all placement questions before submitting." },
      });
    }
    const { level: estimatedLevel, correctAnswers, totalQuestions, levelResults } = evaluation;

