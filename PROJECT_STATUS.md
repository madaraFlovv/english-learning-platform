# Englishly — Project Status

Last reviewed: 2026-12-13

## Current stage

The core learning MVP is implemented in the feature branch and is undergoing CI validation. Production deployment of the new progress and placement endpoints is still required.

Englishly uses a React + TypeScript frontend, a Fastify backend and PostgreSQL on Neon. Authentication uses server-side sessions. The curriculum is curated in frontend TypeScript data and follows CEFR A1–C1.

## Implemented

### Frontend
- React + TypeScript + Vite application and nested routing.
- CEFR A1–C1 roadmap with 20 topics.
- Reference pages with Russian explanations and English examples.
- Registration, login, logout, protected routes and session recovery.
- Lesson pages and interactive exercises.
- Two-question knowledge checks for each of the 20 topics.
- Topic-specific practice is available from lessons; the dedicated Present Simple lesson retains its larger exercise set.
- Responsive layout, light/dark themes and mobile navigation.

### Backend and database
- Fastify API, Prisma 7 and PostgreSQL on Neon.
- User, Session, UserProgress, LessonProgress and PlacementAttempt models.
- Registration, login, current-user lookup and logout.
- Password hashing, hashed session tokens, HttpOnly cookies and auth rate limits.
- Authenticated progress read/write endpoints.
- Persisted lesson completion and best score.
- Persisted current learning level with server-side access validation.
- Placement scoring on the server using a fixed answer key; attempts and level results are stored in PostgreSQL.
- Origin validation for state-changing progress and placement requests.
- Placement submission rate limit.

### Automated checks
- Backend unit tests cover placement scoring, CEFR threshold progression, answer normalization and invalid submissions.
- GitHub Actions workflows check frontend build/lint and backend Prisma generation/tests/build.

## Known limitations — do not present these as completed
- Topic knowledge checks are currently scored in the frontend and are not saved as separate assessment attempts.
- The topic checks contain two questions each; they are a basic MVP check, not a comprehensive CEFR exam.
- Many lessons reuse the short practice set for their topic. The Present Simple introduction has its own larger question set.
- Module-level assessments and module skip/unlock logic are not implemented.
- Streak calculation is not implemented.
- The AI tutor is a future feature and is not connected to an AI provider.
- Production deployment and end-to-end verification of the new progress and placement endpoints remain outstanding.
- Lesson score values are range-validated by the backend but are still calculated by the frontend. A future release should move exercise answer checking to the server before treating scores as tamper-resistant.

## Architecture decisions
- Curriculum content remains version-controlled frontend data for the MVP.
- User-owned progress and placement history belong in PostgreSQL.
- The backend is authoritative for authentication, placement scoring, access checks and persisted progress.
- Session tokens are never stored in localStorage or exposed to frontend JavaScript.
- AI provider keys must remain on the backend; AI is not part of this release.

## Local development
- Frontend: `frontend/`
- Backend: `backend/`
- Frontend API base URL: `VITE_API_BASE_URL=http://localhost:3000/api/v1` in `frontend/.env`.
- Backend secrets and database URLs belong only in `backend/.env`; never commit them.
