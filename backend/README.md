# Englishly Backend

Node.js + TypeScript + Fastify API for Englishly.

## Requirements

- Node.js 22 or newer
- npm

## Local setup

Install dependencies:

```bash
npm install
```

Copy `.env.example` to `.env` and configure the values. Use the pooled Neon URL for `DATABASE_URL` and the direct Neon URL for `DIRECT_URL`. Keep both values private and never expose them to the frontend.

Start the development server:

```bash
npm run dev
```

## Health checks

- `GET http://localhost:3000/api/v1/health` — API process liveness.
- `GET http://localhost:3000/api/v1/health/ready` — PostgreSQL readiness.

## Authentication endpoints

- `POST /api/v1/auth/register` — create an account and start a session.
- `POST /api/v1/auth/login` — authenticate and start a session.
- `GET /api/v1/auth/me` — return the current session's safe user profile.
- `POST /api/v1/auth/logout` — revoke the current session.

Authentication uses scrypt password hashes and opaque server-side sessions. Only a SHA-256 hash of each session token is stored in PostgreSQL. The browser receives the token in an HttpOnly cookie. Authentication endpoints validate the request Origin, and registration/login attempts are rate limited.

## Database

The project uses PostgreSQL and Prisma ORM 7.

```bash
npm run db:generate
npm run db:migrate
```

## Build

```bash
npm run build
npm start
```

## Current scope

Implemented:
- Fastify server bootstrap and environment validation
- CORS for the configured frontend origin
- Prisma Client connected to Neon PostgreSQL
- API liveness and database readiness checks
- Registration, login, logout and current-session endpoints
- Password hashing, HttpOnly session cookies and authentication rate limits

Not implemented yet:
- Frontend session state and API integration
- Protected user profile and progress endpoints
- Persistent placement attempts and lesson progress
- Curriculum endpoints
