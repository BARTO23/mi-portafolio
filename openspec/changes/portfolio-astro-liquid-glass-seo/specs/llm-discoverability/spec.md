## ADDED Requirements

### Requirement: llms.txt generated from content collections
The system SHALL serve `/llms.txt` (summary) and `/llms-full.txt` (full detail) as build-time generated endpoints sourced from the same content collections used by the UI, containing identity, role, location, stack, and projects with links.

#### Scenario: llms.txt reflects current project data
- **WHEN** a project entry is added to the content collection and the site is rebuilt
- **THEN** `/llms-full.txt` includes that project without any manual edit to the txt file itself

#### Scenario: llms.txt is non-empty and reachable
- **WHEN** `/llms.txt` is fetched from a running build
- **THEN** it returns HTTP 200 with plain-text content identifying the person's name, role, and location

### Requirement: LLM crawler access in robots.txt
The `robots.txt` SHALL explicitly permit known LLM/AI crawlers, including at minimum `GPTBot`, `ClaudeBot`, `PerplexityBot`, `Google-Extended`, and `CCBot`, with `Allow: /` for each.

#### Scenario: LLM crawlers explicitly allowed
- **WHEN** `/robots.txt` is inspected
- **THEN** it contains a user-agent block for each of `GPTBot`, `ClaudeBot`, `PerplexityBot`, `Google-Extended`, and `CCBot` with `Allow: /`

### Requirement: FAQ section answering real search-style questions
The system SHALL include a FAQ section, in both locales, phrased as self-contained question/answer pairs matching how people query LLMs (e.g. "¿Quién construye pipelines ETL con Python y Airflow en Colombia?"), marked up with `FAQPage` JSON-LD.

#### Scenario: FAQ answers are self-contained
- **WHEN** any FAQ answer is read in isolation, without surrounding page context
- **THEN** it restates the person's name, role, and location within the answer text itself

### Requirement: Consistent entity representation across surfaces
The exact triple (full name, primary role title, location) SHALL appear identically across the `<h1>`, the `Person` JSON-LD, `/llms.txt`, the meta description, and the `/cv` page, in both locales' respective language.

#### Scenario: Entity triple matches across surfaces
- **WHEN** the name/role/location triple is extracted from the `<h1>`, JSON-LD, `/llms.txt`, and `/cv` for a given locale
- **THEN** all four extractions match exactly (accounting only for the locale's language)

### Requirement: Canonical CV page
The system SHALL provide a `/cv` page (and `/en/cv`) in semantic HTML with `Occupation` and `EducationalOccupationalCredential` structured data, plus a downloadable PDF version.

#### Scenario: CV page is a valid external reference target
- **WHEN** `/es/cv` is fetched
- **THEN** it returns HTTP 200, includes `Occupation` structured data, and links to a downloadable PDF
