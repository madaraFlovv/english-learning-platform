# Englishly — Project Status

Last reviewed: 2026-12-12  
Active branch: `main`

## Current stage

**The core authenticated application is deployed. The current development focus is curriculum depth and product UX.**

Englishly uses a React + TypeScript frontend, a Fastify backend and PostgreSQL on Neon. Registration, login, logout and server-side sessions are implemented. The roadmap covers CEFR A1–C1 and the topic reference now contains Russian explanations with English examples.

## Technology

| Area | Technology |
|---|---|
| Frontend | React 19, TypeScript 6, Vite 8, React Router |
| Styling | CSS Modules, CSS variables, light/dark themes |
| Backend | Node.js, TypeScript, Fastify 5 |
| Database | PostgreSQL on Neon |
| ORM | Prisma 7 |
| Validation | Zod |
| Authentication | Server-side sessions in HttpOnly cookies |

## Implemented

### Frontend
- [x] React + TypeScript + Vite application and nested routing.
- [x] CEFR curriculum structure from A1 to C1.
- [x] Topic reference directory with search and level filters.
- [x] Russian-language topic explanations and English examples for the current 20 curriculum topics.
- [x] Topic, lesson, exercise, placement test and account pages.
- [x] Registration, login, current-user lookup and logout through the backend.
- [x] Auth state, protected routes and session recovery states.
- [x] Refreshed neutral light theme and green-tinted dark theme.
- [x] Poppins font with system fallbacks.
- [x] Responsive mobile navigation using safe-area insets and small viewport units.
- [x] Reduced-motion support and restrained page transitions.
- [x] Redesigned login and registration pages.

### Backend and database
- [x] Fastify server and environment validation.
- [x] CORS configured for the frontend origin with credentials.
- [x] Prisma connected to Neon PostgreSQL.
- [x] User, Session, UserProgress, LessonProgress and PlacementAttempt models.
- [x] Health and database readiness endpoints.
- [x] Registration, login, current-user lookup and logout endpoints.
- [x] Password hashing, hashed session tokens, HttpOnly cookies and authentication rate limits.

## Known limitations / next work

- [ ] Persist lesson progress and current level through authenticated backend endpoints.
- [ ] Persist placement attempts and verified level.
- [ ] Add exercise sets beyond the initial Present Simple lesson.
- [ ] Expand and pedagogically review the A1–C1 reference content.
- [ ] Decide and implement module-based curriculum and module assessments.
- [ ] Add automated frontend/backend tests and CI checks.
- [ ] Complete cross-browser visual testing on iOS Safari and Android browsers.
- [ ] AI tutor remains intentionally out of scope for the current release.

## Architecture decisions

- Curriculum content remains version-controlled frontend data for the MVP; a CMS is not required yet.
- User-owned progress and placement history belong in PostgreSQL, not shared mock data or browser storage.
- The backend is authoritative for authentication, access control and persisted progress.
- Session tokens are never stored in localStorage or exposed to frontend JavaScript.
- AI provider keys must remain on the backend and are not part of this release.

## Local development

- Frontend directory: `frontend/`
- Backend directory: `backend/`
- Frontend API base URL: `VITE_API_BASE_URL=http://localhost:3000/api/v1` in `frontend/.env`.
- Backend secrets and database URLs belong only in `backend/.env`; never commit them.
