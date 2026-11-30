import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { site } from '../config/site.config';
import { getProject, projects } from '../data/projects';
import Seo from '../components/Seo';
import NotFound from './NotFound';
import StatusBadge from '../components/StatusBadge';
import Icon from '../components/Icon';
import Lightbox from '../components/Lightbox';
import AmenityGrid from '../components/AmenityGrid';
import FloorPlanTabs from '../components/FloorPlanTabs';
import EMICalculator from '../components/EMICalculator';
import ProjectCard from '../components/ProjectCard';
import ProjectModelSection from '../components/ProjectModelSection';
import BrochureGate from '../components/BrochureGate';
import CTASection from '../components/CTASection';
import { CallButton, SiteVisitButton, WhatsAppButton } from '../components/CTAButtons';
import { Img, Reveal, ReraNote } from '../components/primitives';
import { projectVars } from '../lib/utils';

export default function ProjectDetail() {
  const { slug = '' } = useParams();
  const p = getProject(slug);
  const [lb, setLb] = useState<number | null>(null);
  if (!p || (!site.features.showCompletedProjects && p.status === 'completed')) return <NotFound />;

  const t = site.projectPage;
  const L = site.labels;
  const vars = projectVars(p);
  const similar = projects
    .filter((x) => x.slug !== p.slug && (site.features.showCompletedProjects || x.status !== 'completed'))
    .sort((a, b) => Number(b.type.some((ty) => p.type.includes(ty))) - Number(a.type.some((ty) => p.type.includes(ty))) || Number(b.location.city === p.location.city) - Number(a.location.city === p.location.city))
    .slice(0, 3);

  const facts = [
    { k: L.configuration, v: p.configuration },
    { k: L.carpetArea, v: p.carpetArea },
    ...(site.features.showPrices ? [{ k: L.price, v: p.priceDisplay }] : []),
    { k: L.possession, v: p.possession },
    { k: L.towersUnits, v: p.towersUnits },
    ...(p.landArea ? [{ k: L.landArea, v: p.landArea }] : []),
  ];

  const H = ({ id, children }: { id: string; children: string }) => (
    <Reveal>
      <h2 id={`${id}-h`} className="t-h2 mb-10">{children}</h2>
    </Reveal>
  );

  return (
    <>
      <Seo title={`${p.name}, ${p.location.locality}`} description={`${p.configuration} at ${p.location.full}. ${site.features.showPrices ? p.priceDisplay + '. ' : ''}${p.tagline}`} image={p.cover} type="article" />

      {/* Hero gallery */}
      <section className="pt-[var(--nav-h)]">
        <div className="container-site pb-8 pt-8 md:pt-12">
          <nav aria-label="Breadcrumb" className="text-[13px] text-mute">
            <Link to="/projects" className="hover:text-ink">{L.ourProjects}</Link> <span aria-hidden>/</span> <span className="text-ink">{p.name}</span>
          </nav>
          <div className="mt-6 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-3xl">
              <div className="flex flex-wrap items-center gap-3">
                <StatusBadge status={p.status} />
                <span className="flex items-center gap-1.5 text-[14px] text-mute"><Icon name="pin" className="h-4 w-4" />{p.location.full}</span>
              </div>
              <h1 className="t-display mt-5">{p.name}</h1>
              <p className="lede mt-4">{p.tagline}</p>
            </div>
            <div className="flex flex-wrap gap-3">
              <SiteVisitButton vars={vars} />
              <BrochureGate project={p} />
            </div>
          </div>
        </div>
        <div className="container-site grid grid-cols-4 gap-2 sm:gap-3">
          {p.gallery.slice(0, 3).map((g, i) => (
            <button
              key={g.src}
              type="button"
              onClick={() => setLb(i)}
              className={`img-zoom relative overflow-hidden ${i === 0 ? 'col-span-4 md:col-span-3 md:row-span-2' : 'col-span-2 md:col-span-1'}`}
              aria-label={`${g.alt} — ${site.ui.openFullscreen}`}
            >
              <Img src={g.src} alt={g.alt} ratio={i === 0 ? '16/9' : '4/3'} eager={i === 0} className="h-full" sizes={i === 0 ? '(max-width: 768px) 100vw, 75vw' : '25vw'} />
              {i === 2 && p.gallery.length > 3 && (
                <span className="absolute inset-0 flex items-center justify-center bg-ink/45 font-display text-2xl text-stone">+{p.gallery.length - 3}</span>
              )}
            </button>
          ))}
        </div>
        <Lightbox items={p.gallery} index={lb} onClose={() => setLb(null)} onIndex={setLb} />
      </section>

      {/* Overview */}
      <section id="overview" aria-labelledby="overview-h" className="container-site grid gap-12 py-20 md:py-28 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <H id="overview">{t.sections.overview}</H>
          <Reveal>
            <p className="text-[18px] leading-relaxed text-ink/85">{p.overview}</p>
          </Reveal>
          <dl className="mt-12 grid grid-cols-2 gap-px bg-line sm:grid-cols-3">
            {facts.map((f) => (
              <div key={f.k} className="bg-stone p-5">
                <dt className="text-[12px] font-semibold uppercase tracking-[0.14em] text-mute">{f.k}</dt>
                <dd className="mt-2 font-display text-[1.2rem] leading-snug">{f.v}</dd>
              </div>
            ))}
          </dl>
          <ReraNote rera={p.rera} className="mt-6" />
        </div>
        {/* Sticky enquiry panel (desktop) */}
        <aside className="lg:col-span-4 lg:col-start-9">
          <div className="border border-line bg-paper p-7 lg:sticky lg:top-[calc(var(--nav-h)+1.5rem)]">
            <p className="font-display text-2xl">{t.enquiryTitle}</p>
            <p className="mt-2 text-[14px] text-mute">{t.enquiryBody}</p>
            {site.features.showPrices && <p className="mt-6 font-display text-3xl text-terra">{p.priceDisplay}</p>}
            <div className="mt-6 grid gap-3">
              <SiteVisitButton vars={vars} className="w-full" />
              <WhatsAppButton template="price" vars={vars} label={site.ui.askPrice} variant="dark" className="w-full" />
              <CallButton className="w-full" label={`${site.cta.call} ${site.contact.phoneDisplay}`} />
            </div>
            <p className="mt-5 text-[12px] leading-relaxed text-mute">{site.disclaimers.prices}</p>
          </div>
        </aside>
      </section>

      {/* 3D */}
      <section id="model" aria-label={t.sections.model}>
        <ProjectModelSection project={p} />
      </section>

      <div className="container-site">
        {/* Highlights */}
        <section id="highlights" aria-labelledby="highlights-h" className="py-20 md:py-28">
          <H id="highlights">{t.sections.highlights}</H>
          <ul className="grid gap-x-10 md:grid-cols-2">
            {p.highlights.map((h, i) => (
              <Reveal as="li" key={h} delay={(i % 2) * 0.05} className="flex gap-4 border-t border-line py-5">
                <Icon name="check" className="mt-0.5 h-5 w-5 shrink-0 text-teal" />
                <span className="text-[16px]">{h}</span>
              </Reveal>
            ))}
          </ul>
        </section>

        {/* Amenities */}
        <section id="amenities" aria-labelledby="amenities-h" className="pb-20 md:pb-28">
          <H id="amenities">{t.sections.amenities}</H>
          <AmenityGrid keys={p.amenities} />
        </section>

        {/* Floor plans */}
        <section id="floor-plans" aria-labelledby="floor-plans-h" className="pb-20 md:pb-28">
          <H id="floor-plans">{t.sections.floorPlans}</H>
          <FloorPlanTabs plans={p.floorPlans} project={p} />
        </section>

        {/* Location */}
        <section id="location" aria-labelledby="location-h" className="pb-20 md:pb-28">
          <H id="location">{t.sections.location}</H>
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="relative aspect-[4/3] overflow-hidden bg-line/40 sm:aspect-[16/10]">
                <iframe
                  title={`${site.ui.mapTitle}: ${p.name}`}
                  src={p.mapEmbedUrl}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="absolute inset-0 h-full w-full border-0 grayscale-[35%]"
                />
              </div>
              <a href={p.directionsUrl} target="_blank" rel="noopener noreferrer" className="btn-ghost mt-5">
                <Icon name="pin" className="h-4 w-4" /> {site.cta.directions}
              </a>
            </div>
            <ul className="lg:col-span-5">
              {p.locationAdvantages.map((l) => (
                <li key={l.label} className="flex items-center gap-4 border-b border-line py-4 first:border-t">
                  <Icon name={l.kind} className="h-6 w-6 shrink-0 text-teal" strokeWidth={1.25} />
                  <span className="flex-1 text-[15px]">{l.label}</span>
                  <span className="text-right">
                    <span className="block font-display text-lg leading-none">{l.distance}</span>
                    {l.time && <span className="text-[12px] text-mute">{l.time}</span>}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Specifications */}
        <section id="specifications" aria-labelledby="specifications-h" className="pb-20 md:pb-28">
          <H id="specifications">{t.sections.specs}</H>
          <div className="grid gap-px bg-line sm:grid-cols-2 lg:grid-cols-3">
            {p.specifications.map((s) => (
              <div key={s.group} className="bg-stone p-6 sm:p-8">
                <h3 className="font-display text-xl">{s.group}</h3>
                <ul className="mt-4 space-y-2 text-[14px] leading-relaxed text-mute">
                  {s.items.map((it) => (
                    <li key={it} className="flex gap-2"><span className="mt-2.5 h-px w-3 shrink-0 bg-brass" />{it}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="mt-10 flex flex-wrap gap-3">
            <BrochureGate project={p} className="btn-dark" />
            <SiteVisitButton vars={vars} variant="outline" />
          </div>
        </section>

        {/* EMI */}
        {site.features.showEMICalculator && p.priceFrom && (
          <section id="emi" aria-labelledby="emi-h" className="pb-20 md:pb-28">
            <H id="emi">{t.sections.emi}</H>
            <EMICalculator defaultAmount={Math.round((p.priceFrom * 0.8) / 100000) * 100000} />
          </section>
        )}

        {/* Disclaimer */}
        <section className="border-t border-line py-10 text-[12.5px] leading-relaxed text-mute">
          <ReraNote rera={p.rera} />
          <p className="mt-3">{site.footer.reraDisclaimer}</p>
        </section>
      </div>

      {/* Similar */}
      <section className="bg-paper py-20 md:py-28">
        <div className="container-site">
          <H id="similar">{t.sections.similar}</H>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {similar.map((s) => (
              <ProjectCard key={s.slug} project={s} />
            ))}
          </div>
        </div>
      </section>

      <CTASection title={`${site.cta.siteVisit} — ${p.name}`} body={t.enquiryBody} vars={vars} image={p.gallery[1]?.src} imageAlt={p.gallery[1]?.alt} />
    </>
  );
}
