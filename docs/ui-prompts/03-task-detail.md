# Google Stitch Prompt — Task Detail View

## Contexto de la aplicación

**Nombre**: TaskFlow AI
**Descripción**: Aplicación web de gestión de tareas en formato Kanban. Demo funcional que muestra un flujo AI-driven desde requisitos hasta aplicación funcionando.
**Stack**: React + Vite + TypeScript + Tailwind CSS (frontend), Express + TypeScript (backend), PostgreSQL (base de datos).
**Usuario**: Single-user demo, sin autenticación.

---

## Pantalla a diseñar: Task Detail — Vista Detallada de Tarea

### Descripción general

Una vista lateral (slide-over panel) o modal expandido que muestra toda la información de una tarea individual cuando el usuario hace clic en una tarjeta del Kanban board. Permite ver detalles completos, editar rápidamente y cambiar el estado de la tarea sin arrastrar.

### Comportamiento

- Se abre al hacer clic en una tarjeta del board
- Muestra toda la información de la tarea de forma clara y organizada
- Permite editar campos inline o mediante un modo edición
- Permite cambiar el estado de la tarea con botones o selector
- Se cierra con botón X, clic fuera, o tecla Escape
- Al cerrar, el board se actualiza con cualquier cambio

### Elementos de la vista

#### 1. Header del panel
- **Status badge**: grande y prominente en la parte superior
  - TODO: badge indigo
  - IN_PROGRESS: badge amber
  - DONE: badge emerald con check icon
- **Botón de cierre** (X) en la esquina superior derecha
- **Botón de edición** (lápiz) para toggle entre vista y edición
- Línea divisoria sutil debajo

#### 2. Contenido principal — Modo Vista

##### Title
- Texto grande, bold, prominente
- Ocupa el ancho disponible
- Sin truncamiento (a diferencia de la tarjeta del board)

##### Description
- Texto completo de la descripción
- Formato de texto simple, respetando saltos de línea
- Color de texto secundario para mejor jerarquía visual

##### Metadata section — Grid de información
Organizado en secciones o grid con iconos:

- **Priority**:
  - Icono + texto + badge de color
  - HIGH: rojo con flecha arriba
  - MEDIUM: amarillo con guión
  - LOW: verde con flecha abajo

- **Due date**:
  - Icono de calendario + fecha formateada
  - Si está vencida: texto en rojo con badge "Overdue"
  - Si no hay fecha: "No due date" en texto secundario

- **Created**:
  - Icono de reloj + fecha de creación
  - Formato relativo (ej: "2 days ago") o absoluto (ej: "Dec 10, 2024")

- **Last updated**:
  - Icono de edición + fecha de última actualización
  - Mismo formato que Created

##### Status change section
- Label: "Move to"
- Botones de estado disponibles:
  - Si está en TODO: botones "In Progress" y "Done"
  - Si está en IN_PROGRESS: botones "Todo" y "Done"
  - Si está en DONE: botón "Todo"
- Estilo de botones: outline con color del estado destino
- Hover: fondo sutil del color del estado
- Al hacer clic: confirmación sutil o acción directa con undo toast

#### 3. Contenido principal — Modo Edición

Cuando el usuario activa el modo edición:

- **Title**: se convierte en input editable
- **Description**: se convierte en textarea editable
- **Priority**: segmented control clickeable (igual que en el formulario de creación)
- **Due date**: date picker clickeable
- **Botones de acción**:
  - "Save": estilo primario, guarda cambios
  - "Cancel": estilo secundario, descarta cambios y vuelve a modo vista

#### 4. Footer del panel
- Botón "Delete Task" en rojo (estilo danger, ghost o con icono de basura)
- Confirmación antes de eliminar (modal pequeño o inline confirmation)
- Posición: esquina inferior izquierda o separado del contenido principal

### Requisitos de UX/UI

#### Diseño del panel

##### Opción A: Slide-over panel (recomendado)
- **Posición**: se desliza desde la derecha
- **Ancho**: 
  - Desktop: 400-450px
  - Mobile: full-width
- **Altura**: 100% del viewport
- **Backdrop**: overlay semi-transparente en el área restante
- **Sombra**: sombra lateral para profundidad
- **Animación de entrada**: slide desde derecha con ease-out, 300ms
- **Animación de salida**: slide hacia derecha, 250ms

##### Opción B: Modal expandido
- **Posición**: centrado
- **Tamaño**: 
  - Desktop: max-width 600px
  - Mobile: casi full-screen
- **Animación**: scale up + fade in, similar al formulario pero más grande

#### Jerarquía visual
1. Status badge (lo primero que se ve)
2. Title (más grande, más prominente)
3. Description (texto secundario pero legible)
4. Metadata (organizado en grid, iconos + texto)
5. Status change buttons (acción principal)
6. Delete button (separado, estilo danger)

#### Espaciado
- Padding generoso interno (p-6 o similar)
- Gap consistente entre secciones
- Metadata en grid de 2 columnas en desktop, 1 columna en mobile
- Secciones separadas por líneas divisorias sutiles o espacio

#### Estados visuales
- **Default**: vista normal de la tarea
- **Editing**: inputs activos, botones save/cancel visibles
- **Loading**: skeleton loaders mientras carga la tarea
- **Overdue**: badges y textos en rojo
- **Deleting**: confirmación modal inline

### Dark mode / Light mode

#### Light mode
- Panel background: #ffffff
- Backdrop: rgba(0, 0, 0, 0.4)
- Section dividers: #e2e8f0
- Metadata labels: #64748b
- Metadata values: #0f172a
- Description text: #334155
- Edit mode input background: #f8fafc
- Edit mode input border: #cbd5e1
- Edit mode input focus border: #6366f1
- Delete button text: #dc2626
- Delete button hover background: #fef2f2

#### Dark mode
- Panel background: #1e293b
- Backdrop: rgba(0, 0, 0, 0.6)
- Section dividers: #334155
- Metadata labels: #94a3b8
- Metadata values: #f1f5f9
- Description text: #cbd5e1
- Edit mode input background: #0f172a
- Edit mode input border: #475569
- Edit mode input focus border: #818cf8
- Delete button text: #f87171
- Delete button hover background: rgba(248, 113, 113, 0.1)

### Microinteracciones
- **Panel entrance**: slide suave con easing natural
- **Status change**: badge se transforma con animación de color
- **Edit mode toggle**: transición suave entre texto e inputs
- **Save success**: flash verde sutil o toast de confirmación
- **Delete confirmation**: fade in del modal de confirmación
- **Hover en metadata**: highlight sutil de la fila
- **Focus en inputs**: ring de color primario

### Responsive design
- Desktop: panel lateral de 400-450px
- Tablet: panel lateral más estrecho o modal centrado
- Mobile: 
  - Full-screen panel deslizable desde abajo (bottom sheet)
  - O panel lateral full-width
  - Touch targets mínimos de 44px
  - Metadata en columna única

### Accesibilidad
- Focus trap dentro del panel
- Return focus al cerrar
- ARIA roles: dialog o complementary
- Labels asociados con inputs en modo edición
- Navegación por teclado completa
- Contraste WCAG AA mínimo
- Estados anunciados por screen readers
- Status change buttons con aria-label descriptivo

---

## Notas para Google Stitch

- El panel debe sentirse como una extensión natural del board, no una interrupción
- Priorizar la legibilidad y claridad de la información
- El modo edición debe ser rápido de activar y usar
- Los status change buttons deben ser la acción más prominente después de ver la info
- Incluir estados: loading, default, editing, deleting, empty
- Proveer variantes light mode y dark mode
- Las animaciones deben ser fluidas pero no lentas
- Considerar la posibilidad de navegación entre tareas (prev/next) como futura mejora
- El diseño debe mantener coherencia visual con el Kanban board y el formulario de creación
