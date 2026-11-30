// Generates demo brochure PDFs (2 pages each) from project data → public/brochures/<slug>.pdf
// Run with: npm run brochures   (uses Vite-free import of the TS data via a tiny transpile step)
import fs from 'fs';
import sharp from 'sharp';
import { PDFDocument, StandardFonts, rgb } from 'pdf-lib';
import ts from 'typescript';

const load = (p) => {
  const src = fs.readFileSync(p, 'utf8');
  const out = ts.transpileModule(src, { compilerOptions: { module: ts.ModuleKind.ES2020, target: ts.ScriptTarget.ES2020 } }).outputText;
  const tmp = `scripts/.tmp-${p.split('/').pop()}.mjs`;
  fs.writeFileSync(tmp, out.replace(/import type[^;]+;/g, ''));
  return tmp;
};
const { projects } = await import('./' + load('src/data/projects.ts').replace('scripts/', ''));
fs.readdirSync('scripts').filter((f) => f.startsWith('.tmp-')).forEach((f) => fs.unlinkSync('scripts/' + f));

const hex = (h) => rgb(parseInt(h.slice(1, 3), 16) / 255, parseInt(h.slice(3, 5), 16) / 255, parseInt(h.slice(5, 7), 16) / 255);
const C = { stone: hex('#EDE8E0'), ink: hex('#1C2321'), teal: hex('#1F3A36'), terra: hex('#A4553A'), brass: hex('#B08D57'), mute: hex('#5E6662') };
const clean = (s) => s.replace(/₹/g, 'Rs. ').replace(/≈/g, '~').replace(/[“”]/g, '"').replace(/[^\x00-\xFF–—’‘•…]/g, '');

function wrap(text, font, size, max) {
  const words = clean(text).split(' ');
  const lines = [];
  let line = '';
  for (const w of words) {
    const t = line ? `${line} ${w}` : w;
    if (font.widthOfTextAtSize(t, size) > max) { lines.push(line); line = w; } else line = t;
  }
  if (line) lines.push(line);
  return lines;
}

fs.mkdirSync('public/brochures', { recursive: true });
for (const p of projects) {
  const doc = await PDFDocument.create();
  doc.setTitle(`${p.name} — Brochure (demo)`);
  doc.setAuthor('Astra Estates (demo)');
  const serif = await doc.embedFont(StandardFonts.TimesRoman);
  const sans = await doc.embedFont(StandardFonts.Helvetica);
  const bold = await doc.embedFont(StandardFonts.HelveticaBold);
  const W = 595, H = 842; // A4

  // Page 1 — cover
  const p1 = doc.addPage([W, H]);
  p1.drawRectangle({ x: 0, y: 0, width: W, height: H, color: C.stone });
  const jpg = await sharp(`public${p.cover}.webp`).resize(1190, 900, { fit: 'cover' }).jpeg({ quality: 78 }).toBuffer();
  const im = await doc.embedJpg(jpg);
  p1.drawImage(im, { x: 0, y: H - 450, width: W, height: 450 });
  p1.drawText('ASTRA ESTATES', { x: 48, y: H - 500, size: 10, font: bold, color: C.teal });
  p1.drawText(clean(p.name), { x: 48, y: H - 560, size: 44, font: serif, color: C.ink });
  let y = H - 600;
  for (const l of wrap(p.tagline, serif, 18, W - 96)) { p1.drawText(l, { x: 48, y, size: 18, font: serif, color: C.mute }); y -= 24; }
  y -= 20;
  const facts = [['Location', p.location.full], ['Configuration', p.configuration], ['Carpet area', p.carpetArea], ['Price', p.priceDisplay], ['Possession', p.possession]];
  for (const [k, v] of facts) {
    p1.drawText(k.toUpperCase(), { x: 48, y, size: 8, font: bold, color: C.teal });
    p1.drawText(clean(v), { x: 170, y, size: 11, font: sans, color: C.ink });
    y -= 20;
  }
  p1.drawText(clean(`MahaRERA: ${p.rera}  (sample number — demo only, not a real registration)`), { x: 48, y: 40, size: 8, font: sans, color: C.mute });

  // Page 2 — details
  const p2 = doc.addPage([W, H]);
  p2.drawRectangle({ x: 0, y: 0, width: W, height: H, color: C.stone });
  y = H - 70;
  const head = (t) => { p2.drawText(t.toUpperCase(), { x: 48, y, size: 9, font: bold, color: C.teal }); y -= 22; };
  head('Overview');
  for (const l of wrap(p.overview, serif, 13, W - 96)) { p2.drawText(l, { x: 48, y, size: 13, font: serif, color: C.ink }); y -= 18; }
  y -= 18;
  head('Highlights');
  for (const h of p.highlights) { p2.drawText('•', { x: 48, y, size: 11, font: sans, color: C.brass }); for (const l of wrap(h, sans, 10.5, W - 120)) { p2.drawText(l, { x: 62, y, size: 10.5, font: sans, color: C.ink }); y -= 15; } y -= 3; }
  y -= 14;
  head('Connectivity');
  for (const l of p.locationAdvantages) { p2.drawText(clean(l.label), { x: 48, y, size: 10.5, font: sans, color: C.ink }); p2.drawText(clean(`${l.distance}${l.time ? ' · ' + l.time : ''}`), { x: 400, y, size: 10.5, font: sans, color: C.mute }); y -= 16; }
  y -= 14;
  head('Floor plans');
  for (const f of p.floorPlans) { p2.drawText(clean(`${f.label} — ${f.carpetArea}`), { x: 48, y, size: 10.5, font: sans, color: C.ink }); y -= 16; }
  y -= 18;
  head('Visit / enquire');
  ['Astra House, 4th Floor, Plot 21, Sector 17, Vashi, Navi Mumbai 400703', 'Phone / WhatsApp: +91 98200 00000 (demo)', 'sales@astra-estates.example (demo)'].forEach((l) => { p2.drawText(l, { x: 48, y, size: 10.5, font: sans, color: C.ink }); y -= 16; });
  const disc = 'DEMO BROCHURE. Astra Estates is a fictional brand. Images and plans are representative only and do not form part of any offer or contract. Prices are indicative and subject to change. RERA numbers shown are samples, not real registrations.';
  let dy = 70;
  for (const l of wrap(disc, sans, 8, W - 96)) { p2.drawText(l, { x: 48, y: dy, size: 8, font: sans, color: C.mute }); dy -= 11; }

  fs.writeFileSync(`public/brochures/${p.slug}.pdf`, await doc.save());
}
console.log('brochures', projects.length);
