import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { person } from '../data/person';

export const prerender = true;

export const GET: APIRoute = async ({ site }) => {
  const base = site?.toString().replace(/\/$/, '') ?? '';
  const projects = (await getCollection('projects')).sort((a, b) => a.data.order - b.data.order);

  const lines = [
    `# ${person.name} (${person.alternateName})`,
    '',
    `> ES: ${person.role.es}. Medellín, Colombia.`,
    `> EN: ${person.role.en}. Medellín, Colombia.`,
    '',
    '## Contact / Contacto',
    `- Email: ${person.email}`,
    `- GitHub: ${person.sameAs[0]}`,
    `- LinkedIn: ${person.sameAs[1]}`,
    `- CV (ES): ${base}/es/cv`,
    `- CV (EN): ${base}/en/cv`,
    '',
    '## Projects / Proyectos',
    ...projects.map((p) => {
      const link = p.data.repoUrl ? ` — ${p.data.repoUrl}` : '';
      return `- ${p.data.title} (${p.data.badge.en}): ${p.data.description.en}${link}`;
    }),
    '',
    `## Full details / Detalle completo: ${base}/llms-full.txt`,
    '',
  ];

  return new Response(lines.join('\n'), {
    headers: { 'Content-Type': 'text/markdown; charset=utf-8' },
  });
};
