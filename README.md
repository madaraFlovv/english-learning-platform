# Englishly

A web platform for learning English with a structured CEFR A1–C1 roadmap, topic reference, interactive lessons, exercises and a future AI tutor.

## Stack

- Frontend: React 19, TypeScript, Vite, React Router and CSS Modules.
- Backend: Node.js, TypeScript, Fastify 5 and Prisma 7.
- Database: PostgreSQL.
- Authentication: server-managed sessions in HttpOnly cookies.

## Run locally

1. Configure and start the backend using [backend/README.md](backend/README.md).
2. In another terminal:

```bash
cd frontend
npm ci
cp .env.example .env
npm run dev
```

Open http://localhost:5173. Vite proxies local `/api` requests to the backend at http://localhost:3000.

## Verify

```bash
cd frontend
npm run build
npm run lint
```

In `backend/`, run `npm test` and `npm run build`.

## Project documentation

- [Project status](PROJECT_STATUS.md)
- [Architecture](ARCHITECTURE.md)
- [API contract](API_CONTRACT.md)
- [Roadmap](ROADMAP.md)
