import "dotenv/config";
import { z } from "zod";

const nodeEnvironment = process.env.NODE_ENV ?? "development";
const configuredOrigins = (process.env.FRONTEND_ORIGIN ?? "")
  .split(",")
  .map((origin) => origin.trim())
  .filter(Boolean);
const frontendOrigins = configuredOrigins.length > 0
  ? configuredOrigins
  : nodeEnvironment === "production"
    ? ["https://madaraflovv-english-learning-platform-1779.twc1.net"]
    : ["http://localhost:5173", "http://127.0.0.1:5173"];

const envSchema = z.object({
  NODE_ENV: z.enum(["development", "test", "production"]).default("development"),
  HOST: z.string().default("0.0.0.0"),
  PORT: z.coerce.number().int().min(1).max(65535).default(3000),
  FRONTEND_ORIGIN: z.array(z.string().url()).min(1, "Set FRONTEND_ORIGIN to at least one trusted frontend origin."),
  DATABASE_URL: z.string().url(),
});

export const env = envSchema.parse({
  ...process.env,
  FRONTEND_ORIGIN: frontendOrigins,
});
