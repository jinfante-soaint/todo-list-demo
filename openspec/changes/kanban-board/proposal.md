## Why

TaskFlow AI currently has the backend foundation for creating and listing tasks, but it is not yet a running Kanban application. This change completes the demo scope by adding the React frontend, the remaining backend API behavior needed by the UI, visual priority/due-date indicators, and local runtime wiring.

## What Changes

- Add the `frontend/` React + Vite + TypeScript + Tailwind application.
- Render the main Kanban board with `TODO`, `IN_PROGRESS`, and `DONE` columns populated from `GET /api/tasks`.
- Add a task creation modal that calls the existing `POST /api/tasks` contract.
- Add drag & drop status movement between columns and persist it to PostgreSQL through a backend status update endpoint.
- Add keyboard-accessible status movement controls as the non-pointer alternative to drag & drop.
- Add task cards with title, truncated description, priority chip, due date, high-priority accent, and overdue indicators.
- Add a task detail slide-over that shows full task metadata and provides status-change, edit, and delete actions for the demo UI.
- Extend the backend API to support status updates, task detail updates, and task deletion required by the final UI.
- Add frontend component/API tests and backend API tests for the new behavior.
- Add local Docker Compose wiring so PostgreSQL, backend, and frontend can run together for the demo.

## Capabilities

### New Capabilities

- `kanban-board`: Covers the completed TaskFlow AI demo: Kanban board UI, task creation/edit/detail/delete interactions, persisted status movement, priority/due-date visual indicators, backend API extensions, and local runtime wiring.

### Modified Capabilities

- None. The prior `task-crud-api` change remains the backend foundation; this change adds the remaining demo behavior in the `kanban-board` capability.

## Impact

- Affected project areas: `frontend/`, `backend/src/`, `backend/tests/`, Docker Compose files, root/backend/frontend documentation, `spec-todo.md`, and `TODO.md` if any scope is deferred.
- Backend API impact: adds REST endpoints under `/api/tasks/:id` for status update, detail update, and deletion while preserving existing create/list contracts.
- Frontend impact: introduces the full user-facing TaskFlow AI demo UI.
- Database impact: no new tables are expected; task updates should reuse the existing `tasks` table and update `updated_at` when a task changes.
- Dependency impact: frontend will add Vite, React, Tailwind, Vitest, React Testing Library, and a minimal drag & drop library; backend should avoid new runtime dependencies unless justified.
- Runtime impact: adds Docker Compose orchestration for `postgres`, `backend`, and `frontend`.
