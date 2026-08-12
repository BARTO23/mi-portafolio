import type { APIRoute } from 'astro';
import { buildCvPdf } from '../../lib/buildCvPdf';

export const prerender = true;

export const GET: APIRoute = async () => {
  const pdf = await buildCvPdf('es');
  return new Response(new Uint8Array(pdf), {
    headers: {
      'Content-Type': 'application/pdf',
      'Content-Disposition': 'inline; filename="juan-pablo-tobar-cv-es.pdf"',
    },
  });
};
