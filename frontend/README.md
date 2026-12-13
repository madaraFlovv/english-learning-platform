# Englishly Frontend

React 19 + TypeScript + Vite application.

## Local development

Run the backend first (see `../backend/README.md`), then start the frontend in a second terminal:

```bash
npm ci
cp .env.example .env
npm run dev
```

The Vite development server proxies `/api/*` requests to `http://localhost:3000`. Keep the backend running while using authenticated pages, saving lesson results or submitting the placement test.

Open http://localhost:5173.

## Checks

```bash
npm run build
npm run lint
```

For production, set `VITE_API_BASE_URL` to the public backend origin followed by `/api/v1`. This variable is public configuration; never put secrets in frontend environment variables.
