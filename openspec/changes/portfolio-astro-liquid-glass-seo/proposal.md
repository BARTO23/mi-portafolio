## Why

El portafolio actual es un único archivo estático (`protafolio.html`) sin build, sin versionado, sin SEO real (falta canonical, OG/Twitter cards, JSON-LD, sitemap, robots) y con headings de sección que son `<span>` en vez de `<h2>` — para un crawler el sitio es casi opaco. Tampoco existe ninguna señal pensada para que un LLM (ChatGPT, Perplexity, Claude) recomiende a Juan Pablo Tobar cuando alguien busca "ingeniero de sistemas", "data engineer" o "full stack engineer" en Medellín/Colombia: no hay `llms.txt`, no hay FAQ estructurada, no hay versión en inglés, y la entidad (nombre + rol + ubicación) no se repite de forma consistente. Además, el efecto "liquid glass" actual depende de un filtro SVG que solo funciona en navegadores Chromium; en Safari cae a un blur plano sin el brillo, tinte y profundidad del material real de Apple.

Ahora es el momento porque el usuario está buscando activamente roles de Data Engineering / Full Stack y necesita que el portafolio funcione como su principal canal de descubrimiento, tanto para humanos como para motores generativos.

## What Changes

- Migración completa de HTML estático a **Astro 5** (TypeScript strict, Tailwind v4 vía `@tailwindcss/vite`, content collections con schema zod para proyectos y experiencia). **BREAKING**: reemplaza el archivo único `protafolio.html` por un proyecto Astro con build propio.
- Sitio **bilingüe es/en** con rutas `/es` y `/en`, `hreflang` correcto y `x-default`.
- **Rediseño del sistema liquid glass**: refracción con `saturate()`, specular highlight con gradiente cónico, sombra interna de profundidad, tint adaptativo en OKLCH, y el filtro de desplazamiento SVG detectado con `@supports` positivo (Safari ya no recibe un fallback degradado).
- **Tema claro + oscuro** con toggle persistente y script anti-FOUC.
- Corrección de semántica HTML: `<h2>` reales por sección, `aria-labelledby`, tipografía self-hosted (elimina el round-trip a Google Fonts).
- **Capa SEO**: meta tags completos, canonical, OG images generadas en build (satori + resvg), JSON-LD (`Person`, `ProfilePage`, `ItemList` de proyectos, `FAQPage`), sitemap, `robots.txt` con permisos explícitos para `GPTBot`, `ClaudeBot`, `PerplexityBot`, `Google-Extended`, `CCBot`.
- **Capa GEO (discoverability para LLMs)**: `/llms.txt` y `/llms-full.txt` generados desde las content collections, sección FAQ redactada como preguntas reales de usuarios de LLM, consistencia estricta de entidad (nombre + rol + ubicación) en todas las superficies, página `/cv` en HTML semántico + PDF.
- Corrección de datos: link roto de `dashboard-agrícola` (sin repositorio) y link incorrecto de `weather-etl-pipeline` (apunta al perfil en vez del repo).
- Deploy en Vercel con output estático.

## Capabilities

### New Capabilities
- `site-shell`: estructura Astro, routing, layouts, i18n es/en, tema claro/oscuro.
- `glass-design-system`: primitiva de material liquid glass, tokens de diseño, movimiento/interacción respetando `prefers-reduced-motion`.
- `seo-metadata`: meta tags, canonical, hreflang, OG images, JSON-LD, sitemap, robots.
- `llm-discoverability`: `llms.txt`, FAQ estructurada, consistencia de entidad, página CV.
- `content-model`: content collections (proyectos, experiencia) con schema zod como fuente única de verdad.

### Modified Capabilities
_Ninguna — no existen specs previas en `openspec/specs/`; este es el primer conjunto de capabilities del proyecto._

## Impact

- **Código**: reemplazo total de `protafolio.html` por proyecto Astro (`src/`, `astro.config.mjs`, `package.json`). El HTML original se conserva en `legacy/protafolio.html` como referencia hasta el cierre de la migración.
- **Dependencias nuevas**: Astro 5, Tailwind v4, `@astrojs/sitemap`, `@astrojs/mdx`, `@fontsource-variable/*`, `satori`, `@resvg/resvg-js`, zod.
- **Infraestructura**: se agrega `git init` (repo no versionado hoy) y deploy en Vercel.
- **Contenido**: requiere que el usuario aporte cifras/resultados concretos por proyecto durante la implementación (no se pueden inventar).
- **Dominio**: `astro.config.mjs` usa un placeholder (`https://juantobar.dev`) hasta que se confirme el dominio real; ese valor propaga a canonical, sitemap y OG.
