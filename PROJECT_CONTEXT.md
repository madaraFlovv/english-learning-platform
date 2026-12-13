# Englishly — Project Context

Englishly is a structured English-learning platform built around a curated CEFR A1–C1 roadmap, lessons, practice, a searchable reference and a future AI tutor.

## Stack

- Frontend: React 19, TypeScript 6, Vite 8, React Router and CSS Modules.
- Backend: Node.js, TypeScript, Fastify 5, Zod and Prisma 7.
- Database: PostgreSQL (Neon in hosted environments).
- Authentication: opaque server-managed sessions in HttpOnly cookies; only token hashes are stored.

## Current implementation

### Frontend
- Protected application routes and public login/register routes.
- Registration, login, logout and current-session recovery through the backend.
- A1–C1 roadmap with 20 topics.
- Searchable topic reference with Russian explanations and English examples.
- Lesson pages with typed content blocks and fallback content derived from topic reference.
- Lesson exercises: authored Present Simple set plus short topic-specific practice where available.
- 20 short topic knowledge checks (two questions each).
- 20-question placement test UI.
- Account overview, current level selection and progress display.
- Responsive layout and light/dark themes.

### Backend
- Fastify API, PostgreSQL and Prisma models for users, sessions, user progress, lesson progress and placement attempts.
- Authentication and session endpoints.
- Authenticated progress read/write endpoints.
- Placement attempt endpoint. The server validates the complete answer set, calculates the CEFR result using its own answer key, stores the attempt and updates the verified level.
- Health and database readiness endpoints.
- Backend tests for placement scoring and validation.

## Data ownership today

- PostgreSQL is authoritative for account identity, sessions, saved lesson progress, selected/verified level and placement history.
- The canonical curriculum, lesson content, exercise question bank, topic reference and topic checks are still TypeScript data under `frontend/src/data/`.
- The frontend currently evaluates lesson exercise answers and submits a score; the backend validates the score range and persists the best result. Server-side grading is a known security/quality improvement.
- Topic assessment results are not persisted.
- `initialProgress.ts` is an empty baseline used while saved progress is loading; it is not a demo user or seeded learning history.

## Known limitations

- Curriculum content is not yet stored in PostgreSQL or served through curriculum API endpoints.
- Many lessons reuse short topic practice; the Present Simple introduction has a larger authored exercise set.
- Topic checks are short MVP checks, not comprehensive assessments, and their results are not saved.
- Streak rules, module assessments and module-based unlocking are not implemented.
- AI Tutor is a placeholder and has no provider integration.
- Production deployment and end-to-end verification remain outstanding.

## Product rules

- The roadmap is curated application content, not AI-generated.
- Placement scoring advances only through consecutive CEFR bands passed at 75% or higher.
- A retake may raise the verified maximum but must not lower it or overwrite a learner's chosen current level.
- The current level cannot exceed the verified maximum.
- User-owned data must always be scoped to the authenticated session.
