# TaskFlow AI

Demo funcional pequeña para demostrar un flujo AI-driven:

```text
Requirements -> OpenSpec -> OpenCode -> Running Application
```

La aplicación será un tablero Kanban simple para gestionar tareas, con frontend y backend separados y persistencia en PostgreSQL.

## Stack previsto

- Frontend: React + Vite + TypeScript + Tailwind CSS
- Backend: Express + TypeScript
- Base de datos: PostgreSQL
- Infraestructura local: Docker Compose

## Documentación principal

- `docs/req.md` — requisitos funcionales.
- `docs/architecture.md` — decisiones técnicas.
- `AGENTS.md` — reglas de trabajo para agentes IA.
- `spec-todo.md` — índice maestro de specs/cambios.
- `TODO.md` — temas fuera de alcance o diferidos.
- `docs/ai-skills.md` — skills externas recomendadas para definición previa.

## OpenSpec

El proyecto usará OpenSpec como fuente formal de specs/cambios.

Cuando se inicie el flujo de especificaciones:

```bash
openspec init --tools codex,opencode
```

Las rutas registradas en `spec-todo.md` son previstas hasta que OpenSpec sea inicializado y los cambios sean creados.

## Testing

El proyecto seguirá TDD ligero por spec: las pruebas relevantes se derivan de los criterios de aceptación antes de implementar.

La estrategia de pruebas está definida en `docs/architecture.md`.


## Backend local setup

The backend lives in `backend/`. Copy `backend/.env.example` to `backend/.env` and adjust PostgreSQL settings if needed.

```bash
cd backend
npm install
npm run build
npm test
```
