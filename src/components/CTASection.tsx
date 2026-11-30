import { CallButton, SiteVisitButton, WhatsAppButton } from './CTAButtons';
import { Img, Reveal } from './primitives';
import type { TemplateVars } from '../lib/utils';

/** Full-width closing call-to-action band with an optional image. */
export default function CTASection({
  eyebrow,
  title,
  body,
  image,
  imageAlt = '',
  vars,
}: {
  eyebrow?: string;
  title: string;
  body?: string;
  image?: string;
  imageAlt?: string;
  vars?: TemplateVars;
}) {
  return (
    <section className="bg-teal text-stone">
      <div className="container-site grid items-center gap-10 py-20 md:grid-cols-12 md:py-28">
        <Reveal className="md:col-span-6">
          {eyebrow && <p className="eyebrow-light mb-4">{eyebrow}</p>}
          <h2 className="t-h2 text-stone">{title}</h2>
          {body && <p className="mt-5 max-w-lg text-[17px] leading-relaxed text-stone/75">{body}</p>}
          <div className="mt-9 flex flex-wrap gap-3">
            <SiteVisitButton vars={vars} />
            <WhatsAppButton template={vars?.project ? 'project' : 'general'} vars={vars} variant="outline-light" />
            <CallButton variant="outline-light" />
          </div>
        </Reveal>
        {image && (
          <Reveal className="md:col-span-5 md:col-start-8" delay={0.1}>
            <Img src={image} alt={imageAlt} ratio="4/3" className="rounded-xs" sizes="(max-width: 768px) 100vw, 40vw" />
          </Reveal>
        )}
      </div>
    </section>
  );
}
