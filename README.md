# Astra Estates — 3D scroll real-estate demo

A rebrandable, fully static showcase site for an Indian real-estate developer or broker, with a
scroll-driven 3D hero, per-project 3D site models with hotspots, and WhatsApp/call-first lead capture.
**Astra Estates is a fictional demo brand.** All RERA numbers, phone numbers, awards and statistics are samples.

- **Live site:** https://astra-realestate-demo.vercel.app
- **Repository:** https://github.com/umarfarooqazmi/astra-realestate-demo

## Stack

React 18 · Vite 5 · TypeScript · Tailwind CSS 3 · React Router 6 · Three.js via React Three Fiber + drei ·
GSAP ScrollTrigger · Lenis smooth scroll · Framer Motion · react-helmet-async. No backend, no database,
no analytics, no API keys. Google Maps is the only external embed (iframe, lazy-loaded).

## Run, build, deploy

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # type-check + production build to dist/
npm run preview    # serve dist/ at http://localhost:4173
```

Deploy on Vercel (preset **Vite**, build `npm run build`, output `dist`). `vercel.json` rewrites every
route to `index.html`, so deep links such as `/projects/astra-solace` work on refresh.

```bash
npx vercel          # preview deployment
npx vercel --prod   # production
```

Or import the GitHub repo at https://vercel.com/new — every push to `main` then redeploys automatically.

## Project structure

```
src/
  config/site.config.ts   ← brand, theme tokens, fonts, contact, WhatsApp templates, toggles, ALL copy
  data/                   ← projects, amenities, testimonials, company (team, milestones, awards, FAQs), gallery
  types.ts                ← Project / FloorPlan / Hotspot types
  lib/utils.ts            ← WhatsApp/tel links, ₹ formatting, 3D capability checks, theme injection
  lib/smooth.ts           ← Lenis + GSAP ScrollTrigger setup
  three/                  ← Scene3D, ScrollCameraRig, Hotspot, Loader3D, SiteModel (procedural architecture), HeroScene, ProjectScene
  components/             ← HeroScroll, ProjectModelSection, WhatsApp/Call/SiteVisit buttons, MobileActionBar,
                            CTASection, ProjectCard, StatusBadge, AmenityGrid, FloorPlanTabs,
                            Lightbox, BrochureGate, SectionHeading, Nav, Footer, Seo, primitives (Img, Reveal, Tilt…)
  pages/                  ← Home, Projects, ProjectDetail, About, Amenities, NRI, Gallery, Testimonials, Contact, Credits, NotFound
public/
  images/{hero,projects/<slug>,interiors,amenities,floorplans,location,office,gallery}/
  brochures/<slug>.pdf
  models/                 ← drop optional .glb models here
scripts/                  ← image optimiser, floor-plan SVG + brochure PDF generators, credits builder
```

## Feature toggles (`site.features`)

| Toggle | Off means |
|---|---|
| `enable3D` | No WebGL anywhere — hero becomes a parallax image sequence, project 3D becomes image + hotspot list |
| `showPrices` | Prices, budget filter and price sorts hidden |
| `showNRISection` | `/nri` 404s, nav link hidden |
| `showCompletedProjects` | Completed projects removed from listings, filters, gallery, footer and About |
| `showTestimonials` | `/testimonials` 404s, Home section and nav link hidden |

3D is also skipped automatically when WebGL is missing, `prefers-reduced-motion` is set, or the device looks
low-end (`deviceMemory < 3`, `< 4` CPU cores or Save-Data). Append `?3d=0` / `?3d=1` to any URL to force it off/on for testing.

## Adding a project

1. Add an object to `src/data/projects.ts` (copy an existing one; every field is typed in `src/types.ts`).
2. Put images in `public/images/projects/<slug>/` as `cover.webp` + `cover-sm.webp` (1600px and 720px wide),
   `01.webp`/`01-sm.webp`, … — or add entries to `scripts/photo-map.json` and run `npm run images`.
3. Floor plans: any SVG/WebP path in `floorPlans[].image` (`npm run floorplans` regenerates the demo SVGs).
4. Brochure: put a PDF at `public/brochures/<slug>.pdf` (or run `npm run brochures` for demo PDFs).
5. The route `/projects/<slug>`, listing card, filters, gallery, footer link and SEO tags appear automatically.

## Swapping the 3D model and hotspots

- **Procedural (default):** set `procedural: { style: 'tower' | 'slab' | 'villa' | 'office' | 'plots', towers, floors, clubhouse, pool }`.
- **Your own model:** export a GLB (Draco or Meshopt compressed, ideally < 5 MB, no people/figures/statues),
  place it in `public/models/`, and set `model3D: '/models/your-file.glb'`. It is centred on the same origin
  as the procedural site; scale it in your 3D tool so the footprint spans about 20 units.
  Draco decoding uses drei's default decoder CDN; to self-host, copy the decoder to `public/draco/` and pass the path to `useGLTF` in `src/three/SiteModel.tsx`.
- **Hotspots:** `hotspots: [{ id, label, position: [x, y, z], scrollPoint: 0–1, target: 'amenities' }]`.
  `scrollPoint` is how far through the 3D section the label appears; `target` is a section id on the page
  (`overview`, `highlights`, `amenities`, `floor-plans`, `location`, `specifications`).
- The home hero camera path lives in `src/three/HeroScene.tsx` (`desktopKeys` / `mobileKeys`).

## Rebrand for a new client — checklist

- [ ] `site.brand`: name, short name, legal name, tagline, founded year, `businessType` (`developer` / `broker` switches "Projects" ↔ "Listings")
- [ ] Logo: replace `public/images/logo-mark.svg` and `public/favicon.svg`
- [ ] `site.theme.colors` (hex) and `site.theme.fonts` (+ Google Fonts URL)
- [ ] `site.contact`: phone, WhatsApp number (digits, with country code), email, address, hours, map embed + directions URLs, socials
- [ ] `site.whatsappTemplates`: wording of every pre-filled message
- [ ] `site.home`, `site.about`, `site.nri`, `site.footer`, `site.seo` copy (incl. `seo.siteUrl` and OG image)
- [ ] `site.features` toggles
- [ ] `src/data/projects.ts`: real projects, **real MahaRERA numbers**, prices, possession dates, map URLs
- [ ] `src/data/company.ts`: team (initials cards), milestones, **verified** awards, FAQs
- [ ] `src/data/testimonials.ts`: real, consented testimonials
- [ ] Replace all photos in `public/images/` (same filenames) and update `CREDITS.md` / `src/data/credits.json`
- [ ] Replace brochures in `public/brochures/`
- [ ] Remove "demo"/"sample" notes from `site.labels.reraSample`, `site.footer.demoNote`, `site.home.statsNote`, awards note
- [ ] Update `index.html` `<title>` / description fallback and `theme-color`
- [ ] Review every new image against the content rules below

## Content rules followed

Photos are real, licensed Unsplash images downloaded locally (see `CREDITS.md`), not hot-linked or AI-generated.
Every image and 3D scene was reviewed: no women or girls (including reflections, wall art, mannequins), no
immodest imagery, no alcohol or nightlife, no smoking, gambling, concerts or dancing, no idols, statues or
religious symbols. People-free shots throughout; team members appear as initials, never photos. Rejected
candidates included CGI renders, a villa with a sculpture, retail windows with mannequins/posters, crowded
train platforms and a festival scene; one sea-link photo was cropped to remove a distant crowd.

No neutral placeholders were needed. Floor plans are demo SVG diagrams; brochures are generated demo PDFs.

## Halal-friendly by design

The site deliberately has no home-loan, EMI, interest or partner-bank content. Payment is presented as
interest-free, construction-linked instalments paid directly to the developer (see the FAQ on the Contact page).
If you add financing content for a client, keep it free of interest-based products.

## Notes & limitations

- Per-project SEO/Open Graph tags are set client-side (react-helmet-async). Crawlers that execute JS read them;
  for link-preview bots that don't, add prerendering (e.g. `vite-plugin-prerender`) when going live.
- The enquiry form never "submits" anywhere — it opens WhatsApp or the visitor's email app with a pre-filled message.
- Images and 3D views are representative; prices are indicative; nothing on the site is a legal offer.
