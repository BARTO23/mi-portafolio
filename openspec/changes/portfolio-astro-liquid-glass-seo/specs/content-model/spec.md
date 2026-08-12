## ADDED Requirements

### Requirement: Validated content collections for projects and experience
Project and experience data SHALL be stored in Astro content collections with a zod schema, and SHALL be the single source of truth consumed by project cards, the JSON-LD `ItemList`, `/llms.txt`, and project detail pages.

#### Scenario: Build fails on invalid content
- **WHEN** a project entry is missing a required schema field (e.g. `title` or `repoUrl`)
- **THEN** `astro build` fails with a validation error identifying the offending entry, rather than publishing incomplete data

#### Scenario: Single edit propagates everywhere
- **WHEN** a project's description is edited in its content collection entry
- **THEN** the updated description appears identically on the project card, the project detail page, and `/llms-full.txt` after rebuild

### Requirement: No broken or misdirected project links
Every project entry SHALL either omit a link entirely (if no public repository exists) or link to the specific repository/demo for that project — never to an unrelated or generic profile URL.

#### Scenario: Project without a public repo has no misleading link
- **WHEN** a project has no public repository (e.g. `dashboard-agrícola`)
- **THEN** its card renders with no repository link rather than a broken or absent-but-implied one

#### Scenario: Project link points to its own repository
- **WHEN** a project's repository link is rendered (e.g. `weather-etl-pipeline`)
- **THEN** the link target is that project's specific repository URL, not the generic GitHub profile URL

### Requirement: Bilingual content parity
Every content entry SHALL provide equivalent fields for both the `es` and `en` locales; the schema SHALL enforce that a locale cannot be published with missing translated fields.

#### Scenario: Missing translation fails build
- **WHEN** a project entry has a Spanish description but no English description
- **THEN** the build fails validation rather than rendering an empty or Spanish-fallback description on the English page
