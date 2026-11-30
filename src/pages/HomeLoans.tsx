import { site } from '../config/site.config';
import { banks } from '../data/company';
import Seo from '../components/Seo';
import SectionHeading from '../components/SectionHeading';
import EMICalculator from '../components/EMICalculator';
import CTASection from '../components/CTASection';
import { Reveal } from '../components/primitives';

export default function HomeLoans() {
  const h = site.homeLoans;
  return (
    <>
      <Seo title={h.eyebrow} description={h.intro} />
      <section className="container-site pb-16 pt-[calc(var(--nav-h)+3.5rem)] md:pt-[calc(var(--nav-h)+5rem)]">
        <SectionHeading as="h1" eyebrow={h.eyebrow} title={h.title} body={h.intro} />
      </section>

      <section id="calculator" className="container-site pb-24" aria-labelledby="calc-h">
        <h2 id="calc-h" className="t-h3 mb-6">{h.calculatorTitle}</h2>
        <EMICalculator />
      </section>

      <section className="bg-paper py-24">
        <div className="container-site">
          <SectionHeading title={h.stepsTitle} />
          <ol className="mt-14 grid gap-10 md:grid-cols-4">
            {h.steps.map((s, i) => (
              <Reveal as="li" key={s.title} delay={i * 0.07} className="relative border-t border-ink pt-6">
                <span className="font-display text-5xl text-teal/30">{i + 1}</span>
                <h3 className="mt-4 font-display text-xl">{s.title}</h3>
                <p className="mt-2 text-[14px] leading-relaxed text-mute">{s.body}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {site.features.showPartnerBanks && (
        <section className="container-site py-24">
          <SectionHeading title={h.banksTitle} body={<span className="text-[13px] italic">{h.banksNote}</span>} />
          <ul className="mt-12 grid grid-cols-2 gap-px bg-line md:grid-cols-4">
            {banks.map((b) => (
              <li key={b} className="flex min-h-[110px] items-center justify-center bg-stone p-6 text-center font-display text-xl italic text-ink/70">{b}</li>
            ))}
          </ul>
        </section>
      )}

      <CTASection title={h.cta} body={h.disclaimer} vars={{}} />
    </>
  );
}
