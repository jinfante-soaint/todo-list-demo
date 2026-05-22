## Why

TaskFlow AI needs a minimal backend foundation before the Kanban UI can display or move real tasks. This change establishes persistent task creation and listing with PostgreSQL so later frontend specs can depend on a stable `/api` contract.

## What Changes

- Add the backend project foundation under `backend/` for an Express + TypeScript API.
- Add PostgreSQL task persistence using the direct `pg` driver and an initial `tasks` migration.
- Add API behavior for creating tasks and listing persisted tasks under `/api/tasks`.
- Add lightweight backend tests derived from the acceptance criteria before implementation.
- Keep this change limited to backend/database/API foundation; no Kanban UI, drag & drop, or visual indicator work is included.

## Capabilities

### New Capabilities

- `task-crud-api`: Covers persisted task creation and task listing through the backend REST API.

### Modified Capabilities

- None.

## Impact

- Affected project areas: `backend/`, `backend/migrations/`, `openspec/changes/task-crud-api/`, `spec-todo.md`.
- New runtime dependencies expected during implementation: Express, `pg`, `cors`.
- New development/testing dependencies expected during implementation: TypeScript tooling, `tsx`, `node-pg-migrate`, Vitest, Supertest.
- Database impact: introduces the `tasks` table in PostgreSQL with the task model from `docs/req.md`.
- API impact: introduces REST endpoints under `/api/tasks` for the first frontend integration point.
- Deferred to later specs: Kanban board rendering, drag & drop status changes, task priority/due-date visual indicators, task detail/edit/delete UI.
