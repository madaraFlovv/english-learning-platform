# Englishly — Product and Engineering Roadmap

This roadmap describes the intended development order. Completed items are marked; unchecked items are not implemented yet.

## Guiding principle

Build a coherent, understandable product in small milestones. Keep the MVP focused: reliable registration, placement, learning flow and persistent progress first. AI tutor and advanced curriculum tooling come later.

## Phase 1 — Frontend foundation

- [x] React + TypeScript + Vite setup
- [x] React Router and shared application layout
- [x] Typed learning domain models
- [x] A1–C1 roadmap structure
- [x] Topic, lesson and exercise pages
- [x] Placement test UI and deterministic scoring
- [x] Shared API client and normalized API errors
- [x] Feature-service boundaries for curriculum, profile and progress
- [x] Authentication context and frontend auth service
- [x] Protected routes and public-only login/register routes
- [ ] Automated tests for progress, scoring and answer-checking logic
- [ ] Final responsive and accessibility review

## Phase 2 — Learning content and user flow

- [x] Initial placement test with 20 questions across A1–C1
- [x] Show placement result and choose an in-memory starting level
- [x] Registration → placement → roadmap UI flow
- [ ] Persist placement attempts and verified level in PostgreSQL
- [ ] Complete and quality-check A1 content
- [ ] Add exercises for remaining lessons incrementally
- [ ] Add onboarding flow
- [ ] Validate the placement question bank and scoring with automated tests

## Phase 3 — Account and roadmap experience

- [x] Initial Account page
- [x] Display learning statistics from current progress state
- [x] Separate current learning level from highest verified level
- [x] Restrict current-level selection to the verified range
- [x] Show all CEFR levels with locked-level previews
- [ ] Connect account and roadmap to persistent user progress
- [ ] Define streak and coin rules before implementing them

## Phase 4 — Backend and persistence

- [x] Select Fastify + TypeScript + PostgreSQL + Prisma + Zod
- [x] Add backend application scaffold and environment validation
- [x] Connect Prisma to Neon PostgreSQL
- [x] Create and apply the initial database migration
- [x] Add User, Session, UserProgress, LessonProgress and PlacementAttempt models
- [x] Implement registration, login, current-user lookup and logout
- [x] Hash passwords and store only hashed session tokens
- [x] Add authentication rate limits and Origin validation
- [ ] Implement progress read/write endpoints
- [ ] Connect ProgressContext to the progress API
- [ ] Persist placement attempts and update verified level
- [ ] Add server-side authorization and ownership checks to all private feature endpoints
- [ ] Add curriculum read endpoints only if the frontend needs server-delivered curriculum
- [ ] Add automated backend integration tests

## Phase 5 — Curriculum evolution

- [ ] Restructure curriculum as CEFR level → modules → lessons → exercises
- [ ] Add end-of-module assessments
- [ ] Allow a learner to pass an assessment and skip already-known lesson content
- [ ] Record whether a module was completed through lessons or assessment
- [ ] Add module progress and access rules on the backend

## Phase 6 — AI Tutor

- [ ] Define tutor use cases and supported modes
- [ ] Integrate AI providers through a replaceable backend service
- [ ] Keep provider credentials on the server
- [ ] Add prompt construction and context limits
- [ ] Add input validation, rate limiting and usage/cost limits
- [ ] Treat user content as untrusted and mitigate prompt injection
- [ ] Build chat UI and conversation lifecycle
- [ ] Evaluate answer quality and failure behavior

## Phase 7 — Quality and delivery

- [ ] Add unit and integration tests for important flows
- [ ] Add build/lint checks to GitHub Actions
- [ ] Configure production environment variables and secret management
- [ ] Deploy frontend and backend
- [ ] Configure database backups
- [ ] Complete setup and deployment documentation
- [ ] Prepare and rehearse the school-project demonstration

## Current next milestone

1. Pull the latest `frontend` branch and run frontend build/lint plus backend build.
2. Manually verify route guards while logged in and logged out.
3. Implement progress API using the existing `UserProgress` and `LessonProgress` models.
4. Replace mock progress reads/writes with API calls.
5. Persist placement attempts and highest verified level.
6. Verify the complete demo path: register → placement → roadmap → lesson → exercise → saved progress → re-login.

## Product decisions

- Curriculum content stays in version-controlled frontend data for the MVP. Moving it to PostgreSQL is unnecessary until an admin/CMS or dynamic curriculum requirement exists.
- User-owned progress and placement history are persisted in PostgreSQL.
- The backend is authoritative for identity, authorization, scoring and saved progress.
- Frontend route guards improve navigation and UX; they do not replace backend authorization.
- AI Tutor is postponed until the core learning flow and persistence are stable.


## Phase 8 — Public experience and onboarding UX (after core functionality)

This phase is intentionally scheduled after authentication, persistent progress and the main learning flow are stable. The current route guards are a temporary authenticated-app boundary; revisit them as part of this phase rather than weakening backend authorization.

### Guest experience
- [ ] Add a public welcome/landing page that explains what Englishly does before asking visitors to register.
- [ ] Introduce Guest Mode with read-only access to selected roadmap, levels, topics and sample lesson content.
- [ ] Let guests explore the product without creating an account or losing their place through an unexpected redirect.
- [ ] Gate account-specific actions (saving progress, completing tracked exercises, placement history, account page and syncing progress) behind authentication.
- [ ] When a guest tries a gated action, explain why an account is needed and offer login/register without discarding the current page or lesson context.
- [ ] Define exactly which lesson/exercise interactions can be previewed as a guest and which require an account.
- [ ] Keep all authorization and ownership checks on the backend; hiding a button or guarding a frontend route is not security.

### Product tour and guidance
- [ ] Add an optional Product Tour / Onboarding Tour for first-time visitors and new registered users.
- [ ] Explain the roadmap, CEFR levels, topics, lessons, exercises and progress indicators using short contextual hints.
- [ ] Let users skip, pause and restart the tour; never trap them in it.
- [ ] Show the tour only when useful, and remember completion/dismissal appropriately.
- [ ] Add small contextual hints or empty-state guidance where a full tour would be excessive.

### Navigation and motion
- [ ] Replace abrupt route changes with restrained page transitions and clear loading/skeleton states.
- [ ] Add subtle animations for page appearance, menus, dialogs and progress updates.
- [ ] Keep transitions short and functional; avoid decorative animation that delays navigation or distracts from learning.
- [ ] Respect `prefers-reduced-motion` and provide an accessible reduced-motion experience.
- [ ] Preserve keyboard navigation, focus management and clear announcements for route changes and gated actions.
- [ ] Review mobile navigation and ensure the tour works on narrow screens.

### Suggested access model to validate before implementation

| Area | Guest | Authenticated user |
|---|---|---|
| Welcome page and product tour | Yes | Yes, can revisit |
| Roadmap and curriculum previews | Read-only | Full access according to verified level |
| Sample lesson content | Preview | Full lesson access |
| Tracked exercise completion | No; show sign-in explanation | Yes |
| Placement result and saved progress | Not saved to an account | Persisted per user |
| Account and progress history | No | Yes |

This is a product direction, not a finalized permission matrix. Confirm the exact guest limits before implementation.
