## 1. Repo y andamiaje

- [x] 1.1 `git init` en la raíz del proyecto; commit inicial con `protafolio.html` tal cual (preserva el estado pre-migración en el historial).
- [x] 1.2 Mover `protafolio.html` a `legacy/protafolio.html`.
- [x] 1.3 Scaffold Astro 5 + TypeScript strict (`npm create astro@latest -- --template minimal --typescript strict`). Nota: la última versión estable instalada fue Astro 7.
- [x] 1.4 Instalar y configurar Tailwind v4 vía `@tailwindcss/vite` (no la integración legacy).
- [x] 1.5 Instalar `@astrojs/sitemap`, `@astrojs/mdx`, `zod`, `@fontsource-variable/inter`, `@fontsource-variable/jetbrains-mono`.
- [x] 1.6 Configurar `astro.config.mjs`: `output: 'static'`, `site: 'https://juantobar.dev'` (placeholder documentado), integración de sitemap, i18n (`locales: ['es','en']`, `defaultLocale: 'es'`).
- [x] 1.7 Añadir bloque `context:` a `openspec/config.yaml` con el stack (Astro 7, Tailwind v4, TypeScript strict, zod) para que futuros artefactos lo hereden.

## 2. Modelo de contenido

- [x] 2.1 Definir `src/content.config.ts` (ruta Astro 7; ver nota) con schema zod para `projects` (title, slug, badge, description es/en, tags, repoUrl opcional, resultado/métrica opcional) y `experience` (fechas, rol, org, descripción es/en, bullets). Nota: Astro 7 usa `src/content.config.ts` en vez de `src/content/config.ts` (legacy).
- [x] 2.2 Migrar los 6 proyectos del HTML actual a `src/content/projects/*.json`. `dashboard-agrícola` y `chat-ia-realtime` quedan sin link (no tienen repo público). `weather-etl-pipeline`: confirmado con el usuario que no tiene repo público — se deja sin link en vez de apuntar al perfil genérico.
- [x] 2.3 Migrar la entrada de experiencia (Globant) a `src/content/experience/*.json`.
- [x] 2.4 Preguntado al usuario por cifras/resultados concretos por proyecto — respuesta: sin cifras por ahora para los 6. Campo `result` queda vacío (opcional en el schema); no bloquea el resto del sitio.
- [x] 2.5 Verificado: `astro sync` falla con `InvalidContentEntryDataError` al quitar `title` de un proyecto; restaurado y vuelto a validar sin errores.

## 3. Sistema de diseño liquid glass

- [x] 3.1 Definir `src/styles/tokens.css`: paleta en OKLCH, claro como `:root` por defecto, oscuro vía `prefers-color-scheme` + `[data-theme]` override (mismo carácter que la paleta original: navy/azul pastel/coral/menta).
- [x] 3.2 Script anti-FOUC inline en `BaseLayout.astro` que lee `localStorage`/`prefers-color-scheme` antes del primer paint.
- [x] 3.3 Construir `ThemeToggle.astro` con persistencia en `localStorage`.
- [x] 3.4 Construir `Glass.astro` + `src/styles/glass.css`: capa 1 (`backdrop-filter: blur() saturate()`), capa 2 (specular highlight con gradiente radial pointer-follow + lineal estático vía `mask`/`padding` border-gradient), capa 3 (sombra interna doble), capa 4 (tint `color-mix(in oklch, ...)`).
- [x] 3.5 Filtro SVG de desplazamiento (`feDisplacementMap`) envuelto en `@supports (backdrop-filter: blur(1px) url(#a))` positivo, sumado sobre la capa base en vez de reemplazarla — pendiente de verificación visual cruzada en Grupo 7 (7.2).
- [x] 3.6 Highlight que sigue al puntero (`--mx/--my` + `requestAnimationFrame`, `src/scripts/glass-pointer.ts`), gateado a `(pointer: fine)` + `prefers-reduced-motion: no-preference`; sin listener en touch-only.
- [x] 3.7 Animaciones de entrada con `animation-timeline: view()` (clase `.reveal`, CSS puro), envueltas en `@supports` + `@media (prefers-reduced-motion: no-preference)`.
- [x] 3.8 `@media (prefers-reduced-motion: reduce)` aplicado globalmente en `BaseLayout.astro` (anima-duration 0.01ms) y específicamente para pointer-highlight/mesh en `glass.css`; el gating de typing se hace en el script del hero (Grupo 4).
- [x] 3.9 Self-host de fuentes vía `@fontsource-variable/inter` y `@fontsource-variable/jetbrains-mono`, importadas en `BaseLayout.astro` (su CSS ya trae `font-display: swap`). Preload manual de woff2 omitido — el nombre de archivo hasheado de fontsource es frágil para hardcodear; el swap ya evita el bloqueo de render.

## 4. Layout, i18n y páginas

- [x] 4.1 `BaseLayout.astro` con slot `head` (Seo/JsonLd se inyectan ahí) y slot por defecto para nav/main/footer.
- [x] 4.2 `src/i18n/es.json`, `en.json`, `ui.ts` con todas las cadenas de UI (nav, botones, labels, FAQ incluida — adelantada de 6.3/6.4 por conveniencia de armado de página).
- [x] 4.3 Componentes: `ProjectCard.astro`, `Timeline.astro`, `SkillPanel.astro`, leen de content collections y usan `Glass.astro`.
- [x] 4.4 Semántica corregida: cada `section` con `aria-labelledby` y `<h2>` real vía `sec-head h2` (ya no `<span class="sec-title">`).
- [x] 4.5 `src/pages/index.astro` con redirect client-side por `navigator.language` (fallback `/es` para no-JS vía `<noscript>` meta refresh; sin SSR no hay Accept-Language real en build estático).
- [x] 4.6 `es/index.astro` y `en/index.astro` (vía `HomePage.astro` compartido: hero, proyectos, experiencia, stack, FAQ, contacto).
- [x] 4.7 `es/proyectos/[slug].astro` y `en/projects/[slug].astro` (vía `getStaticPaths` + `ProjectDetail.astro` compartido).
- [x] 4.8 `<ClientRouter />` de Astro añadido en `BaseLayout.astro`.
- Verificado: `astro check` → 0 errores, `astro build` → 15 páginas generadas sin errores.

## 5. SEO

- [x] 5.1 `Seo.astro`: title/description por página, canonical absoluto, `hreflang` es/en/x-default, OG + Twitter card. `altPath` se pasa explícito (no derivado por regex) porque los segmentos difieren entre idiomas (`proyectos`/`projects`) — bug detectado y corregido durante la verificación.
- [x] 5.2 Endpoint `src/pages/og/[...route].png.ts` con satori + `@resvg/resvg-js`. Desviación de diseño: las fuentes se cargan desde `@fontsource/*` (estático, `.woff`) en vez de `@fontsource-variable/*` (`.woff2`) — la versión instalada de satori (`@shuding/opentype.js`) no parsea woff2 ("Unsupported OpenType signature wOF2"); woff sí. Solo afecta al build de imágenes OG, no a las fuentes del sitio. Verificado visualmente: gradientes, tipografía y layout correctos en `/og/es.png` y `/og/es/proyectos/adk-rag-agent.png`.
- [x] 5.3 `JsonLd.astro`: `Person` + `ProfilePage`, parametrizado, reusado en todas las páginas.
- [x] 5.4 `ItemList` de `SoftwareSourceCode` en las páginas de listado de proyectos, generado desde la content collection.
- [x] 5.5 `robots.txt.ts`: permite explícitamente `GPTBot`, `ClaudeBot`, `PerplexityBot`, `Google-Extended`, `CCBot`, sin `Disallow` sobre contenido indexable. Verificado en `dist/robots.txt`.
- [x] 5.6 `@astrojs/sitemap` configurado con `i18n` (es/en) y `filter` que excluye la raíz `/` (noindex). Verificado en `dist/sitemap-0.xml`: incluye las 14 páginas indexables, con `hreflang` alternate en las home de cada idioma.
- [x] 5.7 Favicon reemplazado (`public/favicon.svg`, marca "b" + punto verde). `favicon.ico` queda como el genérico de Astro — regenerarlo a mano no es viable sin herramienta de encoding ICO; navegadores modernos priorizan el SVG.
- [x] 5.8 JSON-LD validado manualmente: `dist/es/index.html` inspeccionado, JSON bien formado, tipos `ProfilePage`/`Person`/`ItemList`/`SoftwareSourceCode` correctos según schema.org. No se corrió el validador externo (sin acceso de red a validator.schema.org en este entorno) — pendiente de validación externa una vez el sitio esté desplegado (ver 7.6).

## 6. GEO (discoverability para LLMs)

- [x] 6.1 Endpoint `llms.txt.ts` (resumen) generado desde content collections. Verificado en `dist/llms.txt`.
- [x] 6.2 Endpoint `llms-full.txt.ts` (detalle completo: identidad, stack, proyectos con URLs es/en, experiencia con bullets bilingües, FAQ bilingüe, contacto).
- [x] 6.3 Sección FAQ (es/en) con 4 preguntas estilo búsqueda real, respuestas autocontenidas que repiten nombre/rol/ubicación. Implementada en `HomePage.astro` (adelantada en Grupo 4, contenido en `i18n/es.json`/`en.json`).
- [x] 6.4 `FAQPage` JSON-LD para la sección FAQ, vía `JsonLd.astro` (prop `faq`).
- [x] 6.5 Auditoría de consistencia de entidad verificada sobre el build: `<h1>` = "Juan Pablo Tobar Muñoz", JSON-LD `name` = "Juan Pablo Tobar Muñoz", `llms.txt` header = "Juan Pablo Tobar Muñoz (barto)", meta description incluye nombre/rol/ubicación — todos consistentes (`src/data/person.ts` como fuente única).
- [x] 6.6 Página `/es/cv` y `/en/cv` (`CvPage.astro`) en HTML semántico con JSON-LD `Person` + `Occupation` + `EducationalOccupationalCredential`, más botón de descarga PDF. Nota: `EducationalOccupationalCredential.about` usa solo "Ingeniería de Sistemas"/"Systems Engineering" (coincide con el título ya usado en todo el sitio) — sin inventar institución ni año, por no tener ese dato.
- [x] 6.7 PDF del CV generado automáticamente en build con `pdf-lib` (`src/lib/buildCvPdf.ts`), a partir del mismo contenido de las content collections — sin necesidad de navegador headless. Endpoints `es/cv.pdf.ts` / `en/cv.pdf.ts`. Verificado abriendo el PDF generado: contenido correcto, 2 páginas, ~4KB.

## 7. Verificación y deploy

- [x] 7.1 `astro build` y `astro check` limpios (0 errores, 0 warnings tras limpieza de imports/zod).
- [x] 7.2 Recorrido visual en Chrome (dark + light, hero/proyectos/FAQ/contacto) vía Claude in Chrome — glass panel, specular highlight, mesh de fondo, todo correcto en ambos temas. **Limitación**: sin acceso a Safari/WebKit real en este entorno (Windows, sin macOS/iOS ni Playwright webkit instalado); la detección `@supports` positiva es CSS estándar (Safari no soporta `url()` en `backdrop-filter`, por lo que evalúa false y omite la capa 5 correctamente en teoría) — pendiente de confirmación visual en Safari real post-deploy.
- [x] 7.3 Toggle de tema probado en vivo (dark→light sin flash); reduced-motion confirmado activo por defecto en el perfil de Chrome usado (typing del hero se renderiza instantáneo, transición de página deshabilitada — visto en consola).
- [x] 7.4 Lighthouse contra build de producción (`astro preview`, no dev server — el dev server daba performance 54 por overhead de Vite): ES 98/100/100/100, EN 97/100/100/100 (perf/a11y/best-practices/seo). Se encontró y corrigió un bug real: `--text-dim` en tema oscuro (oklch 40%→62% L) no pasaba contraste WCAG AA (2.09:1, necesitaba 4.5:1) en `.sec-num` y `footer p`.
- [x] 7.5 Accesibilidad vía Lighthouse (motor axe-core) → 100/100, 0 violaciones tras el fix de contraste. Navegación por teclado verificada por código: todos los interactivos son `<a>`/`<button>` nativos con `:focus-visible` definido.
- [x] 7.6 `curl` verificado contra dev server y contra producción: `/llms.txt`, `/robots.txt`, `/sitemap-index.xml`, `/og/es.png`, `/es/cv.pdf` — todos 200 con `Content-Type` correcto.
- [x] 7.7 Deploy a Vercel vía CLI (usuario autenticado como `barto23` durante la sesión). El primer deploy promociona a producción automáticamente (comportamiento del CLI, no hay opción de "solo preview" en el primer deploy). Live: **https://mi-portafolio-gamma-sand.vercel.app**.
- [x] 7.8 Usuario confirmó que aún no tiene dominio propio. `site` en `astro.config.mjs` actualizado de placeholder (`juantobar.dev`, no resuelve) a la URL real de Vercel, y redeployado — canonical/sitemap/OG/JSON-LD ahora apuntan a una URL que existe. Cambiar de nuevo cuando compre dominio (1 línea + rebuild + redeploy).
- [ ] 7.9 `legacy/protafolio.html` se conserva por ahora — pendiente de que el usuario revise el sitio en vivo antes de decidir eliminarlo.
