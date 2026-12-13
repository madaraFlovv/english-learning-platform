import type { FastifyInstance } from "fastify";
import { prisma } from "../lib/prisma.js";

export const registerCurriculumRoutes = async (app: FastifyInstance) => {
  app.get("/api/v1/curriculum", async (_request, reply) => {
    const levels = await prisma.curriculumLevel.findMany({
      orderBy: { order: "asc" },
      include: {
        topics: {
          orderBy: { order: "asc" },
          include: {
            lessons: {
              orderBy: { order: "asc" },
              include: { exercises: { orderBy: { order: "asc" } } },
            },
          },
        },
      },
    });

    const safeLevels = levels.map((level) => ({
      ...level,
      topics: level.topics.map((topic) => {
        const assessment = topic.assessment as
          | { questions?: Record<string, unknown>[] }
          | null;
        const safeAssessment = assessment?.questions
          ? {
              ...assessment,
              questions: assessment.questions.map(
                ({ correctAnswer: _answer, explanation: _explanation, ...question }) => question,
              ),
            }
          : null;

        return {
          ...topic,
          assessment: safeAssessment,
          lessons: topic.lessons.map((lesson) => ({
            ...lesson,
            exercises: lesson.exercises.map((exercise) => ({
              ...(exercise.data && typeof exercise.data === "object"
                ? (exercise.data as Record<string, unknown>)
                : {}),
              id: exercise.id,
              lessonId: exercise.lessonId,
              order: exercise.order,
              type: exercise.type,
            })),
          })),
        };
      }),
    }));

    return reply.send({ levels: safeLevels });
  });
};
