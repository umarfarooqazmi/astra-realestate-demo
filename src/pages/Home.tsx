import { Link } from 'react-router-dom';
import { site } from '../config/site.config';
import { projects } from '../data/projects';
import { amenities } from '../data/amenities';
import { testimonials } from '../data/testimonials';
import { banks } from '../data/company';
import HeroScroll from '../components/HeroScroll';
import ProjectCard from '../components/ProjectCard';
import SectionHeading from '../components/SectionHeading';
import CTASection from '../components/CTASection';
import Icon from '../components/Icon';
import Seo from '../components/Seo';
import { Counter, Img, ParallaxImg, Reveal } from '../components/primitives';
import TestimonialCard from '../components/TestimonialCard';

export default function Home() {
  const h = site.home;
  const featured = projects.filter((p) => p.featured && (site.features.showCompletedProjects || p.status !== 'completed'));
  const amenityPreview = amenities.filter((a) => a.image).slice(0, 4);

  return (
    <>
      <Seo />
      <HeroScroll />

      {/* Stats strip */}
      <section id="after-hero" className="border-y border-line bg-paper">
        <div className="container-site grid grid-cols-2 md:grid-cols-4">
          {h.stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.06} className="border-line py-10 text-center md:border-r md:py-14 md:last:border-r-0 [&:nth-child(odd)]:border-r md:[&:nth-child(odd)]:border-r">
              <p className="font-display text-[2.6rem] leading-none text-teal sm:text-6xl">
                <Counter value={s.value} decimals={'decimals' in s ? s.decimals : 0} suffix={s.suffix} />
              </p>
              <p className="mt-3 text-[12px] font-semibold uppercase tracking-[0.16em] text-mute">{s.label}</p>
            </Reveal>
          ))}
        </div>
        <p className="sr-only">{h.statsNote}</p>
      </section>

      {/* Featured projects */}
      <section className="container-site py-24 md:py-32">
        <SectionHeading
          eyebrow={h.featured.eyebrow}
          title={h.featured.title}
          body={h.featured.body}
          action={
            <Link to="/projects" className="btn-ghost">
              {site.labels.ourProjects} <Icon name="arrow" className="h-4 w-4" />
            </Link>
          }
        />
        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:gap-8">
          {featured.map((p, i) => (
            <Reveal key={p.slug} delay={(i % 2) * 0.08} className={i % 2 ? 'md:mt-16' : ''}>
              <ProjectCard project={p} size="lg" />
            </Reveal>
          ))}
        </div>
      </section>

      {/* Why choose us */}
      <section className="bg-ink py-24 text-stone md:py-32">
        <div className="container-site grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeading eyebrow={h.why.eyebrow} title={h.why.title} light />
            <Reveal delay={0.1} className="mt-10 hidden lg:block">
              <Img src="/images/office/blueprints" alt="Architectural drawings spread across a table" ratio="4/5" />
            </Reveal>
          </div>
          <ol className="grid gap-px self-end bg-stone/10 sm:grid-cols-2 lg:col-span-7">
            {h.why.items.map((w, i) => (
              <Reveal as="li" key={w.title} delay={i * 0.07} className="bg-ink p-7 sm:p-9">
                <span className="font-display text-brass">0{i + 1}</span>
                <h3 className="mt-6 font-display text-2xl text-stone">{w.title}</h3>
                <p className="mt-3 text-[14.5px] leading-relaxed text-stone/65">{w.body}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* Amenities preview */}
      <section className="container-site py-24 md:py-32">
        <SectionHeading
          eyebrow={h.amenities.eyebrow}
          title={h.amenities.title}
          action={
            <Link to="/amenities" className="btn-ghost">
              {h.amenities.link} <Icon name="arrow" className="h-4 w-4" />
            </Link>
          }
        />
        <div className="mt-14 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
          {amenityPreview.map((a, i) => (
            <Reveal key={a.key} delay={i * 0.06} className={i % 2 ? 'lg:mt-14' : ''}>
              <figure className="img-zoom">
                <Img src={a.image!} alt={a.imageAlt ?? a.label} ratio="3/4" sizes="(max-width: 1024px) 50vw, 25vw" />
                <figcaption className="mt-4">
                  <span className="font-display text-xl">{a.label}</span>
                  <span className="mt-1 block text-[13px] leading-relaxed text-mute">{a.description}</span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Location / connectivity */}
      <section className="bg-paper py-24 md:py-32">
        <div className="container-site grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <ParallaxImg src={h.location.image} alt={h.location.imageAlt} ratio="16/11" strength={50} sizes="(max-width: 1024px) 100vw, 60vw" />
          </div>
          <div className="lg:col-span-5">
            <SectionHeading eyebrow={h.location.eyebrow} title={h.location.title} body={h.location.body} />
            <ul className="mt-10 divide-y divide-line border-y border-line">
              {h.location.points.map((pt, i) => (
                <Reveal as="li" key={pt.label} delay={i * 0.05} className="flex items-baseline justify-between gap-6 py-4">
                  <span className="text-[15px]">{pt.label}</span>
                  <span className="shrink-0 font-display text-lg text-teal">{pt.value}</span>
                </Reveal>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      {site.features.showTestimonials && (
        <section className="container-site py-24 md:py-32">
          <SectionHeading
            eyebrow={h.testimonials.eyebrow}
            title={h.testimonials.title}
            action={
              <Link to="/testimonials" className="btn-ghost">
                {site.ui.viewAll} <Icon name="arrow" className="h-4 w-4" />
              </Link>
            }
          />
          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {testimonials.slice(0, 3).map((t, i) => (
              <Reveal key={t.name} delay={i * 0.08}>
                <TestimonialCard t={t} />
              </Reveal>
            ))}
          </div>
        </section>
      )}

      {/* Partner banks */}
      {site.features.showPartnerBanks && (
        <section className="border-y border-line py-14">
          <div className="container-site flex flex-col gap-8 md:flex-row md:items-center">
            <div className="shrink-0">
              <p className="eyebrow">{h.banks.eyebrow}</p>
              <p className="mt-2 font-display text-2xl">{h.banks.title}</p>
            </div>
            <ul className="grid flex-1 grid-cols-2 gap-x-8 gap-y-4 sm:grid-cols-4">
              {banks.map((b) => (
                <li key={b} className="font-display text-[1.05rem] italic text-ink/55">{b}</li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <CTASection eyebrow={h.office.eyebrow} title={h.office.title} body={h.office.body} image={h.office.image} imageAlt={h.office.imageAlt} />
    </>
  );
}
