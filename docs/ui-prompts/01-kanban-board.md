# Google Stitch Prompt — Kanban Board (Main Screen)

## Contexto de la aplicación

**Nombre**: TaskFlow AI
**Descripción**: Aplicación web de gestión de tareas en formato Kanban. Demo funcional que muestra un flujo AI-driven desde requisitos hasta aplicación funcionando.
**Stack**: React + Vite + TypeScript + Tailwind CSS (frontend), Express + TypeScript (backend), PostgreSQL (base de datos).
**Usuario**: Single-user demo, sin autenticación.

---

## Pantalla a diseñar: Kanban Board — Vista Principal

### Descripción general

Esta es la pantalla principal y única de la aplicación. Muestra un tablero Kanban con tres columnas que representan los estados de las tareas: **TODO**, **IN_PROGRESS** y **DONE**. Los usuarios pueden crear nuevas tareas, ver todas las tareas organizadas por estado, y mover tareas entre columnas mediante drag & drop.

### Elementos requeridos

#### 1. Header / Barra superior
- Logo o nombre de la aplicación "TaskFlow AI" alineado a la izquierda
- Botón "New Task" prominente alineado a la derecha
- Toggle de dark mode / light mode (icono sol/luna)
- Diseño limpio y minimalista

#### 2. Tablero Kanban — Tres columnas
- **Columna 1**: "TODO" — Tareas pendientes
- **Columna 2**: "IN_PROGRESS" — Tareas en progreso
- **Columna 3**: "DONE" — Tareas completadas
- Cada columna debe tener:
  - Header con nombre del estado y contador de tareas (ej: "TODO (3)")
  - Color distintivo sutil en el header o borde superior
  - Área de drop visualmente diferenciada
  - Scroll vertical si hay muchas tareas
  - Estado vacío con mensaje amigable (ej: "No tasks yet. Drag tasks here or create a new one!")

#### 3. Task Cards (dentro de cada columna)
Cada tarjeta de tarea debe mostrar:
- **Título** de la tarea (texto principal, bold)
- **Descripción** truncada (máximo 2 líneas con ellipsis)
- **Indicador de prioridad**: badge o dot de color
  - HIGH: rojo/coral
  - MEDIUM: amarillo/naranja
  - LOW: verde/azul claro
- **Fecha de vencimiento** (si existe):
  - Formato legible (ej: "Dec 15")
  - Si está vencida y no está en DONE: resaltar en rojo con icono de alerta
- **Drag handle** o indicación visual de que es draggable
- **Hover state**: sombra elevada, ligero scale up
- **Dragging state**: opacidad reducida, rotación sutil, sombra pronunciada

#### 4. Indicadores visuales especiales
- Tareas con prioridad HIGH: borde lateral izquierdo destacado en rojo o fondo sutilmente tintado
- Tareas vencidas (no DONE): badge "Overdue" en rojo, texto de fecha en rojo
- Animación sutil al entrar nuevas tareas al tablero

### Requisitos de UX/UI

#### Diseño moderno y fluido
- Estilo glassmorphism o neumorphism sutil en las tarjetas
- Bordes redondeados consistentes (rounded-xl o similar)
- Sombras suaves y modernas
- Espaciado generoso entre elementos
- Tipografía limpia y legible (sans-serif moderna como Inter, SF Pro, o similar)

#### Animaciones y transiciones
- **Drag & drop**: animación fluida al arrastrar, placeholder ghost de la tarjeta en destino
- **Column transitions**: las tarjetas se reorganizan con animación spring o ease-out
- **Hover effects**: elevación de tarjeta, cambio de sombra
- **New task**: animación de entrada (fade in + slide up)
- **Status change**: animación sutil cuando una tarjeta cambia de columna
- **Dark mode toggle**: transición suave entre modos (no instantánea)

#### Dark mode / Light mode
- **Light mode**:
  - Fondo: gris muy claro o blanco con gradiente sutil
  - Columnas: fondo blanco con sombra suave
  - Tarjetas: fondo blanco, bordes ligeros
  - Texto: gris oscuro / negro
  - Acentos de color para prioridad y estados

- **Dark mode**:
  - Fondo: gris oscuro profundo o azul muy oscuro (#0f172a o similar)
  - Columnas: fondo ligeramente más claro que el fondo principal
  - Tarjetas: fondo gris medio con bordes sutiles
  - Texto: blanco / gris claro
  - Acentos de color ajustados para buen contraste en dark mode
  - Sombras más sutiles o reemplazadas por bordes

- El toggle debe ser accesible y persistente (recordar preferencia)

#### Responsive design
- Desktop: tres columnas lado a lado
- Tablet: scroll horizontal o columnas apiladas 2+1
- Mobile: scroll horizontal con snap o columnas completamente apiladas
- Las tarjetas deben mantener legibilidad en todos los tamaños

### Paleta de colores sugerida

#### Light mode
- Primary: #6366f1 (indigo)
- Background: #f8fafc
- Surface: #ffffff
- Text primary: #0f172a
- Text secondary: #64748b
- Priority HIGH: #ef4444 (red)
- Priority MEDIUM: #f59e0b (amber)
- Priority LOW: #10b981 (emerald)
- Overdue: #dc2626 (red intenso)
- Column TODO: #6366f1 (indigo)
- Column IN_PROGRESS: #f59e0b (amber)
- Column DONE: #10b981 (emerald)

#### Dark mode
- Primary: #818cf8 (indigo claro)
- Background: #0f172a
- Surface: #1e293b
- Text primary: #f1f5f9
- Text secondary: #94a3b8
- Priority HIGH: #f87171
- Priority MEDIUM: #fbbf24
- Priority LOW: #34d399
- Overdue: #f87171
- Column TODO: #818cf8
- Column IN_PROGRESS: #fbbf24
- Column DONE: #34d399

### Microinteracciones
- Botón "New Task": hover con scale sutil y cambio de sombra
- Contadores de columna: animación al cambiar número
- Drag ghost: tarjeta semi-transparente que sigue al cursor
- Drop zones: highlight sutil cuando una tarjeta está sobre una columna válida
- Toast o notificación sutil al completar una acción (ej: "Task moved to DONE")

### Estado de carga
- Skeleton loaders para columnas mientras cargan las tareas
- Spinner o animación sutil en el botón después de crear una tarea

### Accesibilidad
- Contraste WCAG AA mínimo
- Estados de foco visibles para navegación por teclado
- ARIA labels para elementos interactivos
- Drag & drop debe tener alternativa por teclado (botones de mover)

---

## Notas para Google Stitch

- Generar componentes modulares y reutilizables
- Usar Tailwind CSS para estilos
- Priorizar animaciones con Framer Motion o CSS transitions nativas
- El diseño debe sentirse profesional pero no enterprise — es una demo
- Mantener simplicidad visual: menos es más
- Las animaciones deben ser sutiles y no distraer del contenido principal
- Incluir variantes para estados: empty, loading, populated, dragging
- Proveer tanto la versión light mode como dark mode side-by-side o como variantes
