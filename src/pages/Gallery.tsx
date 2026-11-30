import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { site } from '../config/site.config';
import { galleryItems } from '../data/gallery';
import { projects } from '../data/projects';
import type { GalleryCategory } from '../types';
import Seo from '../components/Seo';
import SectionHeading from '../components/SectionHeading';
import Lightbox from '../components/Lightbox';
import { Img } from '../components/primitives';
import { cx } from '../lib/utils';

const ratios = ['4/5', '1/1', '4/3', '3/4', '5/4'];

export default function Gallery() {
  const g = site.galleryPage;
  const [project, setProject] = useState('');
  const [cat, setCat] = useState<GalleryCategory | ''>('');
  const [lb, setLb] = useState<number | null>(null);

  const visibleProjects = projects.filter((p) => site.features.showCompletedProjects || p.status !== 'completed');
  const items = useMemo(
    () =>
      galleryItems.filter(
        (i) =>
          (!i.project || visibleProjects.some((p) => p.slug === i.project)) &&
          (!project || (project === '_general' ? !i.project : i.project === project)) &&
          (!cat || i.category === cat),
      ),
    [project, cat, visibleProjects],
  );
  const cats = Object.keys(g.categories) as GalleryCategory[];

  return (
    <>
      <Seo title={g.eyebrow} description={g.title} />
      <section className="container-site pb-10 pt-[calc(var(--nav-h)+3.5rem)] md:pt-[calc(var(--nav-h)+5rem)]">
        <SectionHeading as="h1" eyebrow={g.eyebrow} title={g.title} />
        <div className="mt-10 space-y-4">
          <div className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 sm:mx-0 sm:flex-wrap sm:px-0" role="group" aria-label={site.projectsPage.filters.location}>
            {[{ v: '', l: g.allProjects }, ...visibleProjects.map((p) => ({ v: p.slug, l: p.name })), { v: '_general', l: g.general }].map((o) => (
              <button key={o.v || 'all'} type="button" aria-pressed={project === o.v} onClick={() => setProject(o.v)} className={cx('chip shrink-0', project === o.v && 'chip-active')}>
                {o.l}
              </button>
            ))}
          </div>
          <div className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 sm:mx-0 sm:px-0" role="group">
            {[{ v: '' as const, l: g.allCategories }, ...cats.map((c) => ({ v: c, l: g.categories[c] }))].map((o) => (
              <button key={o.v || 'all'} type="button" aria-pressed={cat === o.v} onClick={() => setCat(o.v)} className={cx('chip shrink-0 border-transparent', cat === o.v ? 'bg-ink text-stone' : 'text-mute')}>
                {o.l}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="container-site pb-24">
        <motion.ul layout className="columns-2 gap-3 sm:gap-4 lg:columns-3">
          <AnimatePresence>
            {items.map((it, i) => (
              <motion.li key={it.src + (it.project ?? '')} layout initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="mb-3 break-inside-avoid sm:mb-4">
                <button type="button" onClick={() => setLb(i)} className="img-zoom group relative block w-full" aria-label={`${it.alt} — ${site.ui.openFullscreen}`}>
                  <Img src={it.src} alt={it.alt} ratio={ratios[i % ratios.length]} sizes="(max-width: 1024px) 50vw, 33vw" />
                  <span className="absolute bottom-0 left-0 right-0 translate-y-1 bg-gradient-to-t from-ink/70 to-transparent p-3 text-left text-[12px] text-stone opacity-0 transition duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                    {g.categories[it.category]}
                    {it.project && ` · ${projects.find((p) => p.slug === it.project)?.name}`}
                  </span>
                </button>
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>
        <p className="mt-8 text-[12.5px] text-mute">{site.disclaimers.images}</p>
      </section>
      <Lightbox items={items} index={lb} onClose={() => setLb(null)} onIndex={setLb} />
    </>
  );
}
