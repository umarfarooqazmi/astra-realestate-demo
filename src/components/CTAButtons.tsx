import Icon from './Icon';
import { site } from '../config/site.config';
import { cx, telUrl, whatsappUrl, type TemplateKey, type TemplateVars } from '../lib/utils';

type Variant = 'primary' | 'dark' | 'outline' | 'outline-light' | 'ghost';
const cls: Record<Variant, string> = {
  primary: 'btn-primary',
  dark: 'btn-dark',
  outline: 'btn-outline',
  'outline-light': 'btn-outline-light',
  ghost: 'btn-ghost',
};

/** Opens WhatsApp (wa.me) with a pre-filled, URL-encoded template. */
export function WhatsAppButton({
  template = 'general',
  vars,
  label = site.cta.whatsapp,
  variant = 'outline',
  className,
  iconOnly,
}: {
  template?: TemplateKey;
  vars?: TemplateVars;
  label?: string;
  variant?: Variant;
  className?: string;
  iconOnly?: boolean;
}) {
  return (
    <a href={whatsappUrl(template, vars)} target="_blank" rel="noopener noreferrer" className={cx(cls[variant], className)} aria-label={iconOnly ? label : undefined}>
      <Icon name="whatsapp" className="h-[18px] w-[18px]" />
      {!iconOnly && <span>{label}</span>}
    </a>
  );
}

export function CallButton({ label = site.cta.callUs, variant = 'outline', className, iconOnly }: { label?: string; variant?: Variant; className?: string; iconOnly?: boolean }) {
  return (
    <a href={telUrl()} className={cx(cls[variant], className)} aria-label={iconOnly ? `${label} ${site.contact.phoneDisplay}` : undefined}>
      <Icon name="phone" className="h-[18px] w-[18px]" />
      {!iconOnly && <span>{label}</span>}
    </a>
  );
}

/** "Book a Site Visit" → WhatsApp site-visit template with project details. */
export function SiteVisitButton({ vars, variant = 'primary', className, label = site.cta.siteVisit }: { vars?: TemplateVars; variant?: Variant; className?: string; label?: string }) {
  return (
    <a href={whatsappUrl(vars?.project ? 'siteVisit' : 'siteVisitGeneral', vars)} target="_blank" rel="noopener noreferrer" className={cx(cls[variant], className)}>
      <Icon name="calendar" className="h-[18px] w-[18px]" />
      <span>{label}</span>
    </a>
  );
}
