import "dotenv/config";
import { z } from "zod";

const envSchema = z.object({
  NODE_ENV: z.enum(["development", "test", "production"]).default("development"),
  HOST: z.string().default("0.0.0.0"),
  PORT: z.coerce.number().int().min(1).max(65535).default(3000),
  // Comma-separated allowlist: local Vite plus the deployed Timeweb frontend.
  FRONTEND_ORIGIN: z.string().default(
    "http://localhost:5173,http://127.0.0.1:5173,https://madaraflovv-english-learning-platform-1779.twc1.net",
  ).transform((value) =>
    value.split(",").map((origin) => z.string().url().parse(origin.trim())),
  ),
  DATABASE_URL: z.string().url(),
});

export const env = envSchema.parse(process.env);
