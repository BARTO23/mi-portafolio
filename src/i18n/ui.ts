import es from './es.json';
import en from './en.json';

export const locales = ['es', 'en'] as const;
export type Locale = (typeof locales)[number];

const dict = { es, en };

export function getUI(lang: Locale) {
  return dict[lang];
}

/**
 * What I do, grouped by capability rather than by tech category. Copy for
 * each id lives in {es,en}.json under stack.capabilities.<id>; the
 * technologies are language-neutral and each needs an icon in techIcons.ts.
 */
export const capabilities = [
  { id: 'web', tech: ['React', 'Next.js', 'TypeScript', 'JavaScript', 'Tailwind CSS', 'FastAPI', 'Flask', 'Node.js', 'REST APIs'] },
  { id: 'data', tech: ['Python', 'PySpark', 'Airflow', 'SQL', 'AWS S3', 'PostgreSQL', 'MySQL', 'MongoDB'] },
  { id: 'ai', tech: ['Vertex AI', 'Google ADK', 'GCP'] },
  { id: 'team', tech: ['Git', 'Docker', 'Scrum', 'Claude Code'] },
] as const;
