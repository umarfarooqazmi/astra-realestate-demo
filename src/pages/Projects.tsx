import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { site } from '../config/site.config';
import { projects } from '../data/projects';
import type { ProjectStatus, ProjectType } from '../types';
import ProjectCard from '../components/ProjectCard';
import SectionHeading from '../components/SectionHeading';
import CTASection from '../components/CTASection';
import Icon from '../components/Icon';
import Seo from '../components/Seo';
import { cx } from '../lib/utils';
import { lockScroll } from '../lib/smooth';

const f = site.projectsPage.filters;

export default function Projects() {
  const [params, setParams] = useSearchParams();
  const [sheet, setSheet] = useState(false);
  const pool = useMemo(() => projects.filter((p) => site.features.showCompletedProjects || p.status !== 'completed'), []);

  const statuses = useMemo(() => [...new Set(pool.map((p) => p.status))] as ProjectStatus[], [pool]);
  const types = useMemo(() => [...new Set(pool.flatMap((p) => p.type))] as ProjectType[], [pool]);
  const cities = useMemo(() => [...new Set(pool.map((p) => p.location.city))], [pool]);
  const bhks = useMemo(() => [...new Set(pool.flatMap((p) => p.bhk))].sort(), [pool]);

  const status = params.get('status') ?? '';
  const type = params.get('type') ?? '';
  const city = params.get('location') ?? '';
  const bhk = params.get('bhk') ?? '';
  const budget = Number(params.get('budget') ?? 0);
  const sort = params.get('sort') ?? 'featured';

  const set = (k: string, v: string) => {
    const next = new URLSearchParams(params);
    if (v) next.set(k, v);
    else next.delete(k);
    setParams(next, { replace: true });
  };
  const reset = () => setParams({}, { replace: true });
  const activeCount = [status, type, city, bhk, budget ? '1' : ''].filter(Boolean).length;

  const results = useMemo(() => {
    const b = f.budgets[budget] ?? f.budgets[0];
    const list = pool.filter(
      (p) =>
        (!status || p.status === status) &&
        (!type || p.type.includes(type as ProjectType)) &&
        (!city || p.location.city === city) &&
        (!bhk || p.bhk.includes(Number(bhk))) &&
        (!budget || (p.priceFrom !== undefined && p.priceFrom >= b.min && p.priceFrom < b.max)),
    );
    // "Price on request" (no priceFrom) always sorts last
    return [...list].sort((a, z) => {
      if (sort === 'price-asc') return (a.priceFrom ?? Infinity) - (z.priceFrom ?? Infinity);
      if (sort === 'price-desc') return (z.priceFrom ?? -1) - (a.priceFrom ?? -1);
      if (sort === 'possession') return a.possessionSort - z.possessionSort;
      return Number(!!z.featured) - Number(!!a.featured);
    });
  }, [pool, status, type, city, bhk, budget, sort]);

  useEffect(() => {
    lockScroll(sheet);
    return () => lockScroll(false);
  }, [sheet]);

  const Group = ({ label, value, onChange, options }: { label: string; value: string; onChange: (v: string) => void; options: { v: string; l: string }[] }) => (
    <fieldset>
      <legend className="label">{label}</legend>
      <div className="flex flex-wrap gap-2">
        {[{ v: '', l: f.all }, ...options].map((o) => (
          <button key={o.v || 'all'} type="button" aria-pressed={value === o.v} onClick={() => onChange(o.v)} className={cx('chip', value === o.v && 'chip-active')}>
            {o.l}
          </button>
        ))}
      </div>
    </fieldset>
  );

  const filters = (
    <div className="space-y-7">
      <Group label={f.status} value={status} onChange={(v) => set('status', v)} options={statuses.map((s) => ({ v: s, l: site.labels.status[s] }))} />
      <Group label={f.type} value={type} onChange={(v) => set('type', v)} options={types.map((t) => ({ v: t, l: site.labels.types[t] }))} />
      <Group label={f.location} value={city} onChange={(v) => set('location', v)} options={cities.map((c) => ({ v: c, l: c }))} />
      <Group label={f.bhk} value={bhk} onChange={(v) => set('bhk', v)} options={bhks.map((b) => ({ v: String(b), l: `${b} BHK` }))} />
      {site.features.showPrices && (
        <Group label={f.budget} value={budget ? String(budget) : ''} onChange={(v) => set('budget', v)} options={f.budgets.slice(1).map((b, i) => ({ v: String(i + 1), l: b.label }))} />
      )}
    </div>
  );

  return (
    <>
      <Seo title={site.labels.ourProjects} description={site.projectsPage.intro} />
      <section className="container-site pb-10 pt-[calc(var(--nav-h)+3.5rem)] md:pt-[calc(var(--nav-h)+5rem)]">
        <SectionHeading as="h1" eyebrow={site.projectsPage.eyebrow} title={site.projectsPage.title} body={site.projectsPage.intro} />
      </section>

      <section className="container-site grid gap-10 pb-24 lg:grid-cols-12">
        <aside className="hidden lg:col-span-3 lg:block">
          <div className="sticky top-[calc(var(--nav-h)+1.5rem)]">
            <div className="mb-6 flex items-center justify-between">
              <h2 className="font-display text-xl">{f.title}</h2>
              {activeCount > 0 && (
                <button type="button" onClick={reset} className="text-[13px] font-semibold text-terra underline underline-offset-4">{f.reset}</button>
              )}
            </div>
            {filters}
          </div>
        </aside>

        <div className="lg:col-span-9">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-4 border-b border-line pb-5">
            <p className="text-[14px] text-mute" aria-live="polite">
              <span className="font-semibold text-ink">{results.length}</span> {f.results}
            </p>
            <div className="flex w-full items-center gap-3 sm:w-auto">
              <button type="button" onClick={() => setSheet(true)} className="btn-outline min-h-[44px] px-4 lg:hidden">
                <Icon name="filter" className="h-4 w-4" /> {site.ui.filtersOpen}
                {activeCount > 0 && <span className="ml-1 rounded-full bg-terra px-2 text-[11px] text-stone">{activeCount}</span>}
              </button>
              <label className="sr-only" htmlFor="sort">{f.sort}</label>
              <select id="sort" value={sort} onChange={(e) => set('sort', e.target.value === 'featured' ? '' : e.target.value)} className="field min-h-[44px] min-w-0 flex-1 py-2 pr-9 sm:w-auto sm:flex-none">
                {f.sorts.filter((s) => site.features.showPrices || !s.value.startsWith('price')).map((s) => (
                  <option key={s.value} value={s.value}>{s.label}</option>
                ))}
              </select>
            </div>
          </div>

          {results.length ? (
            <motion.div layout className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
              <AnimatePresence mode="popLayout">
                {results.map((p, i) => (
                  <motion.div key={p.slug} layout initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: 0.97 }} transition={{ duration: 0.45 }}>
                    <ProjectCard project={p} priority={i < 2} />
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>
          ) : (
            <div className="border border-dashed border-line p-12 text-center">
              <p className="text-mute">{f.empty}</p>
              <button type="button" onClick={reset} className="btn-outline mt-6">{f.reset}</button>
            </div>
          )}
        </div>
      </section>

      {/* Mobile filter bottom sheet (portaled so page transforms never offset it) */}
      {createPortal(
      <AnimatePresence>
        {sheet && (
          <motion.div className="fixed inset-0 z-[60] bg-ink/50 lg:hidden" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setSheet(false)}>
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label={f.title}
              onClick={(e) => e.stopPropagation()}
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'spring', damping: 32, stiffness: 320 }}
              drag="y"
              dragConstraints={{ top: 0, bottom: 0 }}
              dragElastic={{ top: 0, bottom: 0.6 }}
              onDragEnd={(_, info) => info.offset.y > 120 && setSheet(false)}
              className="absolute inset-x-0 bottom-0 flex max-h-[88vh] flex-col rounded-t-[14px] bg-stone"
            >
              <div className="mx-auto mt-3 h-1 w-10 rounded-full bg-ink/20" />
              <div className="flex items-center justify-between px-5 py-4">
                <h2 className="font-display text-2xl">{f.title}</h2>
                <button type="button" onClick={() => setSheet(false)} className="flex h-11 w-11 items-center justify-center" aria-label={site.ui.close}>
                  <Icon name="close" />
                </button>
              </div>
              <div className="flex-1 overflow-y-auto px-5 pb-6" data-lenis-prevent>
                {filters}
              </div>
              <div className="flex gap-3 border-t border-line p-4 pb-safe">
                <button type="button" onClick={reset} className="btn-outline flex-1">{f.reset}</button>
                <button type="button" onClick={() => setSheet(false)} className="btn-dark flex-1">
                  {f.apply} ({results.length})
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>,
      document.body,
      )}

      <CTASection title={site.projectPage.enquiryTitle} body={site.projectPage.enquiryBody} />
    </>
  );
}
