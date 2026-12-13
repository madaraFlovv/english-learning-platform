# Architecture

## Current system

```text
Browser
  |
  v
React + TypeScript + Vite
  |-- pages/components
  |-- AuthContext -> authService -> shared apiClient
  |-- ProgressContext -> progressService -> shared apiClient
  |-- curated curriculum data (currently frontend/src/data)
  |
  v
Fastify API (/api/v1)
  |-- auth routes
  |-- progress routes
  |-- placement routes
  |-- health/readiness routes
  |
  v
Prisma 7 -> PostgreSQL
  |-- User
  |-- Session
  |-- UserProgress
  |-- LessonProgress
  |-- PlacementAttempt
```

## Frontend responsibilities

- Pages render and coordinate interactions; they do not contain reusable scoring or persistence rules.
- `apiClient.ts` centralizes the API base URL, JSON parsing, cookies and normalized errors.
- `AuthContext` restores the current session and exposes auth actions.
- `ProgressContext` loads saved user progress and delegates persistence to `progressService.ts`.
- `placementService.ts` submits answers to the backend; the server calculates the authoritative placement result.
- `curriculumService.ts` currently reads the curated TypeScript data in `frontend/src/data/`. It centralizes lookups and lesson-content fallbacks.
- `initialProgress.ts` supplies an empty initial state only while the API-backed progress is loading or unavailable.

## Backend responsibilities

- `auth.ts`: registration, login, logout and current-session lookup.
- `progress.ts`: authenticated progress read, selected-level update and lesson completion persistence.
- `placement.ts`: validates all placement answers, calculates the result server-side, stores the attempt and updates the verified maximum transactionally.
- `requireUser.ts`: resolves the user from a valid server-side session cookie.
- `requireTrustedOrigin.ts`: protects cookie-authenticated state-changing requests.
- Prisma models enforce ownership relations and uniqueness of per-user lesson progress.

## Persistence boundaries and limitations

PostgreSQL currently stores identity, sessions, user progress, lesson progress and placement attempts. Curriculum records are not yet database entities. The curated levels, topics, lessons, reference explanations, lesson exercises, topic checks and placement question display are version-controlled frontend data.

Lesson exercise correctness is still computed in the browser. The backend accepts a validated score from 0 to 100 and preserves the best score, but a client can tamper with that score. Before treating lesson scores as trusted, move question delivery and answer grading to the backend.

Topic assessment attempts are not persisted. Streak and module progression rules are not implemented.

## Target evolution

A deliberate next architecture step is to move canonical curriculum content and question banks to backend-owned records and expose read-only curriculum endpoints. This requires:
1. Prisma models and migrations for levels, topics, lessons, lesson content blocks, exercise questions and assessment questions.
2. A deterministic seed/import process that preserves all existing domain IDs and content.
3. Authenticated or public read-only curriculum endpoints, depending on product policy.
4. Async frontend curriculum loading with clear loading/error states.
5. Server-side lesson exercise grading and persisted topic assessment attempts.

Do not remove the current frontend data until the database seed and API responses have been verified against every existing lesson, topic and question. Preserve IDs and scoring behavior during migration.
