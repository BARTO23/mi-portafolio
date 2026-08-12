## 1. Repo y andamiaje

- [ ] 1.1 `git init` en la raíz del proyecto; commit inicial con `protafolio.html` tal cual (preserva el estado pre-migración en el historial).
- [ ] 1.2 Mover `protafolio.html` a `legacy/protafolio.html`.
- [ ] 1.3 Scaffold Astro 5 + TypeScript strict (`npm create astro@latest -- --template minimal --typescript strict`).
- [ ] 1.4 Instalar y configurar Tailwind v4 vía `@tailwindcss/vite` (no la integración legacy).
- [ ] 1.5 Instalar `@astrojs/sitemap`, `@astrojs/mdx`, `zod`, `@fontsource-variable/inter`, `@fontsource-variable/jetbrains-mono`.
- [ ] 1.6 Configurar `astro.config.mjs`: `output: 'static'`, `site: 'https://juantobar.dev'` (placeholder documentado), integración de sitemap, i18n (`locales: ['es','en']`, `defaultLocale: 'es'`).
- [ ] 1.7 Añadir bloque `context:` a `openspec/config.yaml` con el stack (Astro 5, Tailwind v4, TypeScript strict, zod) para que futuros artefactos lo hereden.

## 2. Modelo de contenido

- [ ] 2.1 Definir `src/content/config.ts` con schema zod para `projects` (title, slug, badge, description es/en, tags, repoUrl opcional, resultado/métrica) y `experience` (fechas, rol, org, descripción es/en, bullets).
- [ ] 2.2 Migrar los 6 proyectos del HTML actual a `src/content/projects/*.json`, corrigiendo: `dashboard-agrícola` sin link (no tiene repo), `weather-etl-pipeline` apuntando a su repo real (pendiente de confirmar con el usuario) en vez del perfil genérico.
- [ ] 2.3 Migrar la entrada de experiencia (Globant) a `src/content/experience/*.json`.
- [ ] 2.4 **Bloqueante de usuario**: solicitar cifras/resultados concretos por proyecto (volumen de datos, latencia, tiempo ahorrado, etc.) para las descripciones GEO; no inventar datos.
- [ ] 2.5 Verificar que el build falla si falta un campo requerido o una traducción (probar quitando un campo a propósito y confirmar el error, luego restaurar).

## 3. Sistema de diseño liquid glass

- [ ] 3.1 Definir `src/styles/tokens.css`: paleta oscura actual en OKLCH (`--bg`, `--glass`, `--spark`, `--green`, etc.) + paleta clara derivada + `[data-theme]` override.
- [ ] 3.2 Script anti-FOUC inline en `BaseLayout.astro` que lee `localStorage`/`prefers-color-scheme` antes del primer paint.
- [ ] 3.3 Construir `ThemeToggle.astro` con persistencia en `localStorage`.
- [ ] 3.4 Construir `Glass.astro`: capa 1 (`backdrop-filter: blur() saturate()`), capa 2 (specular highlight con gradiente cónico vía `mask`/`border-image`), capa 3 (sombra interna doble), capa 4 (tint `color-mix(in oklch, ...)`).
- [ ] 3.5 Envolver el filtro SVG de desplazamiento (`feDisplacementMap`) en `@supports (backdrop-filter: url(#x))` positivo; verificar visualmente en Chromium y en Safari/WebKit que ningún navegador recibe un fallback degradado.
- [ ] 3.6 Implementar highlight que sigue al puntero (`--mx/--my` + `requestAnimationFrame`), solo en dispositivos con pointer events; sin tracking en touch-only.
- [ ] 3.7 Animaciones de entrada de sección con `animation-timeline: view()` (CSS puro, sin JS).
- [ ] 3.8 Aplicar `@media (prefers-reduced-motion: reduce)` para desactivar typing, pointer-highlight y scroll animations.
- [ ] 3.9 Self-host de fuentes: reemplazar `<link>` a Google Fonts por `@fontsource-variable/*` con preload de woff2 críticos.

## 4. Layout, i18n y páginas

- [ ] 4.1 `BaseLayout.astro` con slots para Seo, JsonLd, nav, footer.
- [ ] 4.2 `src/i18n/es.json`, `en.json`, `ui.ts` con todas las cadenas de UI (nav, botones, labels).
- [ ] 4.3 Componentes: `ProjectCard.astro`, `Timeline.astro`, `SkillPanel.astro`, reescritos para leer de content collections y usar `Glass.astro`.
- [ ] 4.4 Corregir semántica: cada `section` con `aria-labelledby` y `<h2>` real (elimina `.sec-title` como `<span>`).
- [ ] 4.5 Página `index.astro` con redirect a `/es` (o `/en` según `Accept-Language`).
- [ ] 4.6 `es/index.astro` y `en/index.astro` (hero, proyectos, experiencia, stack, contacto, FAQ).
- [ ] 4.7 `es/proyectos/[slug].astro` y `en/projects/[slug].astro` para detalle de proyecto.
- [ ] 4.8 `<ClientRouter />` de Astro para transiciones entre páginas.

## 5. SEO

- [ ] 5.1 `Seo.astro`: title/description por página, canonical absoluto, `hreflang` es/en/x-default, OG + Twitter card.
- [ ] 5.2 Endpoint `src/pages/og/[...route].png.ts` con satori + `@resvg/resvg-js`, generando imagen 1200×630 por página indexable.
- [ ] 5.3 `JsonLd.astro`: `Person` + `ProfilePage`, parametrizado, reusado en todas las páginas.
- [ ] 5.4 `ItemList` de `SoftwareSourceCode` en las páginas de listado de proyectos, generado desde la content collection.
- [ ] 5.5 `robots.txt.ts`: permitir explícitamente `GPTBot`, `ClaudeBot`, `PerplexityBot`, `Google-Extended`, `CCBot`, sin `Disallow` sobre contenido indexable.
- [ ] 5.6 Confirmar que `@astrojs/sitemap` genera `sitemap-index.xml` con entradas es/en.
- [ ] 5.7 Favicon y app icons (faltan hoy por completo).
- [ ] 5.8 Validar todo el JSON-LD en validator.schema.org y Rich Results Test.

## 6. GEO (discoverability para LLMs)

- [ ] 6.1 Endpoint `llms.txt.ts` (resumen) generado desde content collections.
- [ ] 6.2 Endpoint `llms-full.txt.ts` (detalle completo: identidad, stack, proyectos con link y resultado, contacto).
- [ ] 6.3 Sección FAQ (es/en) con preguntas estilo búsqueda real ("¿Quién construye pipelines ETL con Python y Airflow en Colombia?"), respuestas autocontenidas que repiten nombre/rol/ubicación.
- [ ] 6.4 `FAQPage` JSON-LD para la sección FAQ.
- [ ] 6.5 Auditoría de consistencia de entidad: mismo triple (nombre, rol, ubicación) en `<h1>`, JSON-LD, `llms.txt`, meta description y `/cv`, en ambos idiomas.
- [ ] 6.6 Página `/es/cv` y `/en/cv` en HTML semántico con `Occupation` + `EducationalOccupationalCredential`, más link de descarga PDF.
- [ ] 6.7 Obtener/generar el PDF del CV (decisión pendiente: mantenido a mano vs. generado en build — ver Open Questions de `design.md`).

## 7. Verificación y deploy

- [ ] 7.1 `astro build` y `astro check` limpios.
- [ ] 7.2 Recorrer el sitio en Chrome y Safari/WebKit; confirmar equivalencia visual del glass.
- [ ] 7.3 Probar toggle de tema (sin flash) y `prefers-reduced-motion` en ambos temas.
- [ ] 7.4 Lighthouse ≥ 95 en las 4 categorías, ambos idiomas.
- [ ] 7.5 axe DevTools sin violaciones; navegación completa por teclado.
- [ ] 7.6 `curl` a `/llms.txt`, `/robots.txt`, `/sitemap-index.xml` y una OG image — confirmar contenido correcto.
- [ ] 7.7 Deploy a Vercel (preset Astro automático), primero a preview URL.
- [ ] 7.8 Confirmar dominio final con el usuario; actualizar `site` en `astro.config.mjs` y rebuild antes de apuntar DNS.
- [ ] 7.9 Actualizar/eliminar `legacy/protafolio.html` una vez el sitio nuevo esté validado en producción.
