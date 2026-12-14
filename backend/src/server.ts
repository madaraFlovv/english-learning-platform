import "dotenv/config";
import cors from "@fastify/cors";
import cookie from "@fastify/cookie";
import rateLimit from "@fastify/rate-limit";
import Fastify from "fastify";
import { env } from "./config/env.js";
import { prisma } from "./lib/prisma.js";
import { registerAuthRoutes } from "./routes/auth.js";
import { registerHealthRoutes } from "./routes/health.js";
import { registerProgressRoutes } from "./routes/progress.js";
import { registerPlacementRoutes } from "./routes/placement.js";
import { registerCurriculumRoutes } from "./routes/curriculum.js";
import { registerTopicAssessmentRoutes } from "./routes/topicAssessments.js";

const buildServer = async () => {
  const app = Fastify({
    logger: true,
  });

  await app.register(cors, {
    origin: env.FRONTEND_ORIGIN,
    credentials: true,
    methods: ["GET", "HEAD", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
  });

  await app.register(cookie);
  await app.register(rateLimit, {
    global: false,
  });

  app.addHook("onClose", async () => {
    await prisma.$disconnect();
  });

  await registerHealthRoutes(app);
  await registerAuthRoutes(app);
  await registerProgressRoutes(app);
  await registerPlacementRoutes(app);
  await registerCurriculumRoutes(app);
  await registerTopicAssessmentRoutes(app);

  app.setErrorHandler((error, request, reply) => {
    request.log.error(error);

    const statusCode =
      typeof error === "object" &&
      error !== null &&
      "statusCode" in error &&
      typeof error.statusCode === "number"
        ? error.statusCode
        : 500;

    if (statusCode === 429) {
      return reply.status(429).send({
        error: {
          code: "RATE_LIMIT_EXCEEDED",
          message: "Too many attempts. Please try again later.",
        },
      });
    }

    reply.status(statusCode).send({
      error: {
        code: "INTERNAL_SERVER_ERROR",
        message: "An unexpected error occurred.",
      },
    });
  });

  return app;
};

const startServer = async () => {
  try {
    const app = await buildServer();

    await app.listen({
      port: env.PORT,
      host: env.HOST,
    });
  } catch (error) {
    console.error("Failed to start Englishly API:", error);
    process.exit(1);
  }
};

await startServer();
