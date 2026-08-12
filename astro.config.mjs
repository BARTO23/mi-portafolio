// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';
import mdx from '@astrojs/mdx';

// Live Vercel URL until a custom domain is purchased — update here (single
// point of truth for canonical/sitemap/OG) once a real domain is pointed.
const SITE = 'https://mi-portafolio-gamma-sand.vercel.app';

// https://astro.build/config
export default defineConfig({
  site: SITE,
  output: 'static',
  trailingSlash: 'never',
  i18n: {
    locales: ['es', 'en'],
    defaultLocale: 'es',
    routing: {
      prefixDefaultLocale: true,
    },
  },
  integrations: [
    sitemap({
      i18n: {
        defaultLocale: 'es',
        locales: { es: 'es', en: 'en' },
      },
      filter: (page) => page !== `${SITE}/`,
    }),
    mdx(),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});
