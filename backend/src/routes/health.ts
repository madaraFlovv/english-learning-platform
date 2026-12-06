import type { FastifyInstance } from "fastify";
import { prisma } from "../lib/prisma.js";

export const registerHealthRoutes = async (app: FastifyInstance) => {
  // Liveness: confirms that the API process is running.
  app.get("/api/v1/health", async () => ({
    status: "ok",
    service: "englishly-api",
    timestamp: new Date().toISOString(),
  }));

  // Readiness: confirms that the API can reach PostgreSQL.
  app.get("/api/v1/health/ready", async (_request, reply) => {
    try {
      await prisma.$queryRaw`SELECT 1`;

      return {
        status: "ok",
        database: "connected",
        timestamp: new Date().toISOString(),
      };
    } catch (error) {
      app.log.error({ err: error }, "Database readiness check failed");

      return reply.status(503).send({
        status: "error",
        database: "unavailable",
      });
    }
  });
};
