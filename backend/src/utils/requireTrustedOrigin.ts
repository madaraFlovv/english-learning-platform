import type { FastifyReply, FastifyRequest } from "fastify";
import { env } from "../config/env.js";

export const requireTrustedOrigin = async (request: FastifyRequest, reply: FastifyReply) => {
  const origin = request.headers.origin;
  if (!origin || !env.FRONTEND_ORIGIN.includes(origin)) {
    return reply.code(403).send({
      error: { code: "INVALID_ORIGIN", message: "This request origin is not allowed." },
    });
  }
};
