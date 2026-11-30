// Builds src/data/credits.json and CREDITS.md from the reviewed photo list (scripts/photo-map.json + candidates*.json).
import fs from 'fs';
const map = JSON.parse(fs.readFileSync('scripts/photo-map.json', 'utf8'));
const cands = [...JSON.parse(fs.readFileSync('scripts/candidates.json', 'utf8')), ...JSON.parse(fs.readFileSync('scripts/candidates2.json', 'utf8'))];
const byKey = Object.fromEntries(cands.map(([key, img, slug, author]) => [key, { img, slug, author }]));
const rows = Object.entries(map).map(([out, spec]) => {
  const key = typeof spec === 'string' ? spec : spec.key;
  const c = byKey[key];
  return { file: `/images/${out}.webp`, author: c.author, url: `https://unsplash.com/photos/${c.slug}`, edited: typeof spec !== 'string' };
});
fs.writeFileSync('src/data/credits.json', JSON.stringify(rows, null, 1));
const md = `# Credits

## Photography

All photographs are from [Unsplash](https://unsplash.com) and used under the [Unsplash License](https://unsplash.com/license)
(free to use, commercial use allowed, no permission needed; attribution appreciated). Files were downloaded, resized and
converted to WebP; they are **not hot-linked**. Each image was reviewed against the content rules in the README
(no people where avoidable, no women, no alcohol, no idols/statues, no immodest imagery, checked for wall art and reflections).

Images are **representative only** and do not depict real Astra Estates projects (Astra Estates is a fictional demo brand).

| File | Photographer | Source |
|---|---|---|
${rows.map((r) => `| \`${r.file}\`${r.edited ? ' (cropped)' : ''} | ${r.author} | ${r.url} |`).join('\n')}

## 3D models

No third-party 3D models are used. All 3D architecture (towers, podiums, villas, office block, plots, clubhouse, pool,
trees and the hero interior) is **procedurally generated in code** in \`src/three/SiteModel.tsx\` using Three.js primitives.
Scenes contain no human figures, statues or artwork.

## Floor plans & brochures

Floor plan SVGs in \`public/images/floorplans/\` and brochure PDFs in \`public/brochures/\` were generated for this demo by
\`scripts/make-floorplans.mjs\` and \`scripts/make-brochures.mjs\`.

## Fonts & libraries

Fraunces and Manrope via Google Fonts (SIL Open Font License). React, Three.js, React Three Fiber, drei, GSAP, Lenis,
Framer Motion, Tailwind CSS — see \`package.json\` for versions and their respective licenses.
`;
fs.writeFileSync('CREDITS.md', md);
console.log('credits', rows.length);
