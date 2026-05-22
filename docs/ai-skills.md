# AI Skills — Instalación recomendada

Este proyecto puede usar skills externas para mejorar la fase de definición antes de crear cambios OpenSpec.

Repositorio recomendado:

- https://github.com/mattpocock/skills

Skills de interés:

### Para debugging y resolución de bugs

- `/diagnose` — Loop disciplinado para bugs difíciles: Reproduce → Minimiza → Hipótesis → Instrumenta → Fix → Regresión.
- `/tdd` — Test-driven development con enfoque red-green-refactor para arreglar bugs con pruebas.
- `/improve-codebase-architecture` — Encuentra oportunidades de refactoring que previenen bugs futuros.
- `/zoom-out` — Da contexto amplio sobre secciones de código para entender bugs en el sistema mayor.

### Para definición y validación de specs

- `/grill-me` — Entrevista rigurosa para validar una idea o plan antes de convertirlo en spec.
- `/grill-with-docs` — Igual que `/grill-me`, pero contrasta con documentación del proyecto y consolida lenguaje de dominio.

## Cuándo usarlas

Usar estas skills **antes de crear o modificar cambios OpenSpec**, especialmente cuando:

- una idea todavía está ambigua;
- hay decisiones de producto o arquitectura sin cerrar;
- se quiere validar si una spec es suficientemente pequeña;
- se quiere reducir riesgo de malentendidos antes de implementar.

Para este proyecto:

- usar `/grill-me` para discusiones generales o no relacionadas con código;
- usar `/grill-with-docs` para decisiones que deban alinearse con `docs/req.md`, `docs/architecture.md`, `spec-todo.md` o futuros ADRs.

## Instalación con `skills.sh`

Instalación interactiva desde el repositorio completo:

```bash
npx skills@latest add mattpocock/skills
```

Durante la selección, escoger:

- `diagnose`
- `tdd`
- `improve-codebase-architecture`
- `zoom-out`
- `grill-me`
- `grill-with-docs`

Instalación directa por skill:

```bash
npx skills@latest add https://github.com/mattpocock/skills --skill grill-me
npx skills@latest add https://github.com/mattpocock/skills --skill grill-with-docs
npx skills@latest add https://github.com/mattpocock/skills --skill diagnose
npx skills@latest add https://github.com/mattpocock/skills --skill tdd
npx skills@latest add https://github.com/mattpocock/skills --skill improve-codebase-architecture
npx skills@latest add https://github.com/mattpocock/skills --skill zoom-out
```

Después de instalar, reiniciar el agente/CLI para que detecte las nuevas skills.


## Compatibilidad con este proyecto

`/grill-with-docs` busca documentos como:

```text
CONTEXT.md
docs/adr/
```

Este proyecto todavía no usa esos ficheros. Por ahora, al usar la skill, indicar al agente que tome como contexto principal:

- `docs/req.md`
- `docs/architecture.md`
- `spec-todo.md`
- `TODO.md`

Si empiezan a aparecer decisiones arquitectónicas importantes durante el desarrollo, crear ADRs en:

```text
docs/adr/
```

Solo crear `CONTEXT.md` si realmente aporta un glosario o lenguaje de dominio estable que no encaje en los documentos existentes.
