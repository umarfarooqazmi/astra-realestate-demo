import { useRef, useState } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import type { FloorPlan, Project } from '../types';
import Icon from './Icon';
import Lightbox from './Lightbox';
import { WhatsAppButton } from './CTAButtons';
import { site } from '../config/site.config';
import { cx, projectVars } from '../lib/utils';

/**
 * Floor plans with tabs per configuration. The flat SVG plan is "lifted" into 3D as it scrolls into view
 * (perspective tilt + extruded edge layers), and flattens fully for reading. Click to open full screen.
 */
export default function FloorPlanTabs({ plans, project }: { plans: FloorPlan[]; project: Project }) {
  const [active, setActive] = useState(0);
  const [lb, setLb] = useState<number | null>(null);
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'center center'] });
  const rotateX = useTransform(scrollYProgress, [0, 1], [42, 0]);
  const rotateZ = useTransform(scrollYProgress, [0, 1], [-6, 0]);
  const depth = useTransform(scrollYProgress, [0, 1], [1, 0.15]);
  const plan = plans[active];

  return (
    <div>
      <div role="tablist" aria-label={site.projectPage.sections.floorPlans} className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 pb-1 sm:mx-0 sm:px-0">
        {plans.map((p, i) => (
          <button
            key={p.label}
            role="tab"
            aria-selected={i === active}
            aria-controls="plan-panel"
            onClick={() => setActive(i)}
            className={cx('chip shrink-0', i === active && 'chip-active')}
          >
            {p.label}
          </button>
        ))}
      </div>

      <div id="plan-panel" role="tabpanel" className="mt-8 grid items-center gap-10 lg:grid-cols-12">
        <div ref={ref} className="lg:col-span-8" style={{ perspective: 1400 }}>
          <motion.button
            type="button"
            onClick={() => setLb(active)}
            aria-label={`${plan.label} — ${site.ui.openFullscreen}`}
            className="group relative block w-full"
            style={reduce ? undefined : { rotateX, rotateZ, transformStyle: 'preserve-3d', transformOrigin: '50% 80%' }}
          >
            {/* extruded edge layers */}
            {!reduce &&
              [3, 2, 1].map((n) => (
                <motion.span
                  key={n}
                  aria-hidden
                  className="absolute inset-0 rounded-xs bg-teal/10"
                  style={{ transform: `translateZ(${-n * 8}px)`, opacity: depth }}
                />
              ))}
            <span className="relative block rounded-xs border border-line bg-paper p-4 shadow-[0_30px_60px_-30px_rgba(28,35,33,.35)] sm:p-8">
              <img src={plan.image} alt={`${project.name} ${plan.label} floor plan, ${plan.carpetArea}`} className="mx-auto max-h-[520px] w-full object-contain" loading="lazy" />
              <span className="absolute right-3 top-3 flex h-10 w-10 items-center justify-center rounded-full bg-stone/90 text-ink opacity-80 transition group-hover:opacity-100">
                <Icon name="expand" className="h-5 w-5" />
              </span>
            </span>
          </motion.button>
        </div>
        <div className="lg:col-span-4">
          <p className="eyebrow">{plan.label}</p>
          <p className="mt-3 font-display text-4xl">{plan.carpetArea}</p>
          <p className="mt-1 text-[13px] text-mute">{site.labels.carpetArea}</p>
          {plan.notes && <p className="mt-4 text-mute">{plan.notes}</p>}
          <p className="mt-6 text-[12.5px] leading-relaxed text-mute">{site.disclaimers.images}</p>
          <WhatsAppButton template="price" vars={projectVars(project, plan.label)} label={site.ui.askPrice} variant="dark" className="mt-6" />
        </div>
      </div>
      <Lightbox items={plans.map((p) => ({ src: p.image, alt: `${p.label} floor plan`, caption: `${project.name} · ${p.label} · ${p.carpetArea}` }))} index={lb} onClose={() => setLb(null)} onIndex={setLb} />
    </div>
  );
}
