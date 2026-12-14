import type { FastifyReply, FastifyRequest } from "fastify";
import { env } from "../config/env.js";

export const requireTrustedOrigin = async (request: FastifyRequest, reply: FastifyReply) => {
  if (!env.FRONTEND_ORIGIN.includes(request.headers.origin ?? "")) {
    return reply.code(403).send({
      error: { code: "INVALID_ORIGIN", message: "This request origin is not allowed." },
    });
  }
};
