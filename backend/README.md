# Englishly Backend

Node.js + TypeScript + Fastify API for Englishly.

## Requirements

- Node.js 22 or newer
- npm

## Local setup

```bash
npm install
```

Copy `.env.example` to `.env` and adjust local settings. The API can start before a database is configured; database-backed features will be added after PostgreSQL is connected.

Start the development server:

```bash
npm run dev
```

Health check:

```text
http://localhost:3000/api/v1/health
```

Build:

```bash
npm run build
```

## Database

The project uses PostgreSQL and Prisma ORM 7. Add the pooled Neon connection string to `DATABASE_URL` for application runtime and the direct Neon connection string to `DIRECT_URL` for Prisma CLI commands and migrations. Never commit `.env` or send either connection string in chat.

After the Prisma data models are added:

```bash
npm run db:generate
npm run db:migrate -- --name init
```

## Current scope

Implemented:
- Fastify server bootstrap
- Environment configuration validation
- CORS for the local Vite frontend
- Versioned health endpoint
- Generic safe error response

Not implemented yet:
- Database connection and models
- Authentication and sessions
- Curriculum endpoints
- Exercise validation and progress persistence
