---
name: Kinetic Logic
colors:
  surface: '#111319'
  surface-dim: '#111319'
  surface-bright: '#373940'
  surface-container-lowest: '#0c0e14'
  surface-container-low: '#191b22'
  surface-container: '#1e1f26'
  surface-container-high: '#282a30'
  surface-container-highest: '#33343b'
  on-surface: '#e2e2eb'
  on-surface-variant: '#c2c6d6'
  inverse-surface: '#e2e2eb'
  inverse-on-surface: '#2e3037'
  outline: '#8c909f'
  outline-variant: '#424754'
  surface-tint: '#adc6ff'
  primary: '#adc6ff'
  on-primary: '#002e6a'
  primary-container: '#4d8eff'
  on-primary-container: '#00285d'
  inverse-primary: '#005ac2'
  secondary: '#d0bcff'
  on-secondary: '#3c0091'
  secondary-container: '#571bc1'
  on-secondary-container: '#c4abff'
  tertiary: '#4edea3'
  on-tertiary: '#003824'
  tertiary-container: '#00a572'
  on-tertiary-container: '#00311f'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#d8e2ff'
  primary-fixed-dim: '#adc6ff'
  on-primary-fixed: '#001a42'
  on-primary-fixed-variant: '#004395'
  secondary-fixed: '#e9ddff'
  secondary-fixed-dim: '#d0bcff'
  on-secondary-fixed: '#23005c'
  on-secondary-fixed-variant: '#5516be'
  tertiary-fixed: '#6ffbbe'
  tertiary-fixed-dim: '#4edea3'
  on-tertiary-fixed: '#002113'
  on-tertiary-fixed-variant: '#005236'
  background: '#111319'
  on-background: '#e2e2eb'
  surface-variant: '#33343b'
typography:
  display-lg:
    fontFamily: Geist
    fontSize: 48px
    fontWeight: '700'
    lineHeight: 56px
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Geist
    fontSize: 32px
    fontWeight: '600'
    lineHeight: 40px
    letterSpacing: -0.01em
  headline-md:
    fontFamily: Geist
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
  body-lg:
    fontFamily: Geist
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
  body-md:
    fontFamily: Geist
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  code-md:
    fontFamily: JetBrains Mono
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 20px
  label-sm:
    fontFamily: JetBrains Mono
    fontSize: 12px
    fontWeight: '500'
    lineHeight: 16px
  headline-lg-mobile:
    fontFamily: Geist
    fontSize: 28px
    fontWeight: '600'
    lineHeight: 36px
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  unit: 4px
  gutter-desktop: 24px
  margin-desktop: 32px
  gutter-mobile: 16px
  margin-mobile: 16px
  container-max: 1440px
---

## Brand & Style

The design system is engineered for a high-performance educational environment, blending the precision of a professional developer tool with the immersive nature of interactive visualization. It targets developers and computer science students who demand a "pro-grade" experience—one that feels like a modern IDE (Integrated Development Environment) rather than a traditional classroom.

The aesthetic follows a **High-End SaaS / Futuristic Developer** style. It prioritizes clarity through high-contrast typography, structural integrity via 1px borders, and a sophisticated dark mode that reduces eye strain during long sessions. Subtle neon glow effects and glassmorphism are used sparingly to highlight active logic states, ensuring that the "educational" aspect feels cutting-edge and premium.

## Colors

The color palette is built on a deep, obsidian foundation to provide maximum contrast for data visualization. 

- **Primary Background (#0F1117):** A deep, cold dark used for the main application canvas.
- **Surface (#1A1D2E):** The primary layer for cards, sidebars, and elevated containers, providing a clear distinction from the background.
- **Accent Blue (#3B82F6):** Used for primary actions, progress indicators, and focus states.
- **Functional Highlights:** 
  - **Amber (#F59E0B):** Specifically reserved for comparison states in algorithms.
  - **Green (#10B981):** Reserved for successful operations or "swap" states.
  - **Purple (#8B5CF6):** Used for "finalized" or "sorted" data elements.

All colors should maintain a high vibrancy to "pop" against the dark surfaces, utilizing subtle outer glows (box-shadows) to simulate a light-emitting display.

## Typography

This design system utilizes a dual-font strategy to balance modern UI aesthetics with technical readability. 

**Geist** is the primary typeface for all interface elements. Its geometric but slightly condensed nature provides a professional, "Vercel-like" aesthetic that excels in dashboard environments. **JetBrains Mono** is utilized for all code blocks, data labels, and monospaced input fields, reinforcing the developer-centric nature of the platform.

Headlines should use tighter letter spacing to maintain a "locked-in" technical feel. Body copy is optimized for legibility against dark backgrounds, using a slightly increased line height to prevent text from feeling cramped.

## Layout & Spacing

The layout is built on a strict **8px grid system**, ensuring mathematical consistency across all components. 

For the main visualization dashboard, a **fluid grid** model is used to maximize the workspace. Sidebars (Code Editor and Control Panel) occupy fixed widths (typically 320px - 400px), while the central visualization canvas expands to fill the remaining viewport.

**Breakpoints:**
- **Desktop (1280px+):** 12-column grid, 24px gutters.
- **Tablet (768px - 1279px):** 8-column grid, sidebars collapse into drawers.
- **Mobile (<768px):** 4-column grid, stacked vertical layout for controls and visualization.

## Elevation & Depth

Depth is conveyed through **Tonal Layering** and **1px Outlines** rather than heavy shadows.

1.  **Level 0 (Background):** #0F1117 - The base of the application.
2.  **Level 1 (Surface):** #1A1D2E - Primary cards and navigation bars. These use a `1px solid rgba(255, 255, 255, 0.1)` border to define their edges.
3.  **Level 2 (Overlays):** Modals and dropdowns use a high-alpha background blur (Glassmorphism) with `backdrop-filter: blur(12px)` and a slightly brighter border (`rgba(255, 255, 255, 0.15)`).

**Shadows:** When used, shadows are "Ambient Glows." Instead of black, they use a low-opacity version of the accent color (e.g., `0 8px 32px rgba(59, 130, 246, 0.15)`) to create a sense of light-emitting technology.

## Shapes

The shape language is "Soft Tech." Elements use a consistent **4px (0.25rem)** border radius for standard components like buttons and input fields. Larger containers like cards or code editors use **8px (0.5rem)**. 

This relatively small radius maintains a sharp, precise, and professional appearance, avoiding the "bubbly" look of consumer apps while remaining more approachable than a strictly sharp-edged brutalist design.

## Components

- **Buttons:** Primary buttons use a solid Accent Blue fill with white text. Secondary buttons are "Ghost" style with a 1px border. Hover states should include a subtle `0 0 12px` glow of the button's primary color.
- **Data Nodes:** Circular or square elements in visualizations must have a `2px` stroke. When a node is "active," the stroke increases in thickness or gains a neon outer glow.
- **Code Editor:** Uses a custom implementation of JetBrains Mono. Line numbers should be dimmed (50% opacity). The current line should have a subtle #1A1D2E highlight.
- **Chips:** Small, monospaced labels for complexity (e.g., O(n log n)). Use high-contrast background fills with 0.25rem rounding.
- **Input Fields:** Darker than the surface color (#0D0F1A) with a 1px border that turns Accent Blue on focus. Use JetBrains Mono for data-entry fields.
- **Scrollbars:** Custom thin scrollbars (`4px`) in #3B82F6 with a transparent track to avoid visual clutter.