import { lazy, Suspense, useCallback, useEffect, useRef, useState } from 'react';
import type { Hotspot, Project } from '../types';
import { site } from '../config/site.config';
import { canUse3D, cx, img } from '../lib/utils';
import { ScrollTrigger, scrollToTarget } from '../lib/smooth';
import Loader3D from '../three/Loader3D';
import Icon from './Icon';
import type { SceneProgress } from '../three/Scene3D';

const ProjectScene = lazy(() => import('../three/ProjectScene'));

/**
 * Project 3D section: the site model rotates as you scroll through a sticky stage; hotspots appear
 * at their scroll points and jump to the matching section. Falls back to an image + hotspot list.
 * The same hotspot list is always rendered as text for screen readers.
 */
export default function ProjectModelSection({ project }: { project: Project }) {
  const wrap = useRef<HTMLDivElement>(null);
  const progress = useRef<SceneProgress>({ current: 0 }).current;
  const [use3D] = useState(canUse3D);
  const [mount, setMount] = useState(false);
  const [ready, setReady] = useState(false);
  const t = site.projectPage;

  const select = useCallback((h: Hotspot) => h.target && scrollToTarget(h.target), []);

  useEffect(() => {
    if (!use3D || !wrap.current) return;
    const io = new IntersectionObserver(([e]) => e.isIntersecting && setMount(true), { rootMargin: '600px' });
    io.observe(wrap.current);
    const st = ScrollTrigger.create({ trigger: wrap.current, start: 'top top', end: 'bottom bottom', onUpdate: (s) => {
        progress.current = s.progress;
        progress.invalidate?.();
      },
    });
    return () => {
      io.disconnect();
      st.kill();
    };
  }, [use3D]);

  const list = (
    <ul aria-label={site.ui.hotspotsList} className={cx('flex flex-wrap gap-2', use3D && 'sr-only')}>
      {project.hotspots.map((h) => (
        <li key={h.id}>
          <button type="button" onClick={() => select(h)} className="chip gap-2">
            <span className="h-2 w-2 rounded-full bg-terra" /> {h.label}
          </button>
        </li>
      ))}
    </ul>
  );

  if (!use3D) {
    return (
      <div className="container-site">
        <div className="relative overflow-hidden">
          <img src={img(project.cover)} alt={project.gallery[0]?.alt ?? project.name} className="aspect-[16/9] w-full object-cover" loading="lazy" />
        </div>
        <p className="mt-6 text-[14px] text-mute">{t.modelFallback}</p>
        <div className="mt-4">{list}</div>
      </div>
    );
  }

  return (
    <div ref={wrap} className="h-model relative">
      <div className="sticky top-0 h-[100svh] overflow-hidden bg-stone">
        {!ready && <img src={img(project.cover, 'sm')} alt="" aria-hidden className="absolute inset-0 h-full w-full object-cover opacity-30 blur-sm" />}
        {mount && (
          <div className={cx('absolute inset-0 transition-opacity duration-1000', ready ? 'opacity-100' : 'opacity-0')}>
            <Suspense fallback={null}>
              <ProjectScene project={project} progress={progress} onReady={() => setReady(true)} onSelect={select} label={`${project.name} — ${site.disclaimers.images}`} />
            </Suspense>
          </div>
        )}
        <Loader3D visible={!ready} />
        <div className="pointer-events-none absolute inset-x-0 top-0 bg-gradient-to-b from-stone via-stone/70 to-transparent pb-24 pt-[calc(var(--nav-h)+1.5rem)]">
          <div className="container-site">
            <p className="eyebrow flex items-center gap-2"><Icon name="cube" className="h-4 w-4" /> {t.sections.model}</p>
            <h2 className="t-h2 mt-3 max-w-xl">{project.name}</h2>
            <p className="mt-3 max-w-md text-[14px] text-mute">{t.modelHint}</p>
          </div>
        </div>
        <p className="absolute bottom-[calc(var(--mobile-bar-h)+1rem)] left-5 right-5 text-[11.5px] text-mute md:bottom-6 md:left-12">{site.disclaimers.images}</p>
        {list}
      </div>
    </div>
  );
}
