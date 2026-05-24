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

## Seguimiento — kanban-board (TF-002)

`kanban-board` quedó implementada como alcance de demo:

- Backend: `PATCH /api/tasks/:id/status`, `PATCH /api/tasks/:id` y `DELETE /api/tasks/:id`.
- Frontend: tablero Kanban, modal de creación, movimiento por drag & drop/controles accesibles, detalle, edición, eliminación e indicadores visuales.
- Runtime: Docker Compose con PostgreSQL, backend y frontend.
- UI: pasada de alineación visual contra los diseños Stitch en `docs/ui-designs`.

### Observaciones para futuras iteraciones

Estas mejoras quedan fuera del alcance inicial de la demo:

| Tema | Motivo | Posible futuro |
|---|---|---|
| Comparación visual automatizada contra Stitch | Añadiría tooling E2E/visual no previsto para demo pequeña. | Playwright + snapshots si el proyecto crece. |
| Dark mode funcional | El diseño muestra affordance, pero no está especificado como comportamiento real. | Tema claro/oscuro persistido por preferencia. |
| Avatares reales / asignación de usuario | No hay modelo de usuarios ni auth. | Agregar assignee cuando exista usuario. |
| Reordenamiento persistido dentro de una columna | El modelo no tiene campo de orden. | Añadir `position` si se requiere orden manual. |
