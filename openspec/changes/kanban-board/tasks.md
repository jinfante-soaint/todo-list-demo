## 1. Backend API Extension Tests

- [x] 1.1 Add backend tests for successful `PATCH /api/tasks/:id/status` returning `200 OK`, updated camelCase task data, and changed `updatedAt`.
- [x] 1.2 Add backend tests for invalid status and missing task status update errors.
- [x] 1.3 Add backend tests for successful `PATCH /api/tasks/:id` editing `title`, `description`, `priority`, and `dueDate`.
- [x] 1.4 Add backend tests for invalid detail update payloads and missing task detail update errors.
- [x] 1.5 Add backend tests for successful `DELETE /api/tasks/:id` and missing task deletion errors.

## 2. Backend API Extension Implementation

- [x] 2.1 Extend backend task entity/input types for status updates and editable task updates.
- [x] 2.2 Add repository functions to update status, update editable fields, delete tasks, and return/identify missing tasks.
- [x] 2.3 Add service validation for status updates and task detail updates using the existing 400/404 error shape conventions.
- [x] 2.4 Add controller routes for `PATCH /api/tasks/:id/status`, `PATCH /api/tasks/:id`, and `DELETE /api/tasks/:id`.
- [x] 2.5 Run backend build/tests and keep existing `task-crud-api` scenarios passing.

## 3. Frontend Workspace Setup

- [x] 3.1 Create the `frontend/` Vite + React + TypeScript package with dev, build, preview, and test scripts.
- [x] 3.2 Add Tailwind CSS configuration and global styles matching the TaskFlow AI design direction.
- [x] 3.3 Add frontend test tooling with Vitest, React Testing Library, jsdom, and user-event.
- [x] 3.4 Add frontend environment configuration for the backend API base URL and a versioned `.env.example`.
- [x] 3.5 Add frontend type definitions and API service functions for list, create, update status, update task details, and delete task.

## 4. Frontend Test-First Coverage

- [x] 4.1 Write frontend tests for loading tasks and grouping them into `TODO`, `IN_PROGRESS`, and `DONE` columns.
- [x] 4.2 Write frontend tests for empty, loading, and error board states.
- [x] 4.3 Write frontend tests for create task modal validation, successful create flow, and backend error display.
- [x] 4.4 Write frontend tests for accessible status movement controls and failed movement rollback/error behavior.
- [x] 4.5 Write frontend tests for priority chips, high-priority styling, due-date display, overdue styling, and no overdue indicator for `DONE` tasks.
- [x] 4.6 Write frontend tests for opening task detail, editing task fields, changing status from detail, and deleting a task.

## 5. Frontend Implementation

- [x] 5.1 Implement `useTasks` or equivalent state hook for loading, creating, updating, deleting, and error handling.
- [x] 5.2 Implement `KanbanPage`, `KanbanBoard`, and `KanbanColumn` components.
- [x] 5.3 Implement `TaskCard` with priority, due date, high-priority, overdue, hover, focus, and drag affordance states.
- [x] 5.4 Implement drag-and-drop status movement and keep accessible move controls as the tested fallback.
- [x] 5.5 Implement `TaskFormModal` for creating tasks with required `title`, required `description`, required `priority`, and optional `dueDate`.
- [x] 5.6 Implement `TaskDetailPanel` with metadata, status movement, edit mode, save/cancel, and delete confirmation.
- [x] 5.7 Apply responsive layout, light/dark visual styling, loading skeletons, and user-visible success/error feedback.

## 6. Full-Stack Runtime

- [x] 6.1 Add backend Dockerfile or Docker Compose backend service configuration that runs migrations/startup appropriately for the demo.
- [x] 6.2 Add frontend Dockerfile or Docker Compose frontend service configuration for the Vite dev server.
- [x] 6.3 Add root `docker-compose.yml` for PostgreSQL, backend, and frontend with documented ports `5432`, `3000`, and `5173`.
- [x] 6.4 Document local non-Docker and Docker Compose startup flows in README files.

## 7. Verification and Roadmap Updates

- [x] 7.1 Run backend tests and backend build.
- [x] 7.2 Run frontend tests and frontend build.
- [x] 7.3 Run or document a manual full-stack smoke test: create, list, move, highlight, edit, delete, refresh persistence.
- [x] 7.4 Update `spec-todo.md` state for TF-002 according to implementation progress.
- [x] 7.5 Record any deferred or out-of-scope findings in `TODO.md`.
