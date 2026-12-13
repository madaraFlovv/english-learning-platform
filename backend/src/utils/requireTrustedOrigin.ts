import type { FastifyReply, FastifyRequest } from "fastify";
import { env } from "../config/env.js";

export const requireTrustedOrigin = async (request: FastifyRequest, reply: FastifyReply) => {
  if (request.headers.origin !== env.FRONTEND_ORIGIN) {
    return reply.code(403).send({
      error: { code: "INVALID_ORIGIN", message: "This request origin is not allowed." },
    });
  }
};
