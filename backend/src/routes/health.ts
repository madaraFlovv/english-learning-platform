import type { FastifyInstance } from "fastify";

export const registerHealthRoutes = async (app: FastifyInstance) => {
  app.get("/api/v1/health", async () => ({
    status: "ok",
    service: "englishly-api",
    timestamp: new Date().toISOString(),
  }));
};
