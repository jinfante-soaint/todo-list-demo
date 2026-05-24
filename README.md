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


## Getting Started — Servidores locales

### Opción recomendada: Docker Compose

Levanta PostgreSQL, backend y frontend juntos:

```bash
docker compose up
```

En background:

```bash
docker compose up -d
```

Ver logs:

```bash
docker compose logs -f
```

Parar el stack:

```bash
docker compose down
```

Puertos esperados:

| Servicio | URL / puerto |
|---|---|
| Frontend | http://localhost:5173 |
| Backend | http://localhost:3000/api |
| PostgreSQL | localhost:5432 |

Verificación rápida con el stack levantado:

```bash
curl http://localhost:3000/api/tasks
```

Smoke test manual esperado:

1. Abrir http://localhost:5173.
2. Crear una tarea con título, descripción, prioridad y fecha opcional.
3. Verificar que aparece en la columna `TODO`.
4. Moverla a `IN_PROGRESS` o `DONE`.
5. Abrir el detalle, editar campos y guardar.
6. Eliminar la tarea.
7. Refrescar la página y verificar que el estado refleja PostgreSQL.

### Opción alternativa: servidores locales fuera de Docker

### Requisitos previos

- Node.js ≥ 18
- PostgreSQL ≥ 14 corriendo en `localhost:5432`
- Base de datos `taskflow` creada (ver `docs/architecture.md` y sección PostgreSQL más abajo)

### Base de datos

```bash
# Entrar a psql como superuser (postgres)
docker compose exec postgres psql -U postgres

# Dentro de psql, crear la base si no existe:
CREATE DATABASE taskflow;

# Salir
\q
```

### Backend

```bash
cd backend
cp .env.example .env          # ajusta credenciales PostgreSQL si es necesario
npm install
npm run dev                   # escucha en http://localhost:3000
```

El backend expone `GET /api/tasks` y otros endpoints bajo `/api`.

### Frontend

```bash
cd frontend
cp .env.example .env           # verifica que VITE_API_BASE_URL apunte al backend
npm install
npm run dev                   # escucha en http://localhost:5173
```

### Verificación rápida

```bash
# Backend
curl http://localhost:3000/api/tasks

# Frontend → abrir http://localhost:5173/ en el navegador
```

---

## Troubleshooting — Caché de Vite / PostCSS

> **Síntoma**: En el navegador aparece el error
> ```
> [plugin:vite:css] [postcss] src/index.css: The bg-background class does not exist
> ```

Esta advertencia se produce cuando el servidor de desarrollo de Vite está ejecutándose con una **caché de compilación obsoleta** (por ejemplo, después de modificar `tailwind.config.js`, `index.css` o los design tokens). No es un error de código — el CSS es correcto, pero Vite reutilizó artefactos de compilación previos que no incluyen las clases nuevas.

### Solución

```bash
# 1. Matar el servidor Vite (Ctrl+C o kill del proceso)
pkill -f "vite"

# 2. Limpiar la caché de Vite
rm -rf node_modules/.vite dist/

# 3. Reiniciar el servidor
cd frontend
npm run dev
```

Con eso, PostCSS/Tailwind recompilan el CSS desde cero y la advertencia desaparece.
