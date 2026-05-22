## ADDED Requirements

### Requirement: Task persistence schema
The system SHALL persist tasks in PostgreSQL with the initial task model required by TaskFlow AI.

#### Scenario: Tasks table supports the required task fields
- **GIVEN** the database migrations have been applied
- **WHEN** the backend stores a task
- **THEN** the persisted task record MUST support `id`, `title`, `description`, `status`, `priority`, `due_date`, `created_at`, and `updated_at`

#### Scenario: Task status and priority values are constrained
- **GIVEN** the database migrations have been applied
- **WHEN** a task is persisted
- **THEN** `status` MUST be one of `TODO`, `IN_PROGRESS`, or `DONE`
- **AND** `priority` MUST be one of `LOW`, `MEDIUM`, or `HIGH`

#### Scenario: Due date is optional
- **GIVEN** the database migrations have been applied
- **WHEN** the backend stores a task without a due date
- **THEN** the persisted task record MUST allow `due_date` to be empty

### Requirement: Create task API
The system SHALL expose an API endpoint to create a new task persisted in PostgreSQL.

#### Scenario: Create task with required fields
- **GIVEN** the backend API is running
- **WHEN** a client sends `POST /api/tasks` with valid `title`, `description`, and `priority`
- **THEN** the system MUST persist a new task
- **AND** the system MUST respond with `201 Created`
- **AND** the response MUST include the created task with a generated `id`
- **AND** the created task status MUST be `TODO`
- **AND** the response MUST return the created task using camelCase JSON fields

#### Scenario: Create task with optional due date
- **GIVEN** the backend API is running
- **WHEN** a client sends `POST /api/tasks` with valid `title`, `description`, `priority`, and `dueDate`
- **THEN** the system MUST persist the provided due date
- **AND** the response MUST include `dueDate` using camelCase JSON fields
- **AND** `dueDate` MUST use `YYYY-MM-DD` format

#### Scenario: Create task without due date
- **GIVEN** the backend API is running
- **WHEN** a client sends `POST /api/tasks` with valid `title`, `description`, and `priority` but no `dueDate`
- **THEN** the system MUST persist the task without a due date
- **AND** the response MUST represent the missing due date as `dueDate: null`

#### Scenario: Reject create task without title
- **GIVEN** the backend API is running
- **WHEN** a client sends `POST /api/tasks` without a non-empty `title`
- **THEN** the system MUST reject the request with `400 Bad Request`
- **AND** the response MUST include an error body shaped as `{ "error": "<message>" }`
- **AND** the system MUST NOT persist a new task

#### Scenario: Reject create task without description
- **GIVEN** the backend API is running
- **WHEN** a client sends `POST /api/tasks` without a `description`
- **THEN** the system MUST reject the request with `400 Bad Request`
- **AND** the response MUST include an error body shaped as `{ "error": "<message>" }`
- **AND** the system MUST NOT persist a new task

#### Scenario: Reject create task without priority
- **GIVEN** the backend API is running
- **WHEN** a client sends `POST /api/tasks` without a `priority`
- **THEN** the system MUST reject the request with `400 Bad Request`
- **AND** the response MUST include an error body shaped as `{ "error": "<message>" }`
- **AND** the system MUST NOT persist a new task

#### Scenario: Reject create task with invalid due date format
- **GIVEN** the backend API is running
- **WHEN** a client sends `POST /api/tasks` with `dueDate` not in `YYYY-MM-DD` format
- **THEN** the system MUST reject the request with `400 Bad Request`
- **AND** the response MUST include an error body shaped as `{ "error": "<message>" }`
- **AND** the system MUST NOT persist a new task

#### Scenario: Reject create task with invalid priority
- **GIVEN** the backend API is running
- **WHEN** a client sends `POST /api/tasks` with a `priority` outside `LOW`, `MEDIUM`, or `HIGH`
- **THEN** the system MUST reject the request with `400 Bad Request`
- **AND** the response MUST include an error body shaped as `{ "error": "<message>" }`
- **AND** the system MUST NOT persist a new task

#### Scenario: Reject client-provided status on create
- **GIVEN** the backend API is running
- **WHEN** a client sends `POST /api/tasks` with any client-provided `status`
- **THEN** the system MUST reject the request with `400 Bad Request`
- **AND** the response MUST include an error body shaped as `{ "error": "<message>" }`
- **AND** the system MUST NOT persist a new task

### Requirement: List tasks API
The system SHALL expose an API endpoint to list persisted tasks from PostgreSQL.

#### Scenario: List tasks returns persisted tasks
- **GIVEN** one or more tasks exist in PostgreSQL
- **WHEN** a client sends `GET /api/tasks`
- **THEN** the system MUST return a successful response containing the persisted tasks
- **AND** each task MUST use camelCase JSON fields
- **AND** tasks MUST be ordered by `createdAt` descending, with newest tasks first

#### Scenario: List tasks when no tasks exist
- **GIVEN** no tasks exist in PostgreSQL
- **WHEN** a client sends `GET /api/tasks`
- **THEN** the system MUST return a successful response containing an empty list

### Requirement: Backend test coverage for task API
The system SHALL include backend tests that verify the persisted task API behavior defined by this change.

#### Scenario: Tests cover task creation and listing
- **GIVEN** the backend test command is available
- **WHEN** the tests are run
- **THEN** the test suite MUST verify successful task creation, invalid task creation, optional due date behavior, backend-assigned `TODO` status behavior, rejection of client-provided status, and task listing behavior
