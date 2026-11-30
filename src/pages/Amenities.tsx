import { site } from '../config/site.config';
import { amenities, lifestyleSpaces } from '../data/amenities';
import Seo from '../components/Seo';
import SectionHeading from '../components/SectionHeading';
import AmenityGrid from '../components/AmenityGrid';
import CTASection from '../components/CTASection';
import { Img, ParallaxImg, Reveal } from '../components/primitives';
import { SiteVisitButton } from '../components/CTAButtons';
import { cx } from '../lib/utils';

export default function Amenities() {
  const a = site.amenitiesPage;
  return (
    <>
      <Seo title={a.eyebrow} description={a.intro} image={lifestyleSpaces[0].images[0]} />
      <section className="container-site pb-16 pt-[calc(var(--nav-h)+3.5rem)] md:pt-[calc(var(--nav-h)+5rem)]">
        <SectionHeading as="h1" eyebrow={a.eyebrow} title={a.title} body={a.intro} action={<SiteVisitButton />} />
      </section>

      <div className="container-site space-y-24 pb-24 md:space-y-36 md:pb-32">
        {lifestyleSpaces.map((s, i) => (
          <section key={s.title} className="grid items-center gap-8 md:grid-cols-12 md:gap-12" aria-label={s.title}>
            <div className={cx('md:col-span-7', i % 2 === 1 && 'md:order-2 md:col-start-6')}>
              <ParallaxImg src={s.images[0]} alt={s.alts[0]} ratio="4/3" strength={45} sizes="(max-width: 768px) 100vw, 60vw" />
            </div>
            <div className={cx('md:col-span-4', i % 2 ? 'md:order-1 md:col-start-1' : 'md:col-start-9')}>
              <Reveal>
                <p className="font-display text-brass">0{i + 1}</p>
                <h2 className="t-h2 mt-3">{s.title}</h2>
                <p className="lede mt-4">{s.body}</p>
              </Reveal>
              <Reveal delay={0.1} className="mt-8 w-2/3">
                <Img src={s.images[1]} alt={s.alts[1]} ratio="1/1" sizes="30vw" />
              </Reveal>
            </div>
          </section>
        ))}
      </div>

      <section className="container-site pb-24 md:pb-32">
        <AmenityGrid keys={amenities.map((x) => x.key)} />
        <p className="mt-6 text-[12.5px] text-mute">{site.disclaimers.images}</p>
      </section>

      <CTASection title={site.cta.siteVisit} body={a.intro} />
    </>
  );
}
