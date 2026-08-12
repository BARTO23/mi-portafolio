import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { person } from '../data/person';
import { getUI } from '../i18n/ui';

export const prerender = true;

export const GET: APIRoute = async ({ site }) => {
  const base = site?.toString().replace(/\/$/, '') ?? '';
  const projects = (await getCollection('projects')).sort((a, b) => a.data.order - b.data.order);
  const experience = (await getCollection('experience')).sort((a, b) => a.data.order - b.data.order);
  const tEs = getUI('es');
  const tEn = getUI('en');

  const lines: string[] = [
    `# ${person.name} (${person.alternateName})`,
    '',
    `ES: ${person.role.es}. Medellín, Colombia.`,
    `EN: ${person.role.en}. Medellín, Colombia.`,
    '',
    '## Contact / Contacto',
    `- Email: ${person.email}`,
    `- GitHub: ${person.sameAs[0]}`,
    `- LinkedIn: ${person.sameAs[1]}`,
    `- CV (ES): ${base}/es/cv`,
    `- CV (EN): ${base}/en/cv`,
    '',
    '## Skills / Conocimientos',
    `- ${person.knowsAbout.join(', ')}`,
    '',
    '## Projects / Proyectos',
    '',
  ];

  for (const p of projects) {
    lines.push(`### ${p.data.title}`);
    lines.push(`- Badge (ES): ${p.data.badge.es} · Badge (EN): ${p.data.badge.en}`);
    lines.push(`- ES: ${p.data.description.es}`);
    lines.push(`- EN: ${p.data.description.en}`);
    if (p.data.result) {
      lines.push(`- Result (ES): ${p.data.result.es}`);
      lines.push(`- Result (EN): ${p.data.result.en}`);
    }
    lines.push(`- Tags: ${p.data.tags.join(', ')}`);
    if (p.data.repoUrl) lines.push(`- Repo: ${p.data.repoUrl}`);
    lines.push(`- URL (ES): ${base}/es/proyectos/${p.data.slug}`);
    lines.push(`- URL (EN): ${base}/en/projects/${p.data.slug}`);
    lines.push('');
  }

  lines.push('## Experience / Experiencia', '');
  for (const e of experience) {
    lines.push(`### ${e.data.org}`);
    lines.push(`- Role (ES): ${e.data.role.es} · Role (EN): ${e.data.role.en}`);
    lines.push(`- Dates: ${e.data.dateRange.en}`);
    lines.push(`- ES: ${e.data.description.es}`);
    e.data.bullets.forEach((b) => lines.push(`  - ${b.es} / ${b.en}`));
    lines.push('');
  }

  lines.push('## FAQ', '');
  tEs.faq.items.forEach((item, i) => {
    const en = tEn.faq.items[i];
    lines.push(`### ${item.question}`);
    lines.push(item.answer);
    lines.push(`### ${en.question}`);
    lines.push(en.answer);
    lines.push('');
  });

  return new Response(lines.join('\n'), {
    headers: { 'Content-Type': 'text/markdown; charset=utf-8' },
  });
};
