## ADDED Requirements

### Requirement: Semantic heading structure
Every page section SHALL use a real heading element (`<h1>` once per page, `<h2>` per section) instead of styled non-heading elements, with `aria-labelledby` linking each `<section>` to its heading.

#### Scenario: Section headings are real headings
- **WHEN** the rendered HTML of any page is inspected
- **THEN** every visual section title is an `<h2>` (or appropriate heading level) element, not a `<span>` or `<div>`

### Requirement: Per-page metadata and canonical URLs
Every page SHALL emit a unique `<title>`, meta description, absolute canonical URL, and `hreflang` alternates for `es`, `en`, and `x-default`.

#### Scenario: Canonical and hreflang present
- **WHEN** the `<head>` of `/es/index` is inspected
- **THEN** it contains a `rel="canonical"` absolute URL and `rel="alternate" hreflang` links for `es`, `en`, and `x-default`

### Requirement: Open Graph and Twitter Card images
Every indexable page SHALL have a generated Open Graph image (1200×630) and Twitter Card (`summary_large_image`) referencing that image, built at compile time from page metadata.

#### Scenario: OG image generated per page
- **WHEN** the site is built
- **THEN** an OG image endpoint exists and returns a valid PNG for each indexable route, containing the page's name/role and matching the site's visual identity

### Requirement: Structured data for entity recognition
Every page SHALL include JSON-LD combining `Person` (with `alternateName`, `jobTitle`, `knowsAbout`, `address`, `sameAs`, `email`) wrapped in `ProfilePage`, plus `ItemList` of `SoftwareSourceCode` for projects on listing pages and `FAQPage` on the FAQ section.

#### Scenario: JSON-LD validates
- **WHEN** the JSON-LD emitted by any page is run through a schema.org validator
- **THEN** it reports zero errors and correctly identifies `Person`, `ProfilePage`, and (where applicable) `ItemList` or `FAQPage`

#### Scenario: Entity fields identical across pages
- **WHEN** the `Person` JSON-LD block is compared across `/es`, `/en`, and `/cv`
- **THEN** `name`, `alternateName`, `jobTitle`, and `address` are byte-identical across all three

### Requirement: Sitemap and crawler access
The system SHALL generate a sitemap covering all indexable routes in both locales, and serve a `robots.txt` that explicitly allows general web crawlers and does not block any indexable route.

#### Scenario: Sitemap includes both locales
- **WHEN** `/sitemap-index.xml` is fetched after build
- **THEN** it lists entries for both `/es/*` and `/en/*` indexable routes

#### Scenario: Robots.txt permits crawling
- **WHEN** `/robots.txt` is fetched
- **THEN** it contains no `Disallow: /` directive blocking indexable content
