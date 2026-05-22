## Context

`task-crud-api` implemented the backend foundation: task create/list, PostgreSQL persistence, `.env` configuration, and backend integration tests. The frontend remains empty, and the demo is not yet a running Kanban application.

This change completes the remaining project scope from `docs/req.md`, `docs/architecture.md`, `docs/ui-designs/DESIGN.md`, and the UI prompt documents. It touches both child workspaces: `frontend/` for the user-facing application and `backend/` for the remaining REST endpoints required by board movement, task detail, edit, and delete interactions.

## Goals / Non-Goals

**Goals:**

- Build the full React + Vite + TypeScript + Tailwind frontend under `frontend/`.
- Display persisted tasks in `TODO`, `IN_PROGRESS`, and `DONE` columns.
- Create tasks from the frontend using the existing backend contract.
- Move tasks between columns with drag and drop and with keyboard-accessible controls.
- Persist status movement in PostgreSQL through a backend endpoint.
- Show visual indicators for priority, high-priority tasks, due dates, and overdue tasks.
- Provide a task detail slide-over with full metadata, status movement, edit, and delete interactions.
- Extend backend API behavior for status update, detail update, and deletion.
- Add Docker Compose for the complete local demo: PostgreSQL, backend, and frontend.
- Add tests at backend integration and frontend component/API-boundary levels.

**Non-Goals:**

- No authentication, users, roles, permissions, or multi-user data partitioning.
- No WebSockets or real-time collaboration.
- No CI/CD pipeline.
- No audit/history log.
- No microservices or distributed architecture.
- No E2E Playwright/Cypress suite unless a later spec explicitly adds it.
- No global state management library unless implementation proves local React state/hooks insufficient.

## Decisions

### Complete the demo in one combined `kanban-board` change

TF-003 visual indicators is absorbed into TF-002 because board cards, status movement, and indicators all modify the same UI components. Keeping them together avoids building temporary task cards and immediately refactoring them.

Alternatives considered:

- **Separate visual-indicator spec**: rejected because it creates immediate rework on the same card components.
- **Separate backend status spec**: rejected because the status endpoint has no user value without the board interaction in this demo.

### Add focused backend endpoints without changing the database schema

Use the existing `tasks` table. Add repository/service/controller behavior for:

- `PATCH /api/tasks/:id/status` — update only `status`.
- `PATCH /api/tasks/:id` — update editable fields: `title`, `description`, `priority`, `dueDate`.
- `DELETE /api/tasks/:id` — delete task.

All updates should set `updated_at = NOW()` and return camelCase task DTOs where a body is returned. Validation errors use `400 Bad Request` with `{ "error": "<message>" }`; missing tasks use `404 Not Found` with the same error shape.

Alternatives considered:

- **Single generic PATCH for all fields including status**: rejected because status movement is a core Kanban action and benefits from a focused endpoint/tests.
- **New tables for status history**: rejected as out of scope for a demo.

### Use React local state plus custom hooks

Frontend state can be handled with `useState`, `useMemo`, and custom hooks such as `useTasks`. Server synchronization is small enough that React Query or Redux is not needed for this demo.

Alternatives considered:

- **Redux/Zustand/React Query**: deferred to avoid extra dependencies and concepts in a small demo.
- **Server-rendered UI**: rejected because project stack is React + Vite.

### Use a minimal drag-and-drop library with accessible fallback

Use a small, maintained drag-and-drop library (recommended: `@dnd-kit/core` plus sortable utilities only if necessary) for pointer drag behavior. Status movement buttons/selectors remain required for keyboard and accessibility.

Alternatives considered:

- **Custom pointer events**: rejected because accessible and robust drag behavior is easy to get wrong.
- **Drag only, no fallback**: rejected because `docs/ui-prompts/01-kanban-board.md` explicitly requires a keyboard alternative.

### Keep UI component structure simple and demo-focused

Recommended frontend structure:

```text
frontend/src/
  App.tsx
  pages/KanbanPage.tsx
  components/
    KanbanBoard.tsx
    KanbanColumn.tsx
    TaskCard.tsx
    TaskFormModal.tsx
    TaskDetailPanel.tsx
  hooks/useTasks.ts
  services/taskApi.ts
  types/task.ts
  utils/date.ts
```

Use Tailwind for styling and CSS transitions for lightweight animation. Avoid complex animation libraries unless necessary to satisfy a specific acceptance scenario.

Alternatives considered:

- **Large design system/component library**: rejected to keep the demo small.
- **Framer Motion by default**: deferred; CSS transitions are enough unless implementation needs stronger motion primitives.

### API service owns backend contract mapping

The frontend `taskApi` service should own URLs, request payloads, error parsing, and typed response handling. Components should call hooks/actions rather than duplicate fetch logic.

Alternatives considered:

- **Fetch calls directly in components**: rejected because it scatters API details and complicates tests.

### Use date-only semantics for due dates

The frontend should send and receive due dates as `YYYY-MM-DD`. Missing due dates are `null`. Overdue is computed by comparing the due date against the user's current local calendar date; `DONE` tasks are never shown as overdue.

Alternatives considered:

- **ISO timestamps for due dates**: rejected in `task-crud-api` because due dates are calendar dates, not instants.

### Docker Compose is part of the final demo, not a separate feature

Add root `docker-compose.yml` plus backend/frontend Dockerfiles or equivalent container commands so a reviewer can run the whole demo locally. Keep development-oriented containers simple; production hardening is out of scope.

Alternatives considered:

- **Manual three-terminal startup only**: rejected because project requirements call for Docker Compose.

## Risks / Trade-offs

- **Risk: This change is larger than TF-001** → Mitigation: keep dependencies minimal, use small components, and avoid features outside the documented demo scope.
- **Risk: Drag-and-drop tests are brittle** → Mitigation: test status movement through the accessible move controls and unit-test drag handler logic where practical; smoke-test pointer drag manually.
- **Risk: Frontend and backend contracts drift** → Mitigation: centralize frontend task types/API service and mirror backend DTO fields exactly.
- **Risk: Date comparisons can be timezone-sensitive** → Mitigation: treat due dates as `YYYY-MM-DD` calendar strings and compare date-only values.
- **Risk: Docker Compose may differ from local `.env` usage** → Mitigation: document both local development and Compose commands; use environment variables consistently.
- **Risk: Adding edit/delete extends beyond the minimal requirement list** → Mitigation: it is included because the project UI prompt set contains task detail/edit/delete interactions and the user requested the remaining spec cover 100% of the project scope.

## Migration Plan

1. Extend backend tests for status update, detail update, and delete endpoints.
2. Implement backend endpoint additions without changing the existing `tasks` table shape.
3. Scaffold frontend package, Tailwind, Vite, test tooling, and API service.
4. Build frontend components and hooks against mocked API responses first.
5. Wire frontend to backend and validate against the local PostgreSQL-backed API.
6. Add root Docker Compose orchestration and service Dockerfiles/config.
7. Run backend tests, frontend tests, builds, and a manual full-stack smoke test.

Rollback strategy:

- Backend changes can be reverted without database rollback because no schema migration is expected.
- Frontend and Docker Compose files can be reverted independently if the backend additions need to remain.
- If any new dependency causes unacceptable complexity, replace it before archive rather than carrying unused dependencies.

## Open Questions

No open questions remain before task breakdown. If implementation reveals that edit/delete should be deferred despite the UI prompts, record the deferral in `TODO.md` and update this change before applying further work.
