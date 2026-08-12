import es from './es.json';
import en from './en.json';

export const locales = ['es', 'en'] as const;
export type Locale = (typeof locales)[number];

const dict = { es, en };

export function getUI(lang: Locale) {
  return dict[lang];
}

export const stackSkills = {
  languages: ['Python', 'SQL', 'JavaScript', 'TypeScript'],
  frontend: ['React', 'Next.js', 'Tailwind CSS'],
  backend: ['FastAPI', 'Flask', 'Node.js', 'REST APIs'],
  data: ['PySpark', 'Airflow', 'AWS S3', 'GCP · Vertex AI'],
  databases: ['PostgreSQL', 'MySQL', 'MongoDB'],
  tools: ['Git', 'Docker', 'Scrum', 'Claude Code'],
} as const;
