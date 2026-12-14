import type { FastifyInstance, FastifyReply, FastifyRequest } from "fastify";
import { z } from "zod";
import { env } from "../config/env.js";
import { prisma } from "../lib/prisma.js";
import { hashPassword, verifyPassword } from "../utils/password.js";
import {
  createSessionToken,
  hashSessionToken,
  SESSION_COOKIE_NAME,
  SESSION_DURATION_SECONDS,
} from "../utils/session.js";

const registerSchema = z.object({
  name: z.string().trim().min(2).max(40),
  email: z.string().trim().email().max(254),
  password: z.string().min(8).max(128),
});

const loginSchema = z.object({
  email: z.string().trim().email().max(254),
  password: z.string().min(1).max(128),
});

const cookieOptions = {
  path: "/",
  httpOnly: true,
  secure: env.NODE_ENV === "production",
  sameSite: "lax" as const,
  maxAge: SESSION_DURATION_SECONDS,
};

const verifyOrigin = async (request: FastifyRequest, reply: FastifyReply) => {
  if (!env.FRONTEND_ORIGIN.includes(request.headers.origin ?? "")) {
    return reply.code(403).send({
      error: {
        code: "INVALID_ORIGIN",
        message: "This request origin is not allowed.",
      },
    });
  }
};

const createUserSession = async (userId: string, reply: FastifyReply) => {
  const token = createSessionToken();
  const tokenHash = hashSessionToken(token);
  const expiresAt = new Date(Date.now() + SESSION_DURATION_SECONDS * 1000);

  await prisma.session.create({
    data: {
      tokenHash,
      userId,
      expiresAt,
    },
  });

  reply.setCookie(SESSION_COOKIE_NAME, token, cookieOptions);
};

const sendSafeUser = (user: { id: string; name: string; email: string }) => ({
  id: user.id,
  name: user.name,
  email: user.email,
});

export const registerAuthRoutes = async (app: FastifyInstance) => {
  app.post(
    "/api/v1/auth/register",
    {
      config: {
        rateLimit: {
          max: 5,
          timeWindow: "15 minutes",
        },
      },
      preHandler: verifyOrigin,
    },
    async (request, reply) => {
      const parsed = registerSchema.safeParse(request.body);

      if (!parsed.success) {
        return reply.code(400).send({
          error: {
            code: "VALIDATION_ERROR",
            message: "Please check the name, email and password.",
          },
        });
      }

      const name = parsed.data.name;
      const email = parsed.data.email.toLowerCase();
      const passwordHash = await hashPassword(parsed.data.password);

      try {
        const user = await prisma.user.create({
          data: {
            name,
            email,
            passwordHash,
            progress: {
              create: {},
            },
          },
          select: {
            id: true,
            name: true,
            email: true,
          },
        });

        await createUserSession(user.id, reply);

        return reply.code(201).send({
          user: sendSafeUser(user),
        });
      } catch (error) {
        if (
          typeof error === "object" &&
          error !== null &&
          "code" in error &&
          error.code === "P2002"
        ) {
          return reply.code(409).send({
            error: {
              code: "EMAIL_ALREADY_EXISTS",
              message: "An account with this email already exists.",
            },
          });
        }

        throw error;
      }
    },
  );

  app.post(
    "/api/v1/auth/login",
    {
      config: {
        rateLimit: {
          max: 5,
          timeWindow: "15 minutes",
        },
      },
      preHandler: verifyOrigin,
    },
    async (request, reply) => {
      const parsed = loginSchema.safeParse(request.body);

      if (!parsed.success) {
        return reply.code(400).send({
          error: {
            code: "VALIDATION_ERROR",
            message: "Please enter a valid email and password.",
          },
        });
      }

      const email = parsed.data.email.toLowerCase();
      const user = await prisma.user.findUnique({
        where: { email },
        select: {
          id: true,
          name: true,
          email: true,
          passwordHash: true,
        },
      });

      if (!user || !(await verifyPassword(parsed.data.password, user.passwordHash))) {
        return reply.code(401).send({
          error: {
            code: "INVALID_CREDENTIALS",
            message: "Email or password is incorrect.",
          },
        });
      }

      await createUserSession(user.id, reply);

      return {
        user: sendSafeUser(user),
      };
    },
  );

  app.get("/api/v1/auth/me", async (request, reply) => {
    const token = request.cookies[SESSION_COOKIE_NAME];

    if (!token) {
      return reply.code(401).send({
        error: {
          code: "UNAUTHENTICATED",
          message: "Authentication is required.",
        },
      });
    }

    const tokenHash = hashSessionToken(token);
    const session = await prisma.session.findUnique({
      where: { tokenHash },
      include: {
        user: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },
      },
    });

    if (!session || session.expiresAt <= new Date()) {
      if (session) {
        await prisma.session.delete({
          where: { id: session.id },
        });
      }

      reply.clearCookie(SESSION_COOKIE_NAME, { path: "/" });

      return reply.code(401).send({
        error: {
          code: "UNAUTHENTICATED",
          message: "Your session has expired.",
        },
      });
    }

    return {
      user: sendSafeUser(session.user),
    };
  });

  app.post(
    "/api/v1/auth/logout",
    {
      preHandler: verifyOrigin,
    },
    async (request, reply) => {
      const token = request.cookies[SESSION_COOKIE_NAME];

      if (token) {
        await prisma.session.deleteMany({
          where: {
            tokenHash: hashSessionToken(token),
          },
        });
      }

      reply.clearCookie(SESSION_COOKIE_NAME, { path: "/" });

      return { status: "ok" };
    },
  );
};
