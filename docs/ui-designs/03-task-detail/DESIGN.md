---
name: TaskFlow AI
colors:
  surface: '#f8f9ff'
  surface-dim: '#cbdbf5'
  surface-bright: '#f8f9ff'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#eff4ff'
  surface-container: '#e5eeff'
  surface-container-high: '#dce9ff'
  surface-container-highest: '#d3e4fe'
  on-surface: '#0b1c30'
  on-surface-variant: '#464554'
  inverse-surface: '#213145'
  inverse-on-surface: '#eaf1ff'
  outline: '#767586'
  outline-variant: '#c7c4d7'
  surface-tint: '#494bd6'
  primary: '#4648d4'
  on-primary: '#ffffff'
  primary-container: '#6063ee'
  on-primary-container: '#fffbff'
  inverse-primary: '#c0c1ff'
  secondary: '#4953bc'
  on-secondary: '#ffffff'
  secondary-container: '#8792fe'
  on-secondary-container: '#17228f'
  tertiary: '#904900'
  on-tertiary: '#ffffff'
  tertiary-container: '#b55d00'
  on-tertiary-container: '#fffbff'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#e1e0ff'
  primary-fixed-dim: '#c0c1ff'
  on-primary-fixed: '#07006c'
  on-primary-fixed-variant: '#2f2ebe'
  secondary-fixed: '#e0e0ff'
  secondary-fixed-dim: '#bdc2ff'
  on-secondary-fixed: '#000767'
  on-secondary-fixed-variant: '#2f3aa3'
  tertiary-fixed: '#ffdcc5'
  tertiary-fixed-dim: '#ffb783'
  on-tertiary-fixed: '#301400'
  on-tertiary-fixed-variant: '#703700'
  background: '#f8f9ff'
  on-background: '#0b1c30'
  surface-variant: '#d3e4fe'
typography:
  display:
    fontFamily: Inter
    fontSize: 48px
    fontWeight: '700'
    lineHeight: '1.2'
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Inter
    fontSize: 32px
    fontWeight: '600'
    lineHeight: '1.25'
    letterSpacing: -0.01em
  headline-lg-mobile:
    fontFamily: Inter
    fontSize: 24px
    fontWeight: '600'
    lineHeight: '1.3'
  headline-md:
    fontFamily: Inter
    fontSize: 24px
    fontWeight: '600'
    lineHeight: '1.4'
  body-lg:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '400'
    lineHeight: '1.6'
  body-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.5'
  body-sm:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '400'
    lineHeight: '1.5'
  label-md:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '600'
    lineHeight: '1'
    letterSpacing: 0.05em
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  container-padding: 2rem
  column-gutter: 1.5rem
  card-gap: 1rem
  stack-sm: 0.5rem
  stack-md: 1rem
  stack-lg: 1.5rem
---

## Brand & Style
The design system focuses on a high-productivity, professional environment that maintains an approachable "demo-ready" aesthetic. It utilizes a **Corporate Modern** foundation infused with **Soft Glassmorphism**. The goal is to evoke a sense of focused calm and technical precision.

The interface prioritizes clarity through generous whitespace and a sophisticated layering system. Elements feel physical yet light, using subtle neomorphic transitions (inner shadows on active states) and glassmorphic overlays to represent depth and focus without overwhelming the user with heavy textures.

## Colors
The palette is anchored by a vibrant Indigo primary, symbolizing intelligence and flow. 

- **Light Mode:** Uses a subtle gradient background starting from `#f8fafc` to provide a clean canvas. Surfaces are pure white or semi-transparent glass to ensure readability.
- **Dark Mode:** Shifts to a deep `#0f172a` midnight blue. Surfaces utilize `#1e293b` to maintain a soft contrast that reduces eye strain during long working sessions.
- **Semantic Colors:** Priority levels use a "Traffic Light" system—Red for High, Amber for Medium, and Emerald for Low—refined with sufficient saturation to remain accessible against both light and dark backgrounds.

## Typography
The design system exclusively uses **Inter** for its exceptional legibility and neutral, modern tone. 

The type hierarchy is structured to support complex data density found in Kanban boards. We use tight letter-spacing on larger headings to maintain a "locked-in" professional feel, while body text retains standard spacing for maximum readability. Labels are frequently used for task metadata and status badges, appearing in uppercase with slight tracking to differentiate them from actionable text elements.

## Layout & Spacing
The layout follows a **Fluid Grid** model with a specific focus on horizontal overflow for the Kanban board experience. 

- **The Kanban Board:** Uses a 12-column logic but allows columns to have a minimum width of 320px, triggering a horizontal scroll on smaller viewports.
- **Margins:** Desktop views utilize a 32px (2rem) safe area, scaling down to 16px on mobile. 
- **Gaps:** A 24px (1.5rem) gutter between columns ensures that distinct workflow stages are clearly separated, while 16px gaps between cards within columns keep the vertical stack feeling cohesive but distinct.

## Elevation & Depth
Depth is communicated through **Tonal Layering** and **Ambient Shadows**.

1.  **Level 0 (Background):** Base color with a very soft radial gradient.
2.  **Level 1 (Columns):** Subtle translucent fill (Glassmorphism) with a 1px border.
3.  **Level 2 (Cards):** Soft, diffused shadows (0px 4px 20px rgba(0,0,0,0.05)) to suggest they are draggable objects floating above the columns.
4.  **Level 3 (Modals/Toasts):** Heavy diffusion and a slight backdrop-blur (12px) to focus user attention.

Interactive elements use a "pressed" neomorphic effect on click, where shadows move from outer to inner to simulate physical depression.

## Shapes
The shape language is friendly and approachable, using **Rounded-XL (12px)** as the default radius for cards and input fields. For larger layout containers like Kanban columns, **Rounded-2XL (16px)** is preferred to create a soft, nested aesthetic. Buttons and chips use a higher degree of rounding (fully pill-shaped in some contexts) to clearly signal interactivity.

## Components

### Kanban Columns
Headers should have a subtle 2px bottom border matching the "Stage" color (e.g., Blue for 'In Progress'). Backgrounds use a semi-transparent glass effect (Backdrop-filter: blur(8px)).

### Task Cards
Cards are the core unit. They feature a white surface (light mode) or deep navy (dark mode) with a 1px subtle border. High-priority tasks should include a 4px vertical "accent stripe" on the left edge.

### Buttons & Toggles
- **Primary "New Task":** Floating or prominent Indigo button. On hover, apply a `scale(1.05)` transform and increase shadow spread.
- **Toggles:** Use a fluid, pill-shaped track. The thumb should have a subtle shadow to appear "raised."

### Feedback & Status
- **Toast Notifications:** Positioned bottom-right, using a glassmorphic background and a thick left-accent bar indicating the message type (Success/Error).
- **Skeleton Loaders:** Use a shimmering "pulse" animation across light gray gradients to maintain the sense of flow while data is fetching.
- **Priority Chips:** Small, low-contrast background with high-contrast text (e.g., Light Red BG with Deep Red Text) for readability without visual clutter.