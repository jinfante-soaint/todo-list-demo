## 1. Backend API Extension Tests

- [ ] 1.1 Add backend tests for successful `PATCH /api/tasks/:id/status` returning `200 OK`, updated camelCase task data, and changed `updatedAt`.
- [ ] 1.2 Add backend tests for invalid status and missing task status update errors.
- [ ] 1.3 Add backend tests for successful `PATCH /api/tasks/:id` editing `title`, `description`, `priority`, and `dueDate`.
- [ ] 1.4 Add backend tests for invalid detail update payloads and missing task detail update errors.
- [ ] 1.5 Add backend tests for successful `DELETE /api/tasks/:id` and missing task deletion errors.

## 2. Backend API Extension Implementation

- [ ] 2.1 Extend backend task entity/input types for status updates and editable task updates.
- [ ] 2.2 Add repository functions to update status, update editable fields, delete tasks, and return/identify missing tasks.
- [ ] 2.3 Add service validation for status updates and task detail updates using the existing 400/404 error shape conventions.
- [ ] 2.4 Add controller routes for `PATCH /api/tasks/:id/status`, `PATCH /api/tasks/:id`, and `DELETE /api/tasks/:id`.
- [ ] 2.5 Run backend build/tests and keep existing `task-crud-api` scenarios passing.

## 3. Frontend Workspace Setup

- [ ] 3.1 Create the `frontend/` Vite + React + TypeScript package with dev, build, preview, and test scripts.
- [ ] 3.2 Add Tailwind CSS configuration and global styles matching the TaskFlow AI design direction.
- [ ] 3.3 Add frontend test tooling with Vitest, React Testing Library, jsdom, and user-event.
- [ ] 3.4 Add frontend environment configuration for the backend API base URL and a versioned `.env.example`.
- [ ] 3.5 Add frontend type definitions and API service functions for list, create, update status, update task details, and delete task.

## 4. Frontend Test-First Coverage

- [ ] 4.1 Write frontend tests for loading tasks and grouping them into `TODO`, `IN_PROGRESS`, and `DONE` columns.
- [ ] 4.2 Write frontend tests for empty, loading, and error board states.
- [ ] 4.3 Write frontend tests for create task modal validation, successful create flow, and backend error display.
- [ ] 4.4 Write frontend tests for accessible status movement controls and failed movement rollback/error behavior.
- [ ] 4.5 Write frontend tests for priority chips, high-priority styling, due-date display, overdue styling, and no overdue indicator for `DONE` tasks.
- [ ] 4.6 Write frontend tests for opening task detail, editing task fields, changing status from detail, and deleting a task.

## 5. Frontend Implementation

- [ ] 5.1 Implement `useTasks` or equivalent state hook for loading, creating, updating, deleting, and error handling.
- [ ] 5.2 Implement `KanbanPage`, `KanbanBoard`, and `KanbanColumn` components.
- [ ] 5.3 Implement `TaskCard` with priority, due date, high-priority, overdue, hover, focus, and drag affordance states.
- [ ] 5.4 Implement drag-and-drop status movement and keep accessible move controls as the tested fallback.
- [ ] 5.5 Implement `TaskFormModal` for creating tasks with required `title`, required `description`, required `priority`, and optional `dueDate`.
- [ ] 5.6 Implement `TaskDetailPanel` with metadata, status movement, edit mode, save/cancel, and delete confirmation.
- [ ] 5.7 Apply responsive layout, light/dark visual styling, loading skeletons, and user-visible success/error feedback.

## 6. Full-Stack Runtime

- [ ] 6.1 Add backend Dockerfile or Docker Compose backend service configuration that runs migrations/startup appropriately for the demo.
- [ ] 6.2 Add frontend Dockerfile or Docker Compose frontend service configuration for the Vite dev server.
- [ ] 6.3 Add root `docker-compose.yml` for PostgreSQL, backend, and frontend with documented ports `5432`, `3000`, and `5173`.
- [ ] 6.4 Document local non-Docker and Docker Compose startup flows in README files.

## 7. Verification and Roadmap Updates

- [ ] 7.1 Run backend tests and backend build.
- [ ] 7.2 Run frontend tests and frontend build.
- [ ] 7.3 Run or document a manual full-stack smoke test: create, list, move, highlight, edit, delete, refresh persistence.
- [ ] 7.4 Update `spec-todo.md` state for TF-002 according to implementation progress.
- [ ] 7.5 Record any deferred or out-of-scope findings in `TODO.md`.
