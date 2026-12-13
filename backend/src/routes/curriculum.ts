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

    return reply.send({
      levels: levels.map((level) => ({
        ...level,
        topics: level.topics.map((topic) => ({
          ...topic,
          lessons: topic.lessons.map((lesson) => ({
            ...lesson,
            content: lesson.content,
            exercises: lesson.exercises.map((exercise) => ({
              ...((exercise.data && typeof exercise.data === "object") ? exercise.data as unknown as Record<string, unknown> : {}),
              id: exercise.id,
              lessonId: exercise.lessonId,
              order: exercise.order,
              type: exercise.type,
            })),
          })),
        })),
      })),
    });
  });
};
