## ADDED Requirements

### Requirement: Board loads persisted tasks
The system SHALL load persisted tasks from the backend and display them on the Kanban board.

#### Scenario: Board displays tasks grouped by status
- **GIVEN** tasks exist with statuses `TODO`, `IN_PROGRESS`, and `DONE`
- **WHEN** the user opens the TaskFlow AI frontend
- **THEN** the system MUST fetch tasks from `GET /api/tasks`
- **AND** display exactly three columns: `TODO`, `IN_PROGRESS`, and `DONE`
- **AND** place each task card in the column matching its `status`

#### Scenario: Board displays empty column states
- **GIVEN** a column has no tasks
- **WHEN** the board renders
- **THEN** the column MUST show an empty-state message instead of appearing broken or blank

#### Scenario: Board displays loading and error states
- **GIVEN** the frontend is loading tasks or the backend request fails
- **WHEN** the board renders
- **THEN** the system MUST show a visible loading state while fetching
- **AND** show a visible error state if tasks cannot be loaded

### Requirement: User can create tasks from the frontend
The system SHALL allow users to create tasks from the Kanban UI using the backend create contract.

#### Scenario: Create task from modal
- **GIVEN** the user opens the new task modal
- **WHEN** the user submits valid `title`, `description`, `priority`, and optional `dueDate`
- **THEN** the frontend MUST call `POST /api/tasks`
- **AND** the created task MUST appear in the `TODO` column without a full page reload

#### Scenario: Create task validates required fields
- **GIVEN** the new task modal is open
- **WHEN** the user attempts to submit without `title`, `description`, or `priority`
- **THEN** the frontend MUST prevent or surface the invalid submission with visible field-level feedback

#### Scenario: Create task surfaces backend validation errors
- **GIVEN** the backend returns `400 Bad Request` with `{ "error": "<message>" }`
- **WHEN** the user submits the create task form
- **THEN** the frontend MUST show the error message to the user
- **AND** keep the modal usable for correction

### Requirement: User can move tasks between statuses
The system SHALL allow users to move tasks between `TODO`, `IN_PROGRESS`, and `DONE`, persisting the change to PostgreSQL.

#### Scenario: Drag task to another column
- **GIVEN** a task is visible on the board
- **WHEN** the user drags the task card into a different status column
- **THEN** the frontend MUST request a backend status update
- **AND** the task MUST appear in the destination column after the update succeeds
- **AND** the persisted task `status` MUST match the destination column

#### Scenario: Keyboard-accessible status movement
- **GIVEN** a user cannot or does not use drag and drop
- **WHEN** the user activates an available move control for a task
- **THEN** the system MUST persist the selected status change
- **AND** update the board consistently with the drag-and-drop behavior

#### Scenario: Failed status movement rolls back UI state
- **GIVEN** a task status update request fails
- **WHEN** the frontend attempted to move the task
- **THEN** the UI MUST keep or restore the task in its previously persisted column
- **AND** show an error message to the user

### Requirement: Backend supports task status updates
The system SHALL expose a backend API endpoint to update a task status for board movement.

#### Scenario: Update task status successfully
- **GIVEN** a task exists
- **WHEN** a client sends `PATCH /api/tasks/:id/status` with valid `status`
- **THEN** the system MUST persist the new status
- **AND** respond with `200 OK`
- **AND** return the updated task using camelCase JSON fields
- **AND** update `updatedAt`

#### Scenario: Reject invalid task status
- **GIVEN** the backend API is running
- **WHEN** a client sends `PATCH /api/tasks/:id/status` with a status outside `TODO`, `IN_PROGRESS`, or `DONE`
- **THEN** the system MUST reject the request with `400 Bad Request`
- **AND** the response MUST include `{ "error": "<message>" }`
- **AND** the task MUST NOT be changed

#### Scenario: Reject status update for missing task
- **GIVEN** no task exists for the requested `id`
- **WHEN** a client sends `PATCH /api/tasks/:id/status` with valid `status`
- **THEN** the system MUST respond with `404 Not Found`
- **AND** the response MUST include `{ "error": "<message>" }`

### Requirement: Task cards show required visual information
The system SHALL render task cards with the information and indicators needed for the demo.

#### Scenario: Task card shows summary fields
- **GIVEN** a task is displayed on the board
- **WHEN** the task card renders
- **THEN** it MUST show the task title
- **AND** show the description truncated to a compact card summary
- **AND** show the priority
- **AND** show the due date when one exists

#### Scenario: High-priority tasks are visually highlighted
- **GIVEN** a task has `priority` equal to `HIGH`
- **WHEN** the task card renders
- **THEN** the card MUST have a distinct high-priority visual accent

#### Scenario: Overdue tasks are visually highlighted
- **GIVEN** a task has a `dueDate` before the current date
- **AND** the task status is not `DONE`
- **WHEN** the task card renders
- **THEN** the card MUST show an overdue visual indicator
- **AND** the due date MUST be styled as overdue

#### Scenario: Done tasks are not marked overdue
- **GIVEN** a task has a `dueDate` before the current date
- **AND** the task status is `DONE`
- **WHEN** the task card renders
- **THEN** the card MUST NOT show the overdue indicator

### Requirement: User can view task details
The system SHALL provide a task detail view from the board.

#### Scenario: Open task detail panel
- **GIVEN** a task card is visible on the board
- **WHEN** the user opens the task detail view
- **THEN** the system MUST show the full title, description, status, priority, due date, created date, and updated date

#### Scenario: Detail panel supports status changes
- **GIVEN** the task detail panel is open
- **WHEN** the user chooses a different status
- **THEN** the system MUST persist the status change through the backend
- **AND** update the board and detail panel with the new status

### Requirement: User can edit task details
The system SHALL allow users to edit task title, description, priority, and due date from the detail view.

#### Scenario: Edit task successfully
- **GIVEN** a task exists and the detail panel is open
- **WHEN** the user saves valid changes to `title`, `description`, `priority`, or `dueDate`
- **THEN** the frontend MUST call the backend detail update endpoint
- **AND** the board and detail panel MUST show the updated task
- **AND** the persisted task values MUST match the submitted changes

#### Scenario: Edit task validation errors are shown
- **GIVEN** the detail edit form is open
- **WHEN** the user submits invalid task values
- **THEN** the frontend MUST surface validation errors
- **AND** the backend MUST reject invalid updates with `400 Bad Request` and `{ "error": "<message>" }`

### Requirement: Backend supports task detail updates
The system SHALL expose a backend API endpoint to update editable task fields.

#### Scenario: Update task details successfully
- **GIVEN** a task exists
- **WHEN** a client sends `PATCH /api/tasks/:id` with valid editable fields
- **THEN** the system MUST persist the new values
- **AND** respond with `200 OK`
- **AND** return the updated task using camelCase JSON fields
- **AND** update `updatedAt`

#### Scenario: Reject invalid task detail update
- **GIVEN** the backend API is running
- **WHEN** a client sends `PATCH /api/tasks/:id` with invalid `title`, `description`, `priority`, or `dueDate`
- **THEN** the system MUST reject the request with `400 Bad Request`
- **AND** the response MUST include `{ "error": "<message>" }`
- **AND** the task MUST NOT be changed

#### Scenario: Reject detail update for missing task
- **GIVEN** no task exists for the requested `id`
- **WHEN** a client sends `PATCH /api/tasks/:id` with valid editable fields
- **THEN** the system MUST respond with `404 Not Found`
- **AND** the response MUST include `{ "error": "<message>" }`

### Requirement: User can delete tasks
The system SHALL allow users to delete tasks from the task detail view.

#### Scenario: Delete task successfully
- **GIVEN** a task exists and the detail panel is open
- **WHEN** the user confirms deletion
- **THEN** the frontend MUST call the backend delete endpoint
- **AND** the task MUST be removed from the board
- **AND** the task MUST be removed from PostgreSQL

### Requirement: Backend supports task deletion
The system SHALL expose a backend API endpoint to delete a task.

#### Scenario: Delete task successfully
- **GIVEN** a task exists
- **WHEN** a client sends `DELETE /api/tasks/:id`
- **THEN** the system MUST delete the task
- **AND** respond with `204 No Content`

#### Scenario: Delete missing task
- **GIVEN** no task exists for the requested `id`
- **WHEN** a client sends `DELETE /api/tasks/:id`
- **THEN** the system MUST respond with `404 Not Found`
- **AND** the response MUST include `{ "error": "<message>" }`

### Requirement: Application can run locally as a full demo
The system SHALL provide local runtime wiring for the complete TaskFlow AI demo.

#### Scenario: Docker Compose starts the application stack
- **GIVEN** Docker is available locally
- **WHEN** the user runs the documented Docker Compose command
- **THEN** PostgreSQL, backend, and frontend MUST start together
- **AND** the frontend MUST be available on port `5173`
- **AND** the backend MUST be available under `/api` on its configured port

#### Scenario: Full demo flow works locally
- **GIVEN** the application stack is running
- **WHEN** a user creates a task, moves it between columns, edits it, deletes it, and refreshes the page
- **THEN** the UI MUST reflect the persisted PostgreSQL state after each action

### Requirement: Test coverage for completed demo behavior
The system SHALL include tests for the backend and frontend behavior introduced by this change.

#### Scenario: Backend tests cover new endpoints
- **GIVEN** backend tests are run
- **WHEN** the test suite executes
- **THEN** it MUST verify status update, detail update, deletion, validation errors, not-found errors, and persistence behavior

#### Scenario: Frontend tests cover board behavior
- **GIVEN** frontend tests are run
- **WHEN** the test suite executes
- **THEN** it MUST verify task loading, grouping by status, creation flow, status movement controls, visual indicators, detail view, edit flow, and delete flow
