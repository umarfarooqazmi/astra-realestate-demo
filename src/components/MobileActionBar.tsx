import { useLocation } from 'react-router-dom';
import Icon from './Icon';
import { site } from '../config/site.config';
import { getProject } from '../data/projects';
import { projectVars, telUrl, whatsappUrl } from '../lib/utils';

/** Sticky bottom bar on mobile (every page). Body has matching padding + safe-area inset so content is never covered. */
export default function MobileActionBar() {
  const { pathname } = useLocation();
  const slug = pathname.startsWith('/projects/') ? pathname.split('/')[2] : undefined;
  const vars = projectVars(slug ? getProject(slug) : undefined);
  const item = 'flex flex-1 flex-col items-center justify-center gap-1 text-[11px] font-semibold tracking-wide min-h-[56px]';
  return (
    <nav aria-label={site.ui.quickContact} className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-paper/95 backdrop-blur md:hidden pb-safe">
      <div className="flex h-16 items-stretch">
        <a href={whatsappUrl(slug ? 'project' : 'general', vars)} target="_blank" rel="noopener noreferrer" className={`${item} text-teal`}>
          <Icon name="whatsapp" className="h-5 w-5" />
          {site.cta.whatsapp}
        </a>
        <a href={telUrl()} className={`${item} border-x border-line text-ink`}>
          <Icon name="phone" className="h-5 w-5" />
          {site.cta.call}
        </a>
        <a href={whatsappUrl(slug ? 'siteVisit' : 'siteVisitGeneral', vars)} target="_blank" rel="noopener noreferrer" className={`${item} bg-terra text-stone`}>
          <Icon name="calendar" className="h-5 w-5" />
          {site.ui.siteVisitShort}
        </a>
      </div>
    </nav>
  );
}

/** Subtle floating WhatsApp button for desktop. */
export function FloatingWhatsApp() {
  const { pathname } = useLocation();
  const slug = pathname.startsWith('/projects/') ? pathname.split('/')[2] : undefined;
  return (
    <a
      href={whatsappUrl(slug ? 'project' : 'general', projectVars(slug ? getProject(slug) : undefined))}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${site.cta.whatsapp} ${site.brand.name}`}
      className="fixed bottom-7 right-7 z-40 hidden h-14 w-14 items-center justify-center rounded-full bg-teal text-stone shadow-[0_10px_30px_-10px_rgba(28,35,33,.6)] transition hover:-translate-y-0.5 hover:bg-ink md:flex"
    >
      <Icon name="whatsapp" className="h-6 w-6" />
    </a>
  );
}
