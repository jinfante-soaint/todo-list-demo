# Spec TODO — Índice maestro

Este archivo es el **índice maestro** de cambios OpenSpec del workspace.

Antes de crear, continuar, implementar, verificar o archivar trabajo SDD, revisar este índice para evitar duplicados y mantener trazabilidad del estado.

## Uso esperado

1. Leer `docs/req.md`.
2. Crear o actualizar el cambio/spec correspondiente.
3. Registrar cada cambio en la tabla de este archivo.
4. Actualizar el estado cuando avance el trabajo.
5. Mover temas fuera de alcance o diferidos a `TODO.md`.


## Estados permitidos

- `Pendiente`
- `En diseño`
- `En progreso`
- `Implementada`
- `Verificada`
- `Archivada`
- `Bloqueada`
- `Diferida`
- `Cancelada`

## Tipos sugeridos

- `Feature producto`
- `UX/UI`
- `Infraestructura`
- `Backend técnico`
- `Frontend técnico`
- `Mantenimiento`
- `Deuda técnica`
- `Documentación`

## Índice maestro

| ID | Notas | Slug | Tipo | Tool | Ruta prevista | Pruebas previstas | Proyecto(s) | Estado | Dependencias | Rama(s) | Deploy/tag |
|---|---|---|---|---|---|---|---|---|---|---|---|
| TF-001 | Crear y listar tareas persistidas en PostgreSQL. | task-crud-api | Feature producto | OpenSpec | `openspec/changes/task-crud-api` | Backend API/integration | TaskFlow AI | Implementada | - | - | - |
| TF-002 | Visualizar tareas por estado y moverlas entre columnas. | kanban-board | Feature producto | OpenSpec | Prevista: `openspec/changes/kanban-board` | Frontend component + API update | TaskFlow AI | Pendiente | TF-001 | - | - |
| TF-003 | Resaltar prioridad alta y tareas vencidas no completadas. | task-visual-indicators | UX/UI | OpenSpec | Prevista: `openspec/changes/task-visual-indicators` | Frontend component | TaskFlow AI | Pendiente | TF-001 | - | - |
