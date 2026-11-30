import { site } from '../config/site.config';
import Seo from '../components/Seo';
import SectionHeading from '../components/SectionHeading';
import Icon from '../components/Icon';
import { WhatsAppButton } from '../components/CTAButtons';
import { ParallaxImg, Reveal } from '../components/primitives';

export default function NRI() {
  const n = site.nri;
  return (
    <>
      <Seo title={n.eyebrow} description={n.intro} image="/images/location/marine-drive" />
      <section className="container-site grid gap-12 pb-20 pt-[calc(var(--nav-h)+3.5rem)] md:pt-[calc(var(--nav-h)+5rem)] lg:grid-cols-12">
        <div className="lg:col-span-6">
          <SectionHeading as="h1" eyebrow={n.eyebrow} title={n.title} body={n.intro} />
          <Reveal delay={0.1} className="mt-9 flex flex-wrap gap-3">
            <WhatsAppButton template="nri" label={n.cta} variant="primary" />
          </Reveal>
        </div>
        <div className="lg:col-span-5 lg:col-start-8">
          <ParallaxImg src="/images/location/marine-drive" alt="Mumbai skyline across the sea at dusk" ratio="4/5" strength={40} sizes="(max-width: 1024px) 100vw, 40vw" />
        </div>
      </section>

      <section className="bg-ink py-24 text-stone">
        <div className="container-site">
          <SectionHeading title={n.whyTitle} light />
          <ul className="mt-12 grid gap-px bg-stone/10 md:grid-cols-3">
            {n.why.map((w, i) => (
              <Reveal as="li" key={w.title} delay={i * 0.07} className="bg-ink p-8">
                <Icon name={['security', 'business', 'globe'][i] ?? 'check'} className="h-7 w-7 text-brass" strokeWidth={1.25} />
                <h3 className="mt-6 font-display text-2xl text-stone">{w.title}</h3>
                <p className="mt-3 text-[14.5px] text-stone/65">{w.body}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <section className="container-site grid gap-16 py-24 lg:grid-cols-2">
        <div>
          <SectionHeading title={n.processTitle} />
          <ol className="mt-10 space-y-8">
            {n.process.map((s, i) => (
              <Reveal as="li" key={s.title} delay={i * 0.06} className="flex gap-6">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-teal font-display text-lg text-teal">{i + 1}</span>
                <div>
                  <h3 className="font-display text-xl">{s.title}</h3>
                  <p className="mt-1 text-[14.5px] text-mute">{s.body}</p>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
        <div>
          <SectionHeading title={n.docsTitle} />
          <ul className="mt-10 border-t border-line">
            {n.docs.map((d) => (
              <li key={d} className="flex items-center gap-4 border-b border-line py-4">
                <Icon name="doc" className="h-5 w-5 shrink-0 text-teal" />
                <span>{d}</span>
              </li>
            ))}
          </ul>
          <p className="mt-6 text-[12.5px] italic text-mute">{n.note}</p>
        </div>
      </section>

      <section className="bg-teal py-20 text-stone">
        <div className="container-site flex flex-col items-start gap-8 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-5">
            <Icon name="video" className="h-10 w-10 text-brass" strokeWidth={1.25} />
            <p className="t-h3 max-w-xl text-stone">{n.cta}</p>
          </div>
          <WhatsAppButton template="nri" label={n.cta} variant="outline-light" />
        </div>
      </section>
    </>
  );
}
