# Englishly Backend

Fastify 5 + TypeScript API backed by PostgreSQL and Prisma 7.

## Requirements

- Node.js 22+
- npm
- PostgreSQL database (the project uses Neon in hosted environments)

## Local setup

```bash
npm ci
cp .env.example .env
```

Set the following values in `.env`:

- `DATABASE_URL`: pooled PostgreSQL connection string used by the running API.
- `DIRECT_URL`: direct PostgreSQL connection string used by Prisma CLI.
- `FRONTEND_ORIGIN`: normally `http://localhost:5173`.

Never commit `.env` or expose either database URL to the frontend.

Generate Prisma Client and apply migrations:

```bash
npm run db:generate
npm run db:migrate
```

Start the API:

```bash
npm run dev
```

The API listens on `http://localhost:3000` by default.

## Health checks

- `GET /api/v1/health` — API process liveness.
- `GET /api/v1/health/ready` — PostgreSQL readiness.

## Implemented API

### Authentication

- `POST /api/v1/auth/register`
- `POST /api/v1/auth/login`
- `GET /api/v1/auth/me`
- `POST /api/v1/auth/logout`

Sessions use opaque random tokens in HttpOnly cookies; only SHA-256 token hashes are stored in PostgreSQL. Passwords are hashed with scrypt. Auth mutations validate the configured frontend Origin and registration/login are rate limited.

### Learning progress

- `GET /api/v1/users/me/progress`
- `PUT /api/v1/users/me/progress/current-level`
- `PUT /api/v1/users/me/progress/lessons/:lessonId`

Progress is scoped to the authenticated session. The API validates lesson IDs against the curated curriculum allowlist, persists lesson completion and preserves the best score. Current-level changes cannot exceed the verified level.

### Placement test

- `POST /api/v1/placement-tests/attempts`

The server validates the complete answer set, calculates the result using its own answer key, stores each attempt and updates the user's highest verified CEFR level without lowering a previously verified level. Submissions are rate limited.

## Checks

```bash
npm test
npm run build
```

## Current boundaries

The A1–C1 curriculum, lesson content, lesson exercises and topic knowledge checks are still curated TypeScript data in the frontend. The backend persists user progress and placement attempts, but does not yet serve curriculum records from PostgreSQL. Lesson scores are currently calculated by the frontend and range-validated by the API; move exercise grading to the server before treating scores as tamper-resistant.
