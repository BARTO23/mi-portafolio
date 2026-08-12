## ADDED Requirements

### Requirement: Layered liquid glass material
The system SHALL render surface panels (hero terminal, project cards, timeline, skill panel, contact panel) using a material composed of five stacked layers: edge refraction (`backdrop-filter: blur() saturate()`), a conic specular highlight border, an internal depth shadow (light top / dark bottom inset), an adaptive OKLCH tint, and a progressive SVG displacement filter.

#### Scenario: Full material renders in a browser supporting SVG displacement
- **WHEN** the site loads in a browser where `@supports (backdrop-filter: url(#x))` evaluates true
- **THEN** the glass panel renders all five layers, including the SVG displacement refraction

#### Scenario: Graceful degradation without SVG displacement support
- **WHEN** the site loads in a browser where SVG displacement in `backdrop-filter` is unsupported (e.g. Safari)
- **THEN** the glass panel still renders refraction, specular highlight, internal shadow, and adaptive tint — with no visibly degraded fallback compared to supporting browsers

### Requirement: Adaptive theming of the glass tint
The glass tint SHALL be derived from a single OKLCH base token per theme, so that switching between light and dark themes updates the tint without desaturation artifacts.

#### Scenario: Tint updates on theme switch
- **WHEN** the visitor switches from dark to light theme
- **THEN** the glass tint recalculates using the light theme's OKLCH token, without visible color banding or desaturation

### Requirement: Pointer-following specular highlight
On pointer-capable devices, glass panels SHALL track pointer position and adjust the specular highlight gradient accordingly, updated via `requestAnimationFrame`.

#### Scenario: Highlight follows pointer
- **WHEN** a visitor moves the pointer over a glass panel
- **THEN** the specular highlight gradient's origin shifts toward the pointer position in real time

#### Scenario: No pointer tracking on touch-only devices
- **WHEN** the site is loaded on a touch-only device with no pointer events
- **THEN** the glass panel renders a static specular highlight without attempting pointer tracking

### Requirement: Self-hosted typography
The system SHALL self-host JetBrains Mono and Inter via `@fontsource-variable` packages with `font-display: swap` and preloaded critical weights, with no runtime request to a third-party font CDN.

#### Scenario: No external font requests
- **WHEN** the network requests made during page load are inspected
- **THEN** no request is made to `fonts.googleapis.com` or `fonts.gstatic.com`
