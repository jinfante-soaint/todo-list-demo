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

## Pendiente de revisar antes de implementar

- Crear el primer cambio OpenSpec (`task-crud-api`) antes de escribir código de aplicación.
