// Converts the reviewed source photos (in _raw/ and _raw2/, not committed) into WebP under public/images.
// Source JPGs go in _raw/ (git-ignored). Each entry of scripts/photo-map.json maps an output path to a source key (optionally with a crop).
import sharp from 'sharp'; import fs from 'fs'; import path from 'path';
const map = JSON.parse(fs.readFileSync('scripts/photo-map.json', 'utf8'));
const src = k => ['_raw', '_raw2'].map(d => `${d}/${k}.jpg`).find(fs.existsSync);
for (const [out, spec] of Object.entries(map)) {
  const o = typeof spec === 'string' ? { key: spec } : spec;
  const file = src(o.key); if (!file) { console.warn('missing', o.key); continue; }
  let img = sharp(file);
  if (o.cropBottomPct) { const m = await sharp(file).metadata(); img = sharp(file).extract({ left: 0, top: 0, width: m.width, height: Math.round(m.height * (1 - o.cropBottomPct)) }); }
  const buf = await img.toBuffer();
  const base = path.join('public/images', out); fs.mkdirSync(path.dirname(base), { recursive: true });
  await sharp(buf).resize({ width: 1600, withoutEnlargement: true }).webp({ quality: 72 }).toFile(base + '.webp');
  await sharp(buf).resize({ width: 720, withoutEnlargement: true }).webp({ quality: 68 }).toFile(base + '-sm.webp');
}
console.log('optimized', Object.keys(map).length);
