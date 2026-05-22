## 1. Backend Workspace Setup

- [x] 1.1 Create the minimal `backend/` TypeScript package with scripts for development, build, test, and migrations.
- [x] 1.2 Add backend runtime dependencies for Express, CORS, PostgreSQL access with `pg`, and local execution with TypeScript.
- [x] 1.3 Add backend dev/test dependencies for TypeScript, `tsx`, Vitest, Supertest, `node-pg-migrate`, and needed type packages.
- [x] 1.4 Add backend TypeScript and test configuration files scoped to `backend/`.

## 2. Database and Migration

- [x] 2.1 Add PostgreSQL connection configuration that reads database URLs from environment variables.
- [x] 2.2 Add the initial `tasks` migration with required columns, `description TEXT NOT NULL`, optional `due_date`, and constraints for `status` and `priority`.
- [x] 2.3 Add migration scripts for applying, rolling back, and creating migrations from the `backend/` workspace.

## 3. Test-First API Coverage

- [x] 3.1 Add API/integration test setup that can run against a test database and clean task data between tests.
- [x] 3.2 Write failing tests for successful `POST /api/tasks` with required fields returning `201 Created` and backend-assigned `TODO` status.
- [x] 3.3 Write failing tests for optional `dueDate`: accepted in `YYYY-MM-DD`, returned as `YYYY-MM-DD`, and returned as `null` when missing.
- [x] 3.4 Write failing tests for validation errors returning `400 Bad Request` with `{ "error": "<message>" }` and no persistence.
- [x] 3.5 Write failing tests for rejecting missing `title`, missing `description`, missing `priority`, invalid `priority`, invalid `dueDate`, and client-provided `status`.
- [x] 3.6 Write failing tests for `GET /api/tasks` returning persisted tasks in `createdAt` descending order and returning an empty list when no tasks exist.

## 4. Backend Implementation

- [x] 4.1 Add task entity/types that represent database rows and API response DTOs with camelCase JSON fields.
- [x] 4.2 Add task repository functions for inserting tasks and listing tasks ordered by `created_at DESC`.
- [x] 4.3 Add task service validation for required `title`, required `description`, required `priority`, optional `dueDate`, rejected `status`, and backend-assigned `TODO` status.
- [x] 4.4 Add task controller/routes for `POST /api/tasks` and `GET /api/tasks` under `/api`.
- [x] 4.5 Add Express app/server setup with JSON parsing, CORS, task routes, and simple error handling.

## 5. Verification and Documentation

- [x] 5.1 Run backend tests and confirm all `task-crud-api` scenarios pass.
- [x] 5.2 Run TypeScript build/type checking for the backend workspace.
- [x] 5.3 Document backend environment variables and local commands needed for migration, test, and development.
- [x] 5.4 Update `spec-todo.md` status for TF-001 according to implementation progress.
- [x] 5.5 Record any deferred work or out-of-scope discoveries in `TODO.md`.
