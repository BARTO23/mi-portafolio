## ADDED Requirements

### Requirement: Astro static site shell
The system SHALL be implemented as an Astro 5 project with `output: 'static'`, TypeScript strict mode, and Tailwind v4 via `@tailwindcss/vite`, producing a fully static build with no server-side runtime dependency.

#### Scenario: Production build succeeds
- **WHEN** `astro build` runs
- **THEN** it completes with zero errors and zero TypeScript errors from `astro check`, emitting a static `dist/` directory

### Requirement: Bilingual routing (es/en)
The system SHALL serve all primary content under both `/es/*` and `/en/*` route prefixes, with the root `/` redirecting to the visitor's preferred locale (falling back to `/es`).

#### Scenario: Root redirect
- **WHEN** a visitor requests `/`
- **THEN** the system redirects to `/es` (or `/en` if the browser's `Accept-Language` prefers English)

#### Scenario: Equivalent content in both locales
- **WHEN** a page exists at `/es/proyectos/<slug>`
- **THEN** an equivalent page exists at `/en/projects/<slug>` with the same structural sections translated

### Requirement: Light and dark theme
The system SHALL support both a light and a dark theme, switchable manually via a persistent toggle, defaulting to the visitor's `prefers-color-scheme`.

#### Scenario: No flash of unstyled theme on reload
- **WHEN** a visitor has previously selected a theme and reloads the page
- **THEN** the correct theme is applied before first paint, with no visible flash of the other theme

#### Scenario: Respects system preference on first visit
- **WHEN** a visitor with no stored preference loads the site and their OS is set to dark mode
- **THEN** the dark theme is applied automatically

### Requirement: Reduced motion compliance
The system SHALL disable all non-essential animation (typing effects, pointer-follow highlights, scroll-driven entrance animations) when the visitor has `prefers-reduced-motion: reduce` set.

#### Scenario: Reduced motion disables animations
- **WHEN** `prefers-reduced-motion: reduce` is active
- **THEN** the hero terminal text renders immediately without a typing animation, and section entrance/pointer-highlight effects do not run
