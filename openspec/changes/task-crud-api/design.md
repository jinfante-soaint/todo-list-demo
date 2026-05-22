## Context

The repository root is the OpenSpec control workspace. Application code will live in child workspaces, with this change affecting only `backend/` plus the database migration needed for persisted tasks.

The current baseline has no backend package, no database schema, and no test runner. This change introduces the smallest backend foundation needed by future specs: a REST API under `/api`, PostgreSQL persistence, and tests for creating and listing tasks.

The design follows the confirmed project architecture: Express + TypeScript, direct `pg` access, `node-pg-migrate`, and lightweight TDD derived from the spec acceptance criteria.

## Goals / Non-Goals

**Goals:**

- Create a minimal Express + TypeScript backend workspace under `backend/`.
- Add PostgreSQL connectivity using the direct `pg` driver.
- Add an initial `tasks` migration matching the project task model.
- Expose task creation and listing through `/api/tasks`.
- Establish backend tests with Vitest + Supertest for the API behavior in this change.
- Keep the implementation simple enough to demo and easy for later specs to extend.

**Non-Goals:**

- No frontend implementation.
- No drag & drop or Kanban board UI.
- No task edit, delete, or status movement unless required by the final spec for this change.
- No authentication, users, roles, or multi-tenant data model.
- No ORM, GraphQL, WebSockets, background jobs, or enterprise layering.
- No advanced validation library unless later specs justify it.

## Decisions

### Backend workspace stays isolated under `backend/`

The root repository remains the parent workspace for specs and project documentation. Backend runtime code, tests, package metadata, migrations, and backend Docker configuration should live under `backend/`.

Alternatives considered:

- **Root-level Node package**: rejected because it mixes SDD/control files with application code and makes future `frontend/` separation less clear.
- **Monorepo package manager workspace immediately**: deferred because the demo can stay simpler until shared tooling is justified.

### Use Express with thin controller/service/repository layers

The backend should use a small structure aligned with `docs/architecture.md`:

```text
backend/src/
  app.ts
  server.ts
  db.ts
  controllers/
  services/
  repositories/
  entities/
```

Controllers handle HTTP concerns, services hold task-specific rules, and repositories contain SQL queries. The layers should stay thin; avoid generic abstractions.

Alternatives considered:

- **Single-file Express app**: simpler initially, but less useful as a demo once tests, migrations, and future status updates arrive.
- **Heavy domain architecture**: rejected as overengineering for the demo.

### Use `pg` directly instead of an ORM

Task persistence should use parameterized SQL through `pg`. This keeps dependencies low and makes the database behavior explicit.

Alternatives considered:

- **Prisma/TypeORM/Sequelize**: rejected for the initial demo because they add setup cost and abstraction beyond the current task model.
- **In-memory persistence**: rejected because PostgreSQL persistence is a project requirement.

### Use `node-pg-migrate` for schema changes

The initial migration should create a `tasks` table with the columns defined in `docs/architecture.md`:

- `id`
- `title`
- `description`
- `status`
- `priority`
- `due_date`
- `created_at`
- `updated_at`

Status and priority can be stored as constrained text values to keep the first migration straightforward and portable.

Alternatives considered:

- **Manual SQL only**: rejected because migration tracking and rollback are already confirmed in the architecture.
- **PostgreSQL enum types**: acceptable but slightly heavier for the first demo; constrained text is easier to migrate/change.

### Keep validation manual for the first API

Creation input should be validated manually in the service/controller boundary:

- `title` is required and max 255 characters.
- `description` is required and must be non-empty after trimming.
- `priority` is required and accepts only `LOW`, `MEDIUM`, or `HIGH`.
- `dueDate` is optional and must be a valid calendar date in `YYYY-MM-DD` format if provided; missing due dates are returned as `dueDate: null`.
- New tasks start as `TODO`; client-provided `status` on create is rejected to keep the creation contract explicit.

Alternatives considered:

- **Zod or another schema validator**: deferred until validation complexity grows.
- **Database-only validation**: rejected because API clients need clear `400 Bad Request` errors.

### API response shape should use frontend-friendly camelCase

Database columns may use snake_case, but JSON responses should use camelCase, especially `dueDate`, `createdAt`, and `updatedAt`, matching TypeScript conventions. `GET /api/tasks` should return tasks ordered by `createdAt` descending so newest tasks appear first. Successful task creation should return `201 Created` with the created task. Validation errors should return `400 Bad Request` with a simple demo-friendly JSON shape: `{ "error": "<message>" }`.

Alternatives considered:

- **Expose database snake_case directly**: rejected because it leaks persistence naming into the API and frontend.

### Tests become part of this first backend foundation

This change should introduce backend test tooling and cover at least:

- listing tasks returns persisted tasks,
- creating a valid task persists it and returns the created task,
- creating a task without a valid title, description, or priority returns a client error.

The exact database strategy for tests can remain simple: use a test database URL and clean the `tasks` table between tests.

Alternatives considered:

- **Mock repository-only tests**: insufficient for the first persistence/API contract.
- **E2E browser tests**: deferred because no frontend exists yet.

## Risks / Trade-offs

- **Risk: Test database setup adds friction** → Mitigation: document the required `DATABASE_URL` / `TEST_DATABASE_URL` scripts clearly in `backend/package.json` and keep setup minimal.
- **Risk: Manual validation becomes scattered** → Mitigation: centralize task input validation in one service/helper and revisit `zod` only when specs require more complex validation.
- **Risk: Constrained text status/priority is less type-safe than enums** → Mitigation: enforce allowed values in both application validation and migration constraints; upgrade later only if needed.
- **Risk: Future frontend needs status update endpoint** → Mitigation: keep repository/service functions extensible, but do not add status movement behavior until the `kanban-board` spec.
- **Risk: OpenSpec telemetry network errors obscure CLI output** → Mitigation: ignore PostHog flush errors when local artifact files and `openspec status` are correct.

## Migration Plan

1. Create the backend package and test tooling under `backend/`.
2. Add database configuration and the initial `tasks` migration.
3. Add tests from the final spec acceptance criteria.
4. Implement the minimal API behavior required by those tests.
5. Run backend tests and, when Docker exists, smoke-check `GET /api/tasks` locally.

Rollback strategy:

- Before archive, revert this change by removing the `backend/` files introduced by this change and rolling back the initial migration if it was applied locally.
- After archive, use the migration `down` function for schema rollback and revert the archived implementation commit if necessary.

## Open Questions

No open questions remain for this change before task breakdown.
