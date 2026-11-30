import { useId, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { site } from '../config/site.config';
import { projects } from '../data/projects';
import { faqs } from '../data/company';
import Seo from '../components/Seo';
import SectionHeading from '../components/SectionHeading';
import Icon from '../components/Icon';
import { CallButton, SiteVisitButton, WhatsAppButton } from '../components/CTAButtons';
import { Reveal } from '../components/primitives';
import { fillTemplate, mailUrl, telUrl, whatsappUrl } from '../lib/utils';

export default function Contact() {
  const c = site.contactPage;
  const f = c.form;
  const id = useId();
  const [params] = useSearchParams();
  const [form, setForm] = useState({ name: '', phone: '', project: params.get('project') ?? '', budget: '', bhk: '', date: '' });
  const [error, setError] = useState(false);
  const upd = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => setForm((s) => ({ ...s, [k]: e.target.value }));

  const message = () => {
    const p = projects.find((x) => x.slug === form.project);
    return fillTemplate('enquiry', {
      name: `${form.name.trim()} (${form.phone.trim()})`,
      project: p ? `${p.name}, ${p.location.locality}` : f.projectAny,
      bhk: form.bhk || f.bhkAny,
      budget: form.budget || f.bhkAny,
      date: form.date || '—',
    });
  };
  const valid = () => {
    const ok = form.name.trim().length > 1 && /^\+?[\d\s-]{10,15}$/.test(form.phone.trim());
    setError(!ok);
    return ok;
  };
  const sendWhatsApp = (e: React.FormEvent) => {
    e.preventDefault();
    if (valid()) window.open(whatsappUrl('general', {}, message()), '_blank', 'noopener');
  };
  const sendEmail = () => {
    if (valid()) window.location.href = mailUrl(`${c.formTitle} — ${form.name.trim()}`, message());
  };

  const today = new Date().toISOString().split('T')[0];
  const addr = site.contact.address;

  return (
    <>
      <Seo title={c.eyebrow} description={c.intro} />
      <section className="container-site pb-14 pt-[calc(var(--nav-h)+3.5rem)] md:pt-[calc(var(--nav-h)+5rem)]">
        <SectionHeading as="h1" eyebrow={c.eyebrow} title={c.title} body={c.intro} />
      </section>

      <section className="container-site grid gap-12 pb-20 lg:grid-cols-12">
        <div className="space-y-10 lg:col-span-5">
          <Reveal className="space-y-5">
            <address className="flex gap-4 not-italic">
              <Icon name="pin" className="mt-1 h-5 w-5 shrink-0 text-teal" />
              <span className="text-[17px] leading-relaxed">{addr.line1}<br />{addr.line2}<br />{addr.city}</span>
            </address>
            <p className="flex gap-4"><Icon name="phone" className="h-5 w-5 shrink-0 text-teal" /><a href={telUrl()} className="text-[17px] hover:text-teal">{site.contact.phoneDisplay}</a></p>
            <p className="flex gap-4"><Icon name="mail" className="h-5 w-5 shrink-0 text-teal" /><a href={`mailto:${site.contact.email}`} className="break-all text-[17px] hover:text-teal">{site.contact.email}</a></p>
          </Reveal>
          <Reveal>
            <h2 className="label">{c.hoursTitle}</h2>
            <dl className="divide-y divide-line border-y border-line">
              {site.contact.hours.map((h) => (
                <div key={h.days} className="flex flex-wrap justify-between gap-2 py-3 text-[15px]">
                  <dt className="font-semibold">{h.days}</dt>
                  <dd className="text-mute">{h.time}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
          <div className="flex flex-wrap gap-3">
            <WhatsAppButton variant="dark" />
            <CallButton />
            <SiteVisitButton />
          </div>
        </div>

        <form onSubmit={sendWhatsApp} noValidate className="bg-paper p-6 sm:p-10 lg:col-span-6 lg:col-start-7" aria-labelledby={`${id}-ft`}>
          <h2 id={`${id}-ft`} className="t-h3">{c.formTitle}</h2>
          <div className="mt-8 grid gap-5 sm:grid-cols-2">
            <div className="sm:col-span-2">
              <label className="label" htmlFor={`${id}-name`}>{f.name} *</label>
              <input id={`${id}-name`} className="field" value={form.name} onChange={upd('name')} autoComplete="name" required aria-invalid={error && form.name.trim().length < 2} />
            </div>
            <div className="sm:col-span-2">
              <label className="label" htmlFor={`${id}-phone`}>{f.phone} *</label>
              <input id={`${id}-phone`} className="field" type="tel" inputMode="tel" value={form.phone} onChange={upd('phone')} autoComplete="tel" required />
            </div>
            <div className="sm:col-span-2">
              <label className="label" htmlFor={`${id}-project`}>{f.project}</label>
              <select id={`${id}-project`} className="field" value={form.project} onChange={upd('project')}>
                <option value="">{f.projectAny}</option>
                {projects.map((p) => (
                  <option key={p.slug} value={p.slug}>{p.name} — {p.location.locality}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="label" htmlFor={`${id}-budget`}>{f.budget}</label>
              <select id={`${id}-budget`} className="field" value={form.budget} onChange={upd('budget')}>
                {site.projectsPage.filters.budgets.map((b, i) => (
                  <option key={b.label} value={i ? b.label : ''}>{b.label}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="label" htmlFor={`${id}-bhk`}>{f.bhk}</label>
              <select id={`${id}-bhk`} className="field" value={form.bhk} onChange={upd('bhk')}>
                <option value="">{f.bhkAny}</option>
                {f.bhkOptions.map((b) => (
                  <option key={b} value={b}>{b}</option>
                ))}
              </select>
            </div>
            <div className="sm:col-span-2">
              <label className="label" htmlFor={`${id}-date`}>{f.date}</label>
              <input id={`${id}-date`} className="field" type="date" min={today} value={form.date} onChange={upd('date')} />
            </div>
          </div>
          {error && <p role="alert" className="mt-5 text-[14px] text-terra">{f.required}</p>}
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <button type="submit" className="btn-primary flex-1">
              <Icon name="whatsapp" className="h-[18px] w-[18px]" /> {f.sendWhatsApp}
            </button>
            <button type="button" onClick={sendEmail} className="btn-outline flex-1">
              <Icon name="mail" className="h-[18px] w-[18px]" /> {f.sendEmail}
            </button>
          </div>
          <p className="mt-5 text-[12.5px] leading-relaxed text-mute">{f.note}</p>
        </form>
      </section>

      <section className="container-site pb-20">
        <div className="relative aspect-[4/3] overflow-hidden bg-line/40 sm:aspect-[21/9]">
          <iframe title={`${site.ui.mapTitle}: ${site.brand.name}`} src={site.contact.mapEmbedUrl} loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="absolute inset-0 h-full w-full border-0 grayscale-[35%]" />
        </div>
        <a href={site.contact.directionsUrl} target="_blank" rel="noopener noreferrer" className="btn-ghost mt-5">
          <Icon name="pin" className="h-4 w-4" /> {site.cta.directions}
        </a>
      </section>

      <section className="bg-paper py-20">
        <div className="container-site grid gap-10 lg:grid-cols-12">
          <h2 className="t-h2 lg:col-span-4">{c.faqTitle}</h2>
          <div className="divide-y divide-line border-y border-line lg:col-span-8">
            {faqs.map((q) => (
              <details key={q.q} className="group py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 font-display text-xl [&::-webkit-details-marker]:hidden">
                  {q.q}
                  <Icon name="plus" className="h-5 w-5 shrink-0 transition-transform group-open:rotate-45" />
                </summary>
                <p className="mt-3 max-w-2xl text-mute">{q.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
