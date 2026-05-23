# TODO

Este archivo recoge temas fuera del alcance inicial, decisiones pendientes o mejoras diferidas para no mezclarlas con las specs aprobadas.

## Fuera de alcance para la demo inicial

| Tema | Motivo | Posible futuro |
|---|---|---|
| Autenticación y usuarios | La demo no requiere seguridad ni multiusuario. | Login simple y tareas por usuario. |
| Roles y permisos | Añadiría complejidad innecesaria. | Roles básicos si la demo evoluciona. |
| WebSockets / colaboración en tiempo real | No es necesario para demostrar el flujo SDD. | Actualización en vivo del tablero. |
| CI/CD | No aporta valor directo a la demo local. | Pipeline básico de build/test. |
| Auditoría avanzada | Fuera del alcance pactado. | Historial de cambios por tarea. |

## Pendiente — kanban-board (TF-002), fuera del alcance actual

Las siguientes tareas de `openspec/changes/kanban-board/tasks.md` **no se implementaron** en esta sesión y se difieren a una futura iteración.

### Backend API extension — tareas `1.x` y `2.x`

| Tarea | Descripción | Estado |
|---|---|---|
| 1.1 | Tests `PATCH /api/tasks/:id/status` (200, camelCase, updatedAt) | Pendiente |
| 1.2 | Tests error — status inválido y tarea inexistente | Pendiente |
| 1.3 | Tests `PATCH /api/tasks/:id` (editar title, description, priority, dueDate) | Pendiente |
| 1.4 | Tests error — payload inválido y tarea inexistente | Pendiente |
| 1.5 | Tests `DELETE /api/tasks/:id` y error tarea inexistente | Pendiente |
| 2.1 | Tipos backend para status update y detalle editable | Pendiente |
| 2.2 | Funciones repositorio: update status, update detalles, delete, identify missing | Pendiente |
| 2.3 | Validación servicio status/detalle con convenciones 400/404 | Pendiente |
| 2.4 | Rutas `PATCH /api/tasks/:id/status`, `PATCH /api/tasks/:id`, `DELETE /api/tasks/:id` | Pendiente |
| 2.5 | Backend build/tests pasando escenarios `task-crud-api` | Pendiente |

> **Razón**: La spec kanban-board se centró en frontend (UI/UX + DnD). El backend de edición/eliminación puede abordarse como una especificación aparte para mantener el alcance cerrado de cada iteración.

### Documentación Docker Compose — tarea `6.4`

- Actualizar `README.md` con el flujo Docker Compose (`docker compose up`) además del flujo local no-Docker. Actualmente sólo está documentado el flujo no-Docker.

### Actualización de roadmap — tareas `7.4` y `7.5`

- [x] `spec-todo.md` estado TF-002 actualizado a **Implementada** (ver commit correspondiente).
- [x] Este archivo (`TODO.md`) actualizado con los items no implementados de TF-002.
