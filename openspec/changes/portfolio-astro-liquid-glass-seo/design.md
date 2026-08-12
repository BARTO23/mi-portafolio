## Context

El proyecto hoy es un archivo único (`protafolio.html`, 22 KB), sin build, sin control de versiones y sin deploy. La migración toca cuatro dominios a la vez — framework, sistema de diseño, SEO y GEO — por eso justifica un design doc: hay dependencias no obvias entre ellos (p. ej. el modelo de contenido alimenta simultáneamente las tarjetas visuales, el JSON-LD y el `llms.txt`).

Restricciones:
- Sitio de una sola persona, sin backend, sin autenticación, sin CMS externo. Todo el contenido vive en el repo.
- Debe funcionar igual de bien en Safari (WebKit) y Chromium — el look "Apple" del liquid glass es el punto de partida del pedido y hoy solo se ve completo en Chromium.
- Bilingüe es/en, tema claro/oscuro, deploy en Vercel — decisiones ya cerradas con el usuario, no se re-discuten aquí.
- Sin dominio propio confirmado todavía; `astro.config.mjs` usa un placeholder.

## Goals / Non-Goals

**Goals:**
- Un único sistema de material (`Glass.astro` + `tokens.css`) que reproduce las cinco capas del liquid glass de Apple (refracción, specular highlight, sombra interna, tint adaptativo, desplazamiento SVG) y se degrada con gracia sin perder identidad en navegadores sin soporte de `backdrop-filter`.
- Contenido (proyectos, experiencia) en content collections con schema zod como única fuente de verdad, consumida por UI, JSON-LD y `llms.txt`.
- SEO técnico completo: canonical, hreflang, sitemap, robots, OG images generadas en build, JSON-LD validable.
- Señales GEO explícitas: `llms.txt`, FAQ con `FAQPage` schema, entidad (nombre + rol + ubicación) idéntica en todas las superficies.
- Lighthouse ≥ 95 en las cuatro categorías, en ambos idiomas.

**Non-Goals:**
- CMS o panel de administración — el contenido se edita a mano en archivos del repo.
- SSR o funciones serverless — `output: 'static'` es suficiente; no hay datos dinámicos por request.
- Comentarios, analítica de terceros más allá de un pixel opcional de Vercel Analytics.
- Rediseño de la paleta oscura — se conserva tal cual; solo se deriva la paleta clara a partir de ella.
- Optimizar para un dominio final — se documenta el placeholder y el punto único de cambio, pero no se compra ni configura DNS en este change.

## Decisions

**Astro 5 + Tailwind v4 (`@tailwindcss/vite`) en vez de Next.js o un framework de componentes con hidratación.**
El sitio es 100% contenido estático sin interactividad compleja (un toggle de tema, un highlight de puntero). Astro renderiza a HTML puro por defecto y solo hidrata donde se le pide (`client:*`), lo que da el menor JS posible — crítico para el presupuesto de Lighthouse. Next.js traería un runtime de React que aquí no se necesita. Se usa `@tailwindcss/vite` porque la integración `@astrojs/tailwind` está deprecada en Tailwind v4.

**Content collections con schema zod, no JSON/MDX suelto sin validar.**
Los datos de proyectos y experiencia se leen desde cuatro lugares distintos: las tarjetas, el JSON-LD `ItemList`, `/llms.txt` y las páginas de detalle. Sin un schema validado, una desincronización entre esas cuatro vistas (p. ej. un link roto en una tarjeta pero no en el `llms.txt`) es invisible hasta que alguien la nota en producción. zod falla el build si un campo requerido falta.

**Cinco capas de material en `Glass.astro`, con el filtro de desplazamiento SVG detrás de `@supports (backdrop-filter: url(#x))` (positivo) en vez de `@supports not (...)` (negativo, como está hoy).**
El HTML actual invierte la lógica: aplica el filtro SVG por defecto y solo cae a blur plano cuando el navegador *no* lo soporta — pero como `url()` dentro de `backdrop-filter` no es un valor que la mayoría de motores puedan parsear sin más, en la práctica es Safari quien pierde el efecto pese a tener el `@supports not` mal targeteado. Invertir a detección positiva garantiza que cada navegador reciba el mejor material que puede renderizar, nunca un fallback no intencional.
Alternativa considerada: librería de terceros para glassmorphism (ej. `glassmorphism-css`). Descartada — son wrappers de blur simple, no implementan specular highlight ni tint adaptativo, y añaden una dependencia para algo que es ~80 líneas de CSS propio.

**OKLCH para los tokens de color, no RGB/HSL.**
El tema claro se deriva matemáticamente del oscuro (mismo hue, luminosidad invertida). OKLCH mantiene luminosidad perceptual constante al interpolar, evitando que el tint del glass se vea "sucio" o desaturado en la conversión — un problema conocido de HSL en los extremos de luminosidad.

**Tipografía self-hosted (`@fontsource-variable/*`) en vez de `<link>` a `fonts.googleapis.com`.**
Elimina un round-trip DNS+TLS a un tercero que hoy es render-blocking (líneas 8-10 del HTML actual) y evita el problema de GDPR de servir fuentes desde Google sin consentimiento. Costo: el repo pesa un poco más (woff2 subseteados), aceptable para un sitio de este tamaño.

**JSON-LD con `Person` + `ProfilePage` + `ItemList` + `FAQPage`, generado desde un componente único (`JsonLd.astro`) parametrizado por página, no hardcodeado por ruta.**
Genera consistencia de entidad automáticamente: el mismo objeto `Person` (nombre, alternateName, sameAs, address) se serializa igual en `/es`, `/en` y `/cv`. Si se hardcodeara por página, una edición futura del nombre o el rol requeriría tocar N archivos y es exactamente el tipo de deriva que rompe la señal GEO.

**`llms.txt` y `llms-full.txt` como Astro endpoints (`.ts`) que leen las mismas content collections, no archivos estáticos escritos a mano.**
Un archivo estático se desincroniza del contenido real la primera vez que se agregue un proyecto y alguien olvide actualizarlo. Generarlo en build lo hace imposible de desincronizar.

**`robots.txt` con permisos explícitos para crawlers de LLM (`GPTBot`, `ClaudeBot`, `PerplexityBot`, `Google-Extended`, `CCBot`).**
El comportamiento por defecto de muchos generadores de `robots.txt` es no mencionarlos, lo cual algunos de estos bots interpretan de forma conservadora. Listarlos explícitamente con `Allow: /` remueve la ambigüedad — todo el esfuerzo de GEO es inútil si el crawler nunca llega al contenido.

**Deploy en Vercel con `output: 'static'`, sin adapter SSR.**
No hay necesidad de cómputo por request. Static + CDN de Vercel es más rápido y más simple de operar que cualquier alternativa con funciones serverless.

## Risks / Trade-offs

- **[Riesgo] El filtro SVG de desplazamiento (`feDisplacementMap`) puede tener costo de rendering distinto entre navegadores, incluso con detección de soporte correcta.** → Mitigación: medir con Lighthouse/WebPageTest en Chrome y Safari antes de cerrar la Fase B; si el costo es alto, limitar el filtro a paneles grandes (hero, contacto) y omitirlo en tarjetas repetidas.
- **[Riesgo] Bilingüe duplica todo el contenido editorial (proyectos, FAQ, CV) — mantenerlo sincronizado es trabajo manual continuo.** → Mitigación: schema zod obliga a que ambos locales tengan las mismas claves; un campo faltante en un idioma rompe el build en vez de publicarse a medias.
- **[Riesgo] Las cifras de resultados por proyecto (Fase D) no existen todavía — sin ellas, el contenido más citable por LLMs queda genérico.** → Mitigación: se marca como bloqueante en `tasks.md`, con placeholder explícito hasta que el usuario aporte los números reales; no se inventan cifras.
- **[Riesgo] El dominio final no está confirmado; el placeholder `juantobar.dev` queda hardcodeado en varios artefactos generados (sitemap, OG, JSON-LD).** → Mitigación: un solo punto de verdad (`site` en `astro.config.mjs`); cambiarlo y rebuildear propaga a todo. Documentado en `tasks.md` como paso de pre-lanzamiento.
- **[Trade-off] Generar OG images en build con satori + resvg añade tiempo de build y una dependencia nueva de Rust-bindings (resvg).** → Aceptado: el beneficio (previews correctos en LinkedIn/WhatsApp) supera el costo; el build sigue siendo rápido para ~10-15 páginas.
- **[Trade-off] Cinco capas de CSS por panel de vidrio son más código que el `.glass` actual de 3 reglas.** → Aceptado: es el requisito explícito del usuario ("liquid glass más presente, más acercado al de Apple"); se centraliza en un único componente para que el costo de mantenimiento no se multiplique por instancia.

## Migration Plan

1. `git init` en la raíz; primer commit con `protafolio.html` tal cual, para preservar el estado pre-migración en el historial.
2. Mover `protafolio.html` a `legacy/protafolio.html`; scaffold del proyecto Astro en la raíz.
3. Construir en orden: tokens + `Glass.astro` → layout base + i18n → content collections → páginas → SEO/JSON-LD → GEO (`llms.txt`, FAQ, `/cv`) → deploy.
4. Verificar contra la sección "Verificación" del plan (Lighthouse, JSON-LD validator, Safari real o WebKit vía Playwright, axe) antes de cada merge a la rama principal.
5. Deploy a Vercel en una URL de preview primero; solo apuntar el dominio final (cuando exista) después de verificación visual manual.
6. Sin rollback complejo: mientras no se apunte DNS, el sitio viejo (si estuviera publicado en algún lado) sigue intacto. Si algo falla post-deploy, `git revert` del commit de deploy y Vercel vuelve al build anterior automáticamente (todo deploy queda versionado en su dashboard).

## Open Questions

- ¿Dominio final? Hoy se usa `https://juantobar.dev` como placeholder en `astro.config.mjs` — confirmar o cambiar antes del deploy de producción.
- ¿Cifras de resultado por proyecto (volumen de datos, latencia, tiempo ahorrado) para las descripciones GEO? Pendientes de que el usuario las aporte durante `tasks.md`.
- ¿Se genera el PDF del CV con una herramienta de build (ej. `@react-pdf/renderer` o Playwright print-to-PDF) o se sube un PDF mantenido a mano? Por defecto se asume mantenido a mano para no añadir una dependencia de renderizado adicional, pero queda abierto si el usuario prefiere generación automática.
