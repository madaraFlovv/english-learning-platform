# Englishly API Contract

Base path: `/api/v1`. JSON requests and responses are used throughout.

## Authentication and session — implemented
- `POST /auth/register`
- `POST /auth/login`
- `POST /auth/logout`
- `GET /auth/me`

The API uses server-managed sessions. Raw random session tokens are sent only in HttpOnly cookies; SHA-256 hashes are stored in PostgreSQL. Auth mutations validate the configured frontend Origin. Register/login are rate-limited.

## Progress — implemented in the current feature branch
- `GET /users/me/progress` — returns the authenticated user's current level, verified level, streak/coins placeholders and lesson progress.
- `PUT /users/me/progress/current-level` — updates the selected level only if it does not exceed the user's verified level.
- `PUT /users/me/progress/lessons/:lessonId` — saves lesson completion and the best score.

All routes require a valid session. Mutating routes validate the exact configured frontend Origin. The client never supplies a user ID; ownership is derived from the session. Lesson IDs are checked against the canonical curriculum. **Current limitation:** the backend validates the submitted score range but does not independently grade lesson answers yet; do not treat lesson scores as tamper-resistant.

## Placement — implemented in the current feature branch
- `POST /placement-tests/attempts` — accepts answers for the fixed 20-question placement test. The server validates the complete answer set, calculates the score using its own answer key, stores the attempt and updates the highest verified level without lowering a previously verified level. Submissions are rate-limited.

## Curriculum
Curriculum content is curated and version-controlled in frontend TypeScript data for the MVP. A public curriculum API is not currently implemented.

## Topic assessments
Topic checks for 20 topics are currently delivered and scored by the frontend. Separate persistence endpoints and database records for topic assessment attempts are not implemented.

## Security requirements
- Never return passwords, password hashes, session secrets or provider API keys.
- Validate all request bodies and path parameters on the server.
- Enforce authentication and ownership on private endpoints.
- Keep session tokens in HttpOnly cookies; never localStorage.
- Validate Origin on state-changing cookie-authenticated requests.
- Apply rate limits to authentication and placement submissions.
- Keep AI provider credentials server-side if an AI feature is added.

## Known limitations
- Module assessment endpoints are not implemented.
- Topic assessment results are not persisted.
- Curriculum content is not served from the backend.
- Streak rules and calculation are not implemented.
