import type { APIRoute } from 'astro';
import satori from 'satori';
import { Resvg } from '@resvg/resvg-js';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { getCollection } from 'astro:content';
import { getUI } from '../../i18n/ui';
import type { Locale } from '../../i18n/ui';
import { person } from '../../data/person';

export const prerender = true;

const interPath = fileURLToPath(
  new URL('../../../node_modules/@fontsource/inter/files/inter-latin-400-normal.woff', import.meta.url),
);
const monoPath = fileURLToPath(
  new URL('../../../node_modules/@fontsource/jetbrains-mono/files/jetbrains-mono-latin-700-normal.woff', import.meta.url),
);
const interFont = readFileSync(interPath);
const monoFont = readFileSync(monoPath);

interface OgProps {
  route: string;
  title: string;
  subtitle: string;
  badge?: string;
}

export async function getStaticPaths() {
  const projects = await getCollection('projects');
  const entries: { params: { route: string }; props: OgProps }[] = [];

  (['es', 'en'] as Locale[]).forEach((lang) => {
    const t = getUI(lang);
    entries.push({
      params: { route: lang },
      props: { route: lang, title: t.meta.titleHome, subtitle: person.role[lang] },
    });

    const cvSlug = lang === 'es' ? `${lang}/cv` : `${lang}/cv`;
    entries.push({
      params: { route: cvSlug },
      props: { route: cvSlug, title: t.cv.title, subtitle: person.role[lang] },
    });

    projects.forEach((project) => {
      const segment = lang === 'es' ? `es/proyectos/${project.data.slug}` : `en/projects/${project.data.slug}`;
      entries.push({
        params: { route: segment },
        props: {
          route: segment,
          title: project.data.title,
          subtitle: project.data.description[lang],
          badge: project.data.badge[lang],
        },
      });
    });
  });

  return entries;
}

function buildTree({ title, subtitle, badge }: OgProps) {
  return {
    type: 'div',
    props: {
      style: {
        width: '1200px',
        height: '630px',
        display: 'flex',
        flexDirection: 'column',
        padding: '76px',
        backgroundColor: '#0d0e14',
        backgroundImage:
          'radial-gradient(circle at 12% 15%, rgba(147,197,255,0.28), transparent 55%), radial-gradient(circle at 88% 85%, rgba(255,143,107,0.20), transparent 55%)',
      },
      children: [
        {
          type: 'div',
          props: {
            style: { display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '44px' },
            children: [
              {
                type: 'div',
                props: {
                  style: {
                    display: 'flex',
                    width: '16px',
                    height: '16px',
                    borderRadius: '50%',
                    backgroundColor: '#8ddb99',
                  },
                },
              },
              {
                type: 'div',
                props: {
                  style: { display: 'flex', fontFamily: 'JetBrains Mono', fontSize: '26px', color: '#e4e6f0', fontWeight: 600 },
                  children: 'barto',
                },
              },
            ],
          },
        },
        {
          type: 'div',
          props: {
            style: { display: 'flex', flexDirection: 'column', gap: '22px', flex: 1 },
            children: [
              badge
                ? {
                    type: 'div',
                    props: {
                      style: {
                        display: 'flex',
                        fontFamily: 'JetBrains Mono',
                        fontSize: '22px',
                        color: '#ff8f6b',
                        backgroundColor: 'rgba(255,143,107,0.12)',
                        border: '2px solid rgba(255,143,107,0.35)',
                        borderRadius: '999px',
                        padding: '8px 22px',
                        alignSelf: 'flex-start',
                      },
                      children: badge,
                    },
                  }
                : null,
              {
                type: 'div',
                props: {
                  style: {
                    display: 'flex',
                    fontFamily: 'JetBrains Mono',
                    fontSize: '58px',
                    fontWeight: 700,
                    color: '#e4e6f0',
                    lineHeight: 1.15,
                  },
                  children: title,
                },
              },
              {
                type: 'div',
                props: {
                  style: {
                    display: 'flex',
                    fontFamily: 'Inter',
                    fontSize: '27px',
                    color: '#9195ab',
                    maxWidth: '980px',
                    lineHeight: 1.5,
                  },
                  children: subtitle,
                },
              },
            ].filter(Boolean),
          },
        },
        {
          type: 'div',
          props: {
            style: {
              display: 'flex',
              fontFamily: 'JetBrains Mono',
              fontSize: '22px',
              color: '#93c5ff',
            },
            children: `${person.name} · Medellín, Colombia`,
          },
        },
      ],
    },
  };
}

export const GET: APIRoute = async ({ props }) => {
  const svg = await satori(buildTree(props as OgProps) as never, {
    width: 1200,
    height: 630,
    fonts: [
      { name: 'Inter', data: interFont, weight: 400, style: 'normal' },
      { name: 'JetBrains Mono', data: monoFont, weight: 700, style: 'normal' },
    ],
  });

  const resvg = new Resvg(svg, { fitTo: { mode: 'width', value: 1200 } });
  const png = resvg.render().asPng();

  return new Response(new Uint8Array(png), {
    headers: { 'Content-Type': 'image/png', 'Cache-Control': 'public, max-age=31536000, immutable' },
  });
};
