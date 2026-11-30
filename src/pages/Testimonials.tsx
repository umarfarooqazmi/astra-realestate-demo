import { site } from '../config/site.config';
import { testimonials } from '../data/testimonials';
import Seo from '../components/Seo';
import SectionHeading from '../components/SectionHeading';
import TestimonialCard from '../components/TestimonialCard';
import CTASection from '../components/CTASection';
import { Reveal } from '../components/primitives';

export default function Testimonials() {
  const t = site.testimonialsPage;
  return (
    <>
      <Seo title={t.eyebrow} description={t.title} />
      <section className="container-site pb-12 pt-[calc(var(--nav-h)+3.5rem)] md:pt-[calc(var(--nav-h)+5rem)]">
        <SectionHeading as="h1" eyebrow={t.eyebrow} title={t.title} body={<span className="text-[13px] italic">{t.note}</span>} />
      </section>
      <section className="container-site grid gap-6 pb-24 md:grid-cols-2 lg:grid-cols-3">
        {testimonials.map((x, i) => (
          <Reveal key={x.name} delay={(i % 3) * 0.07} className={i % 3 === 1 ? 'lg:mt-12' : ''}>
            <TestimonialCard t={x} />
          </Reveal>
        ))}
      </section>
      <CTASection title={site.cta.siteVisit} body={site.projectPage.enquiryBody} />
    </>
  );
}
