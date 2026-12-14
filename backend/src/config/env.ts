import "dotenv/config";
import { z } from "zod";

const envSchema = z.object({
  NODE_ENV: z.enum(["development", "test", "production"]).default("development"),
  HOST: z.string().default("0.0.0.0"),
  PORT: z.coerce.number().int().min(1).max(65535).default(3000),
  // Preserve custom origins from the deployment environment while always
  // allowing local development and the supplied production frontend.
  FRONTEND_ORIGIN: z.string().default("http://localhost:5173").transform((value) =>
    [...new Set([
      ...value.split(",").map((origin) => origin.trim()).filter(Boolean),
      "http://localhost:5173",
      "http://127.0.0.1:5173",
      "https://madaraflovv-english-learning-platform-1779.twc1.net",
    ])].map((origin) => z.string().url().parse(origin)),
  ),
  DATABASE_URL: z.string().url(),
});

export const env = envSchema.parse(process.env);
