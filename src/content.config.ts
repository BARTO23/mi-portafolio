import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'zod';

const localized = z.object({
  es: z.string(),
  en: z.string(),
});

const projects = defineCollection({
  loader: glob({ pattern: '**/*.json', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    slug: z.string(),
    order: z.number(),
    badge: localized,
    description: localized,
    // Quantified outcome (data volume, latency, time saved). Optional until
    // real numbers are confirmed — see design.md Open Questions / tasks.md 2.4.
    result: localized.optional(),
    tags: z.array(z.string()),
    repoUrl: z.string().url().optional(),
    demoUrl: z.string().url().optional(),
  }),
});

const experience = defineCollection({
  loader: glob({ pattern: '**/*.json', base: './src/content/experience' }),
  schema: z.object({
    org: z.string(),
    role: localized,
    dateRange: localized,
    description: localized,
    bullets: z.array(localized),
    order: z.number(),
  }),
});

export const collections = { projects, experience };
