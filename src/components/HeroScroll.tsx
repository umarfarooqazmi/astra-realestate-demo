import { lazy, Suspense, useCallback, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { site } from '../config/site.config';
import { canUse3D, cx, img, prefersReducedMotion } from '../lib/utils';
import { ScrollTrigger, scrollToTarget } from '../lib/smooth';
import { SiteVisitButton } from './CTAButtons';
import Icon from './Icon';
import Loader3D from '../three/Loader3D';

const HeroScene = lazy(() => import('../three/HeroScene'));

/** Images used by the 2D fallback "image sequence" — one per camera stage. */
const fallbackFrames = [
  { src: '/images/hero/hero-mumbai-aerial', alt: 'Aerial view of the Mumbai skyline above green neighbourhoods' },
  { src: '/images/projects/astra-meridian/cover', alt: 'Curved residential tower facade against a blue sky' },
  { src: '/images/projects/astra-heights/03', alt: 'A grid of windows on a white residential facade' },
  { src: '/images/interiors/living-02', alt: 'Double-height living room opening to a courtyard' },
];
const RANGES: [number, number][] = [
  [0, 0.2],
  [0.24, 0.44],
  [0.48, 0.68],
  [0.77, 1],
];
const CUT = 0.73;

/**
 * Signature scroll hero. A tall section with a sticky stage; native scrolling drives a 0–1 progress value
 * that moves the 3D camera and syncs the text panels. Nothing is scroll-jacked — users scroll (or skip) freely.
 */
export default function HeroScroll() {
  const section = useRef<HTMLElement>(null);
  const progress = useRef(0);
  const panels = useRef<(HTMLDivElement | null)[]>([]);
  const frames = useRef<(HTMLDivElement | null)[]>([]);
  const fade = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLDivElement>(null);
  const [use3D] = useState(canUse3D);
  const [reduced] = useState(prefersReducedMotion);
  const [ready, setReady] = useState(false);
  const [load3D, setLoad3D] = useState(false);
  const stages = site.home.heroStages;

  // Defer the heavy 3D chunk until after first paint / idle
  useEffect(() => {
    if (!use3D) return;
    const w = window as Window & { requestIdleCallback?: (cb: () => void, o?: object) => number };
    const id = w.requestIdleCallback ? w.requestIdleCallback(() => setLoad3D(true), { timeout: 1200 }) : window.setTimeout(() => setLoad3D(true), 300);
    return () => window.clearTimeout(id as number);
  }, [use3D]);

  const apply = useCallback((p: number) => {
    progress.current = p;
    RANGES.forEach(([a, b], i) => {
      const el = panels.current[i];
      if (!el) return;
      const span = b - a;
      const fadeIn = i === 0 ? 1 : Math.min(1, Math.max(0, (p - a) / (span * 0.25)));
      const fadeOut = i === RANGES.length - 1 ? 1 : Math.min(1, Math.max(0, (b - p) / (span * 0.25)));
      const o = Math.min(fadeIn, fadeOut);
      el.style.opacity = String(o);
      el.style.transform = `translate3d(0, ${(1 - fadeIn) * 40 - (1 - fadeOut) * 40}px, 0)`;
      el.style.pointerEvents = o > 0.5 ? 'auto' : 'none';
      el.setAttribute('aria-hidden', o > 0.5 ? 'false' : 'true');
      const fr = frames.current[i];
      if (fr) {
        const fo = i === 0 ? fadeOut : i === RANGES.length - 1 ? fadeIn : o;
        fr.style.opacity = String(fo);
        fr.style.transform = `scale(${1.12 - Math.min(1, (p - a + 0.1) / (span + 0.2)) * 0.12})`;
      }
    });
    if (fade.current) fade.current.style.opacity = String(Math.max(0, 1 - Math.abs(p - CUT) / 0.035));
    if (bar.current) bar.current.style.transform = `scaleY(${p})`;
  }, []);

  useEffect(() => {
    if (reduced || !section.current) return;
    const st = ScrollTrigger.create({
      trigger: section.current,
      start: 'top top',
      end: 'bottom bottom',
      onUpdate: (self) => apply(self.progress),
    });
    apply(0);
    return () => st.kill();
  }, [apply, reduced]);

  const ctas = (
    <div className="mt-8 flex flex-wrap gap-3">
      <Link to="/projects" className="btn-dark">
        {site.cta.explore} <Icon name="arrow" className="h-4 w-4" />
      </Link>
      <SiteVisitButton variant="outline" />
    </div>
  );

  // Reduced motion: a calm static hero, no scroll-driven sequence
  if (reduced) {
    return (
      <section className="relative pt-[var(--nav-h)]">
        <div className="container-site grid gap-10 py-14 md:grid-cols-12 md:py-20">
          <div className="md:col-span-6">
            <p className="eyebrow">{stages[0].eyebrow}</p>
            <h1 className="t-display mt-5">{stages[0].title}</h1>
            <p className="lede mt-6 max-w-xl">{stages[0].body}</p>
            {ctas}
          </div>
          <img src={img(site.home.heroImage)} alt={site.home.heroImageAlt} className="aspect-[4/5] w-full object-cover md:col-span-6" />
        </div>
      </section>
    );
  }

  return (
    <section ref={section} aria-label={stages[0].title} className="relative h-[340vh] md:h-[420vh]">
      <div className="sticky top-0 h-[100svh] w-full overflow-hidden">
        {/* Static image first (instant paint), replaced by the 3D canvas when ready, or the 2D sequence if 3D is off */}
        {use3D ? (
          <>
            <img
              src={img(site.home.heroImage)}
              alt=""
              aria-hidden
              // @ts-expect-error valid HTML attribute (React 18 needs lowercase)
              fetchpriority="high"
              className={cx('absolute inset-0 h-full w-full object-cover transition-opacity duration-1000', ready ? 'opacity-0' : 'opacity-100')}
            />
            {load3D && (
              <div className={cx('absolute inset-0 transition-opacity duration-1000', ready ? 'opacity-100' : 'opacity-0')}>
                <Suspense fallback={null}>
                  <HeroScene progress={progress} onReady={() => setReady(true)} label={site.disclaimers.images} />
                </Suspense>
              </div>
            )}
            <Loader3D visible={!ready} />
          </>
        ) : (
          fallbackFrames.map((f, i) => (
            <div key={f.src} ref={(el) => (frames.current[i] = el)} className="absolute inset-0 will-change-transform" style={{ opacity: i === 0 ? 1 : 0 }}>
              <img src={img(f.src)} alt={i === 0 ? f.alt : ''} aria-hidden={i !== 0} loading={i === 0 ? 'eager' : 'lazy'} className="h-full w-full object-cover" />
            </div>
          ))
        )}

        {/* legibility wash */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-stone from-30% via-stone/60 via-55% to-transparent to-75% md:bg-gradient-to-r md:from-0% md:via-stone/45 md:via-50% md:to-100%" />
        <div ref={fade} className="pointer-events-none absolute inset-0 bg-stone opacity-0" />

        {/* text stages */}
        <div className="container-site relative flex h-full items-end pb-[calc(var(--mobile-bar-h)+4.5rem)] pt-[calc(var(--nav-h)+2rem)] md:items-center md:pb-0">
          <div className="grid w-full max-w-[40rem]">
            {stages.map((s, i) => {
              const H = i === 0 ? 'h1' : 'h2';
              return (
                <div
                  key={s.title}
                  ref={(el) => (panels.current[i] = el)}
                  className="col-start-1 row-start-1 self-end will-change-transform md:self-center"
                  style={{ opacity: i === 0 ? 1 : 0 }}
                >
                  <p className="eyebrow flex items-center gap-3">
                    <span className="font-display text-[13px] normal-case tracking-normal text-brass">0{i + 1}</span>
                    <span className="h-px w-8 bg-teal/50" />
                    {s.eyebrow}
                  </p>
                  <H className={cx(i === 0 ? 't-display' : 't-h1', 'mt-5 text-ink')}>{s.title}</H>
                  <p className="lede mt-5 max-w-lg text-ink/75">{s.body}</p>
                  {(i === 0 || i === stages.length - 1) && ctas}
                </div>
              );
            })}
          </div>
        </div>

        {/* progress rail + skip */}
        <div className="absolute bottom-24 right-5 hidden flex-col items-center gap-3 md:flex lg:right-12">
          <span className="text-[10px] font-semibold uppercase tracking-[0.3em] text-ink/60 [writing-mode:vertical-rl]">{site.ui.scroll}</span>
          <div className="relative h-28 w-px bg-ink/15">
            <div ref={bar} className="absolute inset-0 origin-top bg-teal" style={{ transform: 'scaleY(0)' }} />
          </div>
        </div>
        <button
          type="button"
          onClick={() => scrollToTarget('after-hero', -60)}
          className="absolute bottom-[calc(var(--mobile-bar-h)+1rem)] right-5 z-10 flex min-h-[40px] items-center gap-2 rounded-full border border-ink/20 bg-stone/80 px-4 py-2 text-[12px] font-semibold text-ink backdrop-blur hover:border-ink md:bottom-9 md:right-28"
        >
          {site.cta.skipIntro}
          <Icon name="chevronDown" className="h-4 w-4" />
        </button>
      </div>
    </section>
  );
}
