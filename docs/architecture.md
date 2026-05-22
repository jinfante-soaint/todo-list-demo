# Architecture Decisions — TaskFlow AI

## Decisiones confirmadas

| Área | Decisión | Motivo |
|---|---|---|
| Frontend | React + Vite + TypeScript + Tailwind CSS | Rápido, simple, buen DX |
| Backend | Express + TypeScript | Estándar, mínimo, pocas dependencias |
| Base de datos | PostgreSQL | Decisión del proyecto |
| DB access | `pg` (driver directo, sin ORM) | Mantener simple, evitar overhead |
| Migraciones | `node-pg-migrate` | Tracking automático, rollbacks, ligero |
| Infraestructura | Docker Compose | Un comando para levantar todo |
| Auth | No aplica | Demo de un solo usuario |
| API | REST bajo `/api` | Simple, sin GraphQL ni WS |
| CORS | `cors` package | Configuración simple y explícita para localhost |
| Validación | Manual inicialmente | Evita dependencia extra; usar `zod` solo si las specs lo justifican |
| Hot reload backend | `tsx` | Ligero y rápido para desarrollo TypeScript |
| Testing | TDD ligero por spec | Las pruebas se escriben desde la spec antes de implementar |

## Estructura de carpetas definitiva

```
/
  frontend/
    src/
      pages/
      components/
      services/
      hooks/
  backend/
    src/
      controllers/
      services/
      repositories/
      entities/
    migrations/
  docs/
  openspec/
  docker-compose.yml
  AGENTS.md
  spec-todo.md
  TODO.md
  README.md
```

## Docker Compose — Servicios previstos

| Servicio | Puerto | Notas |
|---|---|---|
| frontend | 5173 | Vite dev server |
| backend | 3000 | Express API |
| postgres | 5432 | Solo expuesto internamente |

## Base de datos

### Tabla `tasks`

| Columna | Tipo | Notas |
|---|---|---|
| id | SERIAL PRIMARY KEY | Auto-incremental |
| title | VARCHAR(255) NOT NULL | Título de la tarea |
| description | TEXT NOT NULL | Descripción obligatoria |
| status | VARCHAR(20) NOT NULL | TODO, IN_PROGRESS, DONE |
| priority | VARCHAR(10) NOT NULL | LOW, MEDIUM, HIGH |
| due_date | DATE | Fecha de vencimiento, nullable |
| created_at | TIMESTAMP DEFAULT NOW() | |
| updated_at | TIMESTAMP DEFAULT NOW() | |

### Convenciones de migraciones

- Herramienta: `node-pg-migrate`
- Ubicación: `backend/migrations/`
- Naming: `001_create_tasks.ts`, `002_add_column_x.ts`
- Cada migración exporta `up` y `down` en TypeScript
- Scripts en `package.json`:
  - `npm run migrate up` — aplicar migraciones pendientes
  - `npm run migrate down` — revertir última migración
  - `npm run migrate create <nombre>` — crear nueva migración

## Estrategia de pruebas

El proyecto usará un enfoque **TDD ligero**: cada cambio OpenSpec debe traducir sus criterios de aceptación en pruebas antes de implementar la lógica.

### Pirámide mínima

| Nivel | Herramienta prevista | Alcance |
|---|---|---|
| Backend unit/integration | Vitest + Supertest | Servicios, repositorios y endpoints `/api` |
| Frontend component | Vitest + React Testing Library | Renderizado, estados visuales y acciones del usuario |
| Smoke manual | Docker Compose + navegador/curl | Verificar que frontend, backend y PostgreSQL funcionan juntos |

### Reglas TDD por cambio OpenSpec

1. La spec define comportamiento esperado y criterios de aceptación.
2. Las tareas OpenSpec incluyen primero las pruebas relevantes.
3. Las pruebas deben fallar antes de implementar cuando sea posible.
4. La implementación debe ser la mínima necesaria para pasar las pruebas.
5. No se añade cobertura fuera del alcance de la spec.

### Alcance inicial de pruebas

- `task-crud-api`: pruebas de endpoints y persistencia básica.
- `kanban-board`: pruebas de renderizado por columnas y cambio de estado.
- `task-visual-indicators`: pruebas de estilos/indicadores para prioridad alta y tareas vencidas.

No se incorpora Playwright inicialmente para mantener el alcance pequeño; puede añadirse si una spec futura requiere E2E automatizado.

## Decisiones pendientes

Sin decisiones técnicas pendientes antes de iniciar OpenSpec.
