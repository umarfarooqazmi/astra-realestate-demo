import { Link } from 'react-router-dom';
import type { Project } from '../types';
import { site } from '../config/site.config';
import StatusBadge from './StatusBadge';
import Icon from './Icon';
import { Img, Tilt } from './primitives';
import { WhatsAppButton } from './CTAButtons';
import { projectVars } from '../lib/utils';

export default function ProjectCard({ project, size = 'md', priority }: { project: Project; size?: 'md' | 'lg'; priority?: boolean }) {
  const p = project;
  return (
    <Tilt className="group h-full">
      <article className="flex h-full flex-col bg-paper">
        <Link to={`/projects/${p.slug}`} className="img-zoom relative block" aria-label={`${p.name}, ${p.location.locality}`}>
          <Img src={p.cover} alt={p.gallery[0]?.alt ?? p.name} ratio={size === 'lg' ? '4/3' : '5/4'} eager={priority} sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw" />
          <div className="absolute left-4 top-4">
            <StatusBadge status={p.status} />
          </div>
        </Link>
        <div className="flex flex-1 flex-col p-5 sm:p-6">
          <p className="flex items-center gap-1.5 text-[13px] text-mute">
            <Icon name="pin" className="h-4 w-4" /> {p.location.locality}, {p.location.city}
          </p>
          <h3 className="mt-2 font-display text-[1.65rem] leading-tight">
            <Link to={`/projects/${p.slug}`} className="hover:text-teal">
              {p.name}
            </Link>
          </h3>
          <dl className="mt-4 grid grid-cols-2 gap-x-4 gap-y-3 border-t border-line pt-4 text-[13px]">
            <div>
              <dt className="text-mute">{site.labels.configuration}</dt>
              <dd className="font-semibold">{p.configuration}</dd>
            </div>
            <div>
              <dt className="text-mute">{site.labels.carpetArea}</dt>
              <dd className="font-semibold">{p.carpetArea}</dd>
            </div>
            {site.features.showPrices && (
              <div>
                <dt className="text-mute">{site.labels.price}</dt>
                <dd className="font-semibold text-terra">{p.priceDisplay}</dd>
              </div>
            )}
            <div>
              <dt className="text-mute">{site.labels.possession}</dt>
              <dd className="font-semibold">{p.possession}</dd>
            </div>
          </dl>
          <div className="mt-auto flex flex-wrap gap-2 pt-6">
            <Link to={`/projects/${p.slug}`} className="btn-dark flex-1 px-4">
              {site.cta.viewDetails}
            </Link>
            <WhatsAppButton template="project" vars={projectVars(p)} label={site.cta.enquireWhatsApp} className="flex-1 px-4" />
          </div>
        </div>
      </article>
    </Tilt>
  );
}
