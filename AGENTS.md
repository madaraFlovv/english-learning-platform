# Instructions for AI coding agents

Read `PROJECT_CONTEXT.md`, `PROJECT_STATUS.md`, `ARCHITECTURE.md` and `ROADMAP.md` before making substantial changes. Inspect the actual source files; code is authoritative when documentation disagrees.

## Project conventions

- Extend the existing Englishly application; do not generate a replacement.
- Use TypeScript with strict types and arrow functions for project functions/components.
- Use CSS Modules for component and page styling. Shared tokens belong in `frontend/src/styles/`.
- Preserve route paths, curriculum IDs and existing user flows unless a change is deliberate and documented.
- Avoid broad unrelated refactors and unnecessary dependencies.
- Keep secrets, database URLs, session tokens and AI provider keys out of frontend code and committed files.
- Keep the curated A1–C1 curriculum separate from the future AI tutor. AI must not generate the canonical roadmap.

## Current architecture facts

- Frontend: React + TypeScript + Vite.
- Backend: Fastify + TypeScript + Prisma 7.
- Database: PostgreSQL.
- Authentication: server-managed sessions in HttpOnly cookies.
- Backend persists lesson progress and placement attempts; placement scoring is performed on the server.
- Curriculum, lesson content, lesson exercises, topic reference and topic knowledge checks are currently version-controlled TypeScript data in the frontend. They are not yet stored or served from PostgreSQL.
- Lesson exercise scores are currently calculated by the frontend and range-validated by the backend. Do not describe them as tamper-resistant.
- Topic assessment results and streak calculation are not persisted/implemented.
- AI Tutor and module-based learning are planned, not implemented.

## Workflow

1. Inspect the relevant UI, service, API route, Prisma model and docs before editing.
2. Keep business rules in services/backend, not large page components.
3. Validate request bodies and path parameters on the backend; derive user identity from the session, never from client-supplied user IDs.
4. For cookie-authenticated mutations, enforce trusted Origin and authentication.
5. Update API contract and project docs when routes, models or behavior change.
6. Run `npm run build` and `npm run lint` in `frontend/`; run `npm test` and `npm run build` in `backend/` when relevant.
7. Report exactly which checks were run. Do not claim tests passed unless their results are available.
8. Never merge changes into `main` without explicit approval.
