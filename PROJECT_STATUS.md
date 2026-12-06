# Englishly — Project Status

Last reviewed: 2026-12-06  
Active branch: `frontend`

## Current stage

**Backend foundation and real authentication are implemented. The next milestone is persistent learning progress.**

The project already has a working React frontend, a Fastify backend, a PostgreSQL database schema and real register/login/session flows. The learning curriculum and most learning progress are still served from static/mock frontend data.

## Technology

| Area | Technology |
|---|---|
| Frontend | React 19, TypeScript, Vite, React Router |
| Styling | CSS Modules |
| Frontend state | React Context |
| Backend | Node.js, TypeScript, Fastify 5 |
| Database | PostgreSQL on Neon |
| ORM | Prisma 7 with PostgreSQL adapter |
| Validation | Zod |
| Authentication | Server-side sessions in HttpOnly cookies |

## Implemented

### Frontend
- [x] React + TypeScript + Vite application.
- [x] Nested routing and shared application layout.
- [x] Roadmap, topic, lesson, exercise, placement test and account pages.
- [x] Static CEFR curriculum structure from A1 to C1.
- [x] Mock lesson progress and placement result flow.
- [x] Shared API client with JSON parsing, cookie credentials and normalized errors.
- [x] Real registration, login, current-user lookup and logout through the backend.
- [x] Auth state in `AuthContext`.
- [x] Protected application routes and public-only login/register routes.
- [x] Session loading and recoverable server-error states in route guards.
- [x] Environment files ignored by Git; frontend API URL is configured through `VITE_API_BASE_URL`.

### Backend and database
- [x] Fastify server and environment validation.
- [x] CORS configured for the configured frontend origin with credentials.
- [x] Prisma 7 connected to Neon PostgreSQL.
- [x] Initial migration applied and Prisma Client generated.
- [x] Database models: `User`, `Session`, `UserProgress`, `LessonProgress`, `PlacementAttempt`.
- [x] Health endpoints: `GET /api/v1/health` and `GET /api/v1/health/ready`.
- [x] Auth endpoints:
  - `POST /api/v1/auth/register`
  - `POST /api/v1/auth/login`
  - `GET /api/v1/auth/me`
  - `POST /api/v1/auth/logout`
- [x] Server-side password hashing with salted scrypt and timing-safe verification.
- [x] Random session tokens; only token hashes are stored in the database.
- [x] HttpOnly session cookie; Secure in production; SameSite=Lax; seven-day expiry.
- [x] Authentication rate limits and request-origin validation.
- [x] Safe user response excludes password hashes and session secrets.

## Not implemented yet

- [ ] Progress read/write API.
- [ ] Replace mock progress in `ProgressContext` with backend data.
- [ ] Persist placement-test attempts and verified level.
- [ ] Restore user progress after logout/login and across devices.
- [ ] Automated frontend/backend tests.
- [ ] Full A1–C1 lesson and exercise content.
- [ ] Module-based curriculum and module assessments.
- [ ] AI tutor.
- [ ] Production deployment and final visual polish.

## Important architecture decisions

- Static curriculum content (levels, topics, lessons and exercises) stays in version-controlled frontend data for the MVP. There is no admin/CMS requirement that justifies moving it into the database yet.
- User-owned data (current level, verified level, lesson progress and placement attempts) belongs in PostgreSQL.
- The backend is authoritative for authentication, access control, scoring and persisted progress. Frontend route guards improve UX but are not a security boundary; private API endpoints must enforce authentication and ownership independently.
- Session tokens are never stored in localStorage or exposed to frontend JavaScript.
- AI provider keys must remain on the backend and must never be placed in Vite environment variables.

## Next milestone

1. Pull the latest `frontend` branch.
2. Run frontend build/lint and backend build locally.
3. Verify route guards for logged-in and logged-out states.
4. Implement progress API using the existing `UserProgress` and `LessonProgress` models.
5. Connect `ProgressContext` to the API and verify that progress survives refresh and re-login.
6. Persist placement attempts and update the user's highest verified level.
7. Test the complete demo path: register → placement → roadmap → lesson → exercise → saved progress → re-login.

## Local development

- Frontend directory: `frontend/`
- Backend directory: `backend/`
- Frontend API base URL: `VITE_API_BASE_URL=http://localhost:3000/api/v1` in the local frontend `.env`.
- Backend secrets and database URLs belong only in `backend/.env`; never commit them.
