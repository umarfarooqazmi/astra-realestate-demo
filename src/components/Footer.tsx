import { Link } from 'react-router-dom';
import { site, type FeatureKey } from '../config/site.config';
import { projects } from '../data/projects';
import { Logo } from './Nav';
import Icon from './Icon';
import { telUrl, whatsappUrl } from '../lib/utils';

export default function Footer() {
  const more = site.nav.more.filter((m) => !('feature' in m) || site.features[m.feature as FeatureKey]);
  const year = new Date().getFullYear();
  return (
    <footer className="bg-ink text-stone/80">
      <div className="container-site grid gap-12 py-16 md:grid-cols-12 md:py-20">
        <div className="md:col-span-4">
          <div className="[&_span]:text-stone">
            <Logo light />
          </div>
          <p className="mt-5 max-w-sm text-[14px] leading-relaxed">{site.footer.blurb}</p>
          <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-[13px]">
            {site.contact.socials.map((s) => (
              <li key={s.label}>
                <a href={s.url} target="_blank" rel="noopener noreferrer" className="underline decoration-stone/30 underline-offset-4 hover:text-stone">
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <nav aria-label="Footer" className="grid grid-cols-2 gap-8 md:col-span-4">
          <ul className="space-y-2.5 text-[14px]">
            {[...site.nav.primary, ...more].map((n) => (
              <li key={n.to}>
                <Link to={n.to} className="hover:text-stone">{n.label}</Link>
              </li>
            ))}
          </ul>
          <ul className="space-y-2.5 text-[14px]">
            {projects
              .filter((p) => site.features.showCompletedProjects || p.status !== 'completed')
              .map((p) => (
                <li key={p.slug}>
                  <Link to={`/projects/${p.slug}`} className="hover:text-stone">{p.name}</Link>
                </li>
              ))}
          </ul>
        </nav>
        <address className="space-y-3 text-[14px] not-italic md:col-span-4">
          <p className="flex gap-3"><Icon name="pin" className="mt-0.5 h-5 w-5 shrink-0 text-brass" />
            <span>{site.contact.address.line1}<br />{site.contact.address.line2}<br />{site.contact.address.city}</span>
          </p>
          <p className="flex gap-3"><Icon name="phone" className="h-5 w-5 shrink-0 text-brass" /><a href={telUrl()} className="hover:text-stone">{site.contact.phoneDisplay}</a></p>
          <p className="flex gap-3"><Icon name="whatsapp" className="h-5 w-5 shrink-0 text-brass" /><a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" className="hover:text-stone">{site.cta.whatsapp}</a></p>
          <p className="flex gap-3"><Icon name="mail" className="h-5 w-5 shrink-0 text-brass" /><a href={`mailto:${site.contact.email}`} className="break-all hover:text-stone">{site.contact.email}</a></p>
        </address>
      </div>
      <div className="border-t border-stone/10">
        <div className="container-site space-y-4 py-8 text-[12px] leading-relaxed text-stone/55">
          <p>{site.footer.reraDisclaimer}</p>
          <p className="flex flex-wrap gap-x-4 gap-y-1">
            <span>© {year} {site.brand.legalName}. {site.footer.rights}</span>
            <span>{site.footer.demoNote}</span>
            <Link to="/credits" className="underline underline-offset-4 hover:text-stone">{site.footer.credits}</Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
