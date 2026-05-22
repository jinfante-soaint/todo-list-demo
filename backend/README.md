# TaskFlow AI Backend

Express + TypeScript backend for TaskFlow AI.

## Environment

Create `backend/.env` from `backend/.env.example`:

```bash
cp backend/.env.example backend/.env
```

Local PostgreSQL defaults:

```env
DATABASE_HOST=localhost
DATABASE_PORT=5432
DATABASE_USERNAME=postgres
DATABASE_PASSWORD=postgres
DATABASE_NAME=postgres
PORT=3000
```

`DATABASE_URL` is also supported and takes precedence when present.

## Commands

Run from `backend/`:

```bash
npm run dev          # Start API in watch mode
npm run build        # Type-check/compile TypeScript
npm test             # Run Vitest + Supertest API tests
npm run migrate:up   # Apply migrations using backend/.env
npm run migrate:down # Roll back the last migration using backend/.env
```

The current API exposes:

- `GET /api/tasks`
- `POST /api/tasks`
