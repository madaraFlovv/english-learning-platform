import { createHash, randomBytes } from "node:crypto";

export const createSessionToken = () => randomBytes(32).toString("hex");

export const hashSessionToken = (token: string) =>
  createHash("sha256").update(token).digest("hex");

export const SESSION_COOKIE_NAME = "englishly_session";
export const SESSION_DURATION_SECONDS = 60 * 60 * 24 * 7;
