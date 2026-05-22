# Google Stitch Prompt — Create/Edit Task Form

## Contexto de la aplicación

**Nombre**: TaskFlow AI
**Descripción**: Aplicación web de gestión de tareas en formato Kanban. Demo funcional que muestra un flujo AI-driven desde requisitos hasta aplicación funcionando.
**Stack**: React + Vite + TypeScript + Tailwind CSS (frontend), Express + TypeScript (backend), PostgreSQL (base de datos).
**Usuario**: Single-user demo, sin autenticación.

---

## Pantalla a diseñar: Create/Edit Task — Formulario Modal

### Descripción general

Un formulario modal que se abre sobre el Kanban board cuando el usuario hace clic en "New Task" o en una tarea existente para editarla. El formulario permite crear nuevas tareas o modificar tareas existentes con campos para título, descripción, prioridad y fecha de vencimiento.

### Comportamiento

- **Create mode**: Se abre vacío, botón principal dice "Create Task"
- **Edit mode**: Se abre con datos pre-rellenados, botón principal dice "Save Changes"
- El modal se cierra con:
  - Botón "Cancel"
  - Botón X en la esquina superior derecha
  - Clic fuera del modal (backdrop)
  - Tecla Escape
- Al guardar, el modal se cierra con animación y la tarea aparece/actualiza en el board

### Elementos del formulario

#### 1. Header del modal
- Título contextual: "New Task" o "Edit Task"
- Botón de cierre (X) en la esquina superior derecha
- Línea divisoria sutil debajo del header

#### 2. Campos del formulario

##### Title (obligatorio)
- Label: "Title"
- Input type: text
- Placeholder: "What needs to be done?"
- Máximo 255 caracteres
- Contador de caracteres opcional (ej: "42/255")
- Validación: campo requerido, mostrar error inline si está vacío
- Auto-focus al abrir el modal

##### Description (obligatorio)
- Label: "Description"
- Input type: textarea
- Placeholder: "Add some details..."
- Obligatorio: mostrar error inline si está vacío
- Altura inicial: 3-4 líneas
- Auto-expandible hasta máximo 6-8 líneas
- Sin límite estricto visible, pero backend limita a TEXT

##### Priority (obligatorio)
- Label: "Priority"
- Input type: segmented control o radio buttons estilizados
- Opciones: LOW, MEDIUM, HIGH
- Default: MEDIUM
- Cada opción con:
  - Icono representativo (flecha abajo, guión, flecha arriba)
  - Color distintivo:
    - LOW: verde
    - MEDIUM: amarillo/naranja
    - HIGH: rojo
  - Estado seleccionado: fondo sólido con color, texto blanco
  - Estado no seleccionado: fondo transparente, borde sutil
- Layout: horizontal en desktop, vertical en mobile si es necesario

##### Due Date (opcional)
- Label: "Due date"
- Input type: date picker
- Placeholder: "Select a date"
- Icono de calendario a la izquierda
- Date picker nativo o custom:
  - Si custom: diseño limpio, navegación por meses, highlight de hoy
  - Permitir seleccionar fechas pasadas (para tareas ya vencidas)
- Opción de limpiar fecha seleccionada (icono X dentro del input)

#### 3. Footer del modal
- Botón "Cancel": estilo secundario (ghost o outline)
- Botón principal: "Create Task" o "Save Changes"
  - Estilo primario con color indigo
  - Disabled state si el título está vacío
  - Loading state con spinner si la petición está en progreso
- Layout: alineados a la derecha con gap entre ellos

### Requisitos de UX/UI

#### Diseño del modal
- **Tamaño**: 
  - Desktop: max-width ~500px, centrado horizontal y verticalmente
  - Mobile: full-width con margen lateral pequeño, posicionado en bottom sheet o centrado
- **Backdrop**: overlay oscuro semi-transparente (60% opacidad en light, 70% en dark)
- **Bordes**: redondeados (rounded-2xl o similar)
- **Sombra**: sombra pronunciada para elevar sobre el contenido
- **Animación de entrada**: 
  - Fade in del backdrop
  - Scale up + fade in del contenido del modal
  - Duración: 200-300ms, easing: ease-out
- **Animación de salida**: inversa a la entrada

#### Campos del formulario
- Labels: texto pequeño, color secundario, encima del input
- Inputs: 
  - Borde sutil en estado normal
  - Borde de color primario en foco
  - Borde rojo en estado de error
  - Background ligeramente diferente en hover
- Espaciado entre campos: consistente (gap-4 o gap-6)
- Agrupación visual opcional con líneas divisorias sutiles

#### Validación y errores
- Validación en tiempo real después del primer blur
- Mensajes de error inline debajo del campo afectado
- Icono de alerta junto al mensaje de error
- Color rojo para estados de error
- No bloquear el formulario, solo indicar el problema

#### Estados del formulario
- **Default**: formulario vacío o pre-rellenado
- **Foco**: input activo con borde de color primario y shadow ring
- **Error**: borde rojo, mensaje de error visible
- **Loading**: botón principal con spinner, inputs disabled
- **Success**: animación de cierre del modal

### Dark mode / Light mode

#### Light mode
- Modal background: #ffffff
- Backdrop: rgba(0, 0, 0, 0.5)
- Input background: #f8fafc
- Input border: #e2e8f0
- Input focus border: #6366f1
- Label text: #64748b
- Input text: #0f172a
- Error text: #dc2626
- Primary button: #6366f1 con texto blanco
- Secondary button: transparente con borde #cbd5e1

#### Dark mode
- Modal background: #1e293b
- Backdrop: rgba(0, 0, 0, 0.7)
- Input background: #0f172a
- Input border: #334155
- Input focus border: #818cf8
- Label text: #94a3b8
- Input text: #f1f5f9
- Error text: #f87171
- Primary button: #818cf8 con texto #0f172a
- Secondary button: transparente con borde #475569

### Microinteracciones
- **Focus ring**: anillo sutil de color primario alrededor del input activo
- **Priority selection**: animación de transición al cambiar entre opciones
- **Date picker**: highlight suave al pasar sobre fechas
- **Button hover**: scale sutil (1.02) y cambio de sombra
- **Error appearance**: shake sutil del campo con error
- **Modal entrance**: spring animation para sensación natural

### Responsive design
- Desktop: modal centrado, campos en layout vertical
- Tablet: similar a desktop con ajustes de tamaño
- Mobile: 
  - Opción A: modal full-screen con header sticky
  - Opción B: bottom sheet deslizable desde abajo
  - Inputs con tamaño táctil adecuado (mínimo 44px de altura)
  - Botones más grandes y espaciados

### Accesibilidad
- Focus trap dentro del modal
- Return focus al elemento que abrió el modal al cerrar
- ARIA roles: dialog, aria-labelledby apuntando al título
- Labels asociados correctamente con inputs (htmlFor/id)
- Navegación por teclado completa (Tab, Shift+Tab, Escape)
- Contraste WCAG AA mínimo en todos los estados
- Mensajes de error anunciados por screen readers (aria-live)

---

## Notas para Google Stitch

- El modal debe sentirse ligero y rápido, no pesado
- Priorizar la experiencia de creación rápida de tareas
- Los campos obligatorios deben estar claramente marcados (asterisco o texto)
- La prioridad por defecto es MEDIUM para reducir fricción
- El formulario debe ser usable principalmente con teclado
- Incluir estados: default, loading, success, error
- Proveer variantes light mode y dark mode
- Las animaciones deben ser sutiles y no entorpecer el flujo
- Considerar un "quick add" mode futuro (solo título) pero no es prioridad ahora
