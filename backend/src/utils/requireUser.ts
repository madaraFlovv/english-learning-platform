import type { FastifyReply, FastifyRequest } from "fastify";
import { prisma } from "../lib/prisma.js";
import {
  hashSessionToken,
  SESSION_COOKIE_NAME,
} from "./session.js";

export const requireUserId = async (
  request: FastifyRequest,
  reply: FastifyReply,
): Promise<string | null> => {
  const token = request.cookies[SESSION_COOKIE_NAME];
  if (!token) {
    await reply.code(401).send({
      error: { code: "UNAUTHENTICATED", message: "Authentication is required." },
    });
    return null;
  }

  const session = await prisma.session.findUnique({
    where: { tokenHash: hashSessionToken(token) },
    select: { id: true, userId: true, expiresAt: true },
  });

  if (!session || session.expiresAt <= new Date()) {
    if (session) {
      await prisma.session.delete({ where: { id: session.id } });
    }
    reply.clearCookie(SESSION_COOKIE_NAME, { path: "/" });
    await reply.code(401).send({
      error: { code: "UNAUTHENTICATED", message: "Your session has expired." },
    });
    return null;
  }

  return session.userId;
};
