import { PDFDocument, StandardFonts, rgb, type PDFFont } from 'pdf-lib';
import { getCollection } from 'astro:content';
import { person } from '../data/person';
import { getUI, type Locale } from '../i18n/ui';

const MARGIN = 50;
const PAGE_W = 595.28;
const PAGE_H = 841.89;
const INK = rgb(0.11, 0.12, 0.16);
const MUTED = rgb(0.36, 0.38, 0.46);
const ACCENT = rgb(0.14, 0.35, 0.7);

function wrap(text: string, font: PDFFont, size: number, maxWidth: number): string[] {
  const words = text.split(/\s+/);
  const lines: string[] = [];
  let line = '';
  for (const word of words) {
    const trial = line ? `${line} ${word}` : word;
    if (font.widthOfTextAtSize(trial, size) > maxWidth && line) {
      lines.push(line);
      line = word;
    } else {
      line = trial;
    }
  }
  if (line) lines.push(line);
  return lines;
}

export async function buildCvPdf(lang: Locale): Promise<Uint8Array> {
  const t = getUI(lang);
  const projects = (await getCollection('projects')).sort((a, b) => a.data.order - b.data.order);
  const experience = (await getCollection('experience')).sort((a, b) => a.data.order - b.data.order);

  const doc = await PDFDocument.create();
  doc.setTitle(t.cv.title);
  doc.setAuthor(person.name);
  doc.setSubject(person.role[lang]);
  doc.setKeywords([...person.knowsAbout]);

  const regular = await doc.embedFont(StandardFonts.Helvetica);
  const bold = await doc.embedFont(StandardFonts.HelveticaBold);

  let page = doc.addPage([PAGE_W, PAGE_H]);
  let y = PAGE_H - MARGIN;
  const maxWidth = PAGE_W - MARGIN * 2;

  const newPage = () => {
    page = doc.addPage([PAGE_W, PAGE_H]);
    y = PAGE_H - MARGIN;
  };
  const ensure = (needed: number) => {
    if (y - needed < MARGIN) newPage();
  };
  const text = (
    str: string,
    { size = 10, font = regular, color = INK, gap = 14 }: { size?: number; font?: PDFFont; color?: ReturnType<typeof rgb>; gap?: number } = {},
  ) => {
    for (const line of wrap(str, font, size, maxWidth)) {
      ensure(gap);
      page.drawText(line, { x: MARGIN, y, size, font, color });
      y -= gap;
    }
  };
  const spacer = (h: number) => {
    ensure(h);
    y -= h;
  };
  const sectionHeading = (str: string) => {
    spacer(6);
    ensure(20);
    page.drawText(str.toUpperCase(), { x: MARGIN, y, size: 12, font: bold, color: ACCENT });
    y -= 6;
    page.drawLine({ start: { x: MARGIN, y }, end: { x: PAGE_W - MARGIN, y }, thickness: 0.75, color: rgb(0.85, 0.86, 0.9) });
    y -= 14;
  };

  // Header
  page.drawText(person.name, { x: MARGIN, y, size: 22, font: bold, color: INK });
  y -= 26;
  text(person.role[lang], { size: 12, color: MUTED, gap: 16 });
  text(
    `${lang === 'es' ? 'Medellín, Colombia' : 'Medellín, Colombia'} · ${person.email} · ${person.sameAs.join(' · ')}`,
    { size: 9, color: MUTED, gap: 16 },
  );

  // Summary
  sectionHeading(lang === 'es' ? 'Perfil' : 'Profile');
  text(getUI(lang).hero.lede.replace(/<\/?b>/g, ''), { size: 10, gap: 14 });

  // Experience
  sectionHeading(t.experience.title);
  for (const e of experience) {
    ensure(18);
    page.drawText(`${e.data.role[lang]} — ${e.data.org}`, { x: MARGIN, y, size: 11, font: bold, color: INK });
    y -= 14;
    text(e.data.dateRange[lang], { size: 9, color: MUTED, gap: 13 });
    text(e.data.description[lang], { size: 10, gap: 13 });
    for (const b of e.data.bullets) {
      text(`•  ${b[lang]}`, { size: 10, gap: 13 });
    }
    spacer(6);
  }

  // Projects
  sectionHeading(t.projects.title);
  for (const p of projects) {
    ensure(16);
    page.drawText(p.data.title, { x: MARGIN, y, size: 11, font: bold, color: INK });
    y -= 14;
    text(p.data.description[lang], { size: 10, gap: 13 });
    text(p.data.tags.join(' · '), { size: 9, color: MUTED, gap: 13 });
    if (p.data.repoUrl) text(p.data.repoUrl, { size: 9, color: ACCENT, gap: 13 });
    spacer(6);
  }

  // Skills
  sectionHeading(t.stack.title);
  text(person.knowsAbout.join(' · '), { size: 10, gap: 14 });

  return doc.save();
}
