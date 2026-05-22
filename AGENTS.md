# AGENTS.md

## Objetivo del proyecto

Construir una demo funcional pequeña llamada `TaskFlow AI`.

El objetivo es demostrar un flujo AI-driven:

```text
Requirements -> OpenSpec -> Running Application
```

La aplicación será un tablero Kanban simple para gestión de tareas, con frontend y backend separados y persistencia en PostgreSQL.

---

## Orden de lectura obligatorio

Antes de proponer specs o escribir código, revisar en este orden:

1. `docs/req.md` — requisitos funcionales.
2. `docs/architecture.md` — decisiones técnicas.
3. `docs/designs` - interfaces gráficas a implementar.
3. `spec-todo.md` — índice y estado de specs/cambios.
4. `TODO.md` — temas fuera de alcance o diferidos.

Opcionalmente, revisar `docs/ai-skills.md` cuando se quiera usar skills externas para validar ideas antes de crear cambios OpenSpec.

---

## Comandos útiles

```bash
# Levantar todo
docker compose up

# Levantar en background
docker compose up -d

# Ver logs
docker compose logs -f

# Parar todo
docker compose down

# Frontend dev, si se corre fuera de Docker
cd frontend && npm run dev

# Backend dev, si se corre fuera de Docker
cd backend && npm run dev
```

## Verificación local esperada

- Frontend: http://localhost:5173
- Backend: `curl http://localhost:3000/api/tasks`
- PostgreSQL: `docker compose exec postgres psql -U postgres -d taskflow`

---

## Principios obligatorios

- Mantener el alcance pequeño.
- Priorizar simplicidad sobre arquitectura enterprise.
- Evitar sobreingeniería.
- Implementar únicamente funcionalidades definidas en specs.
- Preferir implementaciones directas y fáciles de demostrar.
- Minimizar dependencias innecesarias.
- No escribir código de aplicación sin spec previa.
- No refactorizar partes no relacionadas.
- Aplicar TDD ligero: escribir pruebas desde la spec antes de implementar cuando sea posible.
- Se usará OpenSpec. Su repo https://github.com/fission-ai/openspec e informacion conceptual importante https://github.com/Fission-AI/OpenSpec/blob/main/docs/concepts.md

---

## Convenciones esenciales

- Usar TypeScript en frontend y backend.
- Usar nombres en inglés para código y entidades.
- Usar PascalCase para componentes React.
- Usar camelCase para variables y funciones.
- Usar kebab-case para cambios/specs.
- Exponer endpoints backend bajo `/api`.
- Usar PostgreSQL como persistencia principal.
- No usar `localStorage` como persistencia principal.

Las decisiones técnicas detalladas viven en `docs/architecture.md`.

---

## Workflow obligatorio

### Antes de implementar

1. Leer los documentos del orden obligatorio.
2. Crear o actualizar el cambio/spec correspondiente en OpenSpec.
3. Registrar el cambio en `spec-todo.md`.
4. Identificar impacto técnico.
5. Definir pruebas esperadas a partir de los criterios de aceptación.
6. Registrar en `TODO.md` temas fuera del alcance pactado o diferidos.

### Durante la implementación

- Escribir primero las pruebas relevantes de la spec.
- Implementar solo lo definido en specs.
- Mantener frontend, backend y Docker Compose funcionando.
- No introducir dependencias nuevas sin justificación explícita.
- Actualizar `spec-todo.md` cuando cambie el estado de una spec.
- Registrar en `TODO.md` cualquier alcance detectado pero no implementado.

---

## Definition of Ready

Una spec está lista para implementación cuando:

- Existe como cambio/spec.
- Está registrada en `spec-todo.md`.
- Tiene comportamiento esperado y criterios de aceptación.
- Tiene impacto técnico identificado.
- Tiene estrategia de pruebas definida.
- No contradice `docs/req.md` ni el alcance de la demo.

## Definition of Done

Una spec se considera terminada cuando:

- Está implementada según sus criterios de aceptación.
- Tiene pruebas relevantes pasando.
- Se puede ejecutar localmente.
- Frontend, backend y PostgreSQL siguen funcionando mediante Docker Compose.
- `spec-todo.md` refleja su estado real.
- Lo no implementado o diferido queda documentado en `TODO.md`.

---

## Fuera de alcance

- Registro de usuarios.
- Roles complejos.
- WebSockets.
- Microservicios.
- CI/CD.
- Arquitectura distribuida.
- Integraciones externas.
- Auditoría avanzada.
- Testing enterprise.

## Agent skills

Issue tracker: Local markdown files (TODO.md, spec-todo.md)
Triage labels: pending, in-progress, done, deferred
Domain docs: docs/req.md, docs/architecture.md, docs/designs/
