import "dotenv/config";
import cors from "@fastify/cors";
import Fastify from "fastify";
import { env } from "./config/env.js";
import { prisma } from "./lib/prisma.js";
import { registerHealthRoutes } from "./routes/health.js";

const buildServer = async () => {
  const app = Fastify({
    logger: true,
  });

  await app.register(cors, {
    origin: env.FRONTEND_ORIGIN,
    credentials: true,
  });

  app.addHook("onClose", async () => {
    await prisma.$disconnect();
  });

  await registerHealthRoutes(app);

  app.setErrorHandler((error, request, reply) => {
    request.log.error(error);

    reply.status(error.statusCode ?? 500).send({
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
