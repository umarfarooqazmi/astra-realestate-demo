import { site } from '../config/site.config';
import { awards, milestones, team } from '../data/company';
import { projects } from '../data/projects';
import Seo from '../components/Seo';
import SectionHeading from '../components/SectionHeading';
import ProjectCard from '../components/ProjectCard';
import CTASection from '../components/CTASection';
import { ParallaxImg, Reveal } from '../components/primitives';
import { initials } from '../lib/utils';

export default function About() {
  const a = site.about;
  const completed = projects.filter((p) => p.status === 'completed' || p.status === 'ready-to-move');
  return (
    <>
      <Seo title={a.eyebrow} description={a.story[0]} />
      <section className="container-site pb-16 pt-[calc(var(--nav-h)+3.5rem)] md:pt-[calc(var(--nav-h)+5rem)]">
        <SectionHeading as="h1" eyebrow={a.eyebrow} title={a.title} />
      </section>

      {/* Story — editorial two-column */}
      <section className="container-site grid gap-12 pb-24 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <ParallaxImg src={a.storyImage} alt={a.storyImageAlt} ratio="4/5" strength={40} sizes="(max-width: 1024px) 100vw, 40vw" />
        </div>
        <div className="space-y-6 lg:col-span-6 lg:col-start-7 lg:pt-16">
          {a.story.map((para, i) => (
            <Reveal key={i} delay={i * 0.08}>
              <p className={i === 0 ? 'font-display text-[1.65rem] leading-snug' : 'text-[17px] leading-relaxed text-ink/80'}>{para}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Values */}
      <section className="bg-ink py-24 text-stone md:py-28">
        <div className="container-site">
          <SectionHeading title={a.valuesTitle} light />
          <ol className="mt-14 grid gap-px bg-stone/10 sm:grid-cols-2 lg:grid-cols-4">
            {a.values.map((v, i) => (
              <Reveal as="li" key={v.title} delay={i * 0.06} className="bg-ink p-7">
                <span className="font-display text-brass">0{i + 1}</span>
                <h3 className="mt-5 font-display text-xl text-stone">{v.title}</h3>
                <p className="mt-3 text-[14px] leading-relaxed text-stone/65">{v.body}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* Leadership — initials cards (no portraits) */}
      <section className="container-site py-24 md:py-28">
        <SectionHeading title={a.leadershipTitle} />
        <ul className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {team.map((m, i) => (
            <Reveal as="li" key={m.name} delay={i * 0.06} className="border-t border-ink pt-6">
              <span aria-hidden className="flex h-20 w-20 items-center justify-center bg-teal font-display text-3xl text-stone">{initials(m.name)}</span>
              <h3 className="mt-6 font-display text-2xl">{m.name}</h3>
              <p className="mt-1 text-[13px] font-semibold uppercase tracking-[0.12em] text-teal">{m.role}</p>
              <p className="mt-3 text-[14px] leading-relaxed text-mute">{m.bio}</p>
            </Reveal>
          ))}
        </ul>
      </section>

      {/* Milestones timeline */}
      <section className="bg-paper py-24 md:py-28">
        <div className="container-site">
          <SectionHeading title={a.milestonesTitle} />
          <ol className="relative mt-14 border-l border-line pl-8 md:ml-[20%]">
            {milestones.map((m, i) => (
              <Reveal as="li" key={m.year} delay={i * 0.04} className="relative pb-12 last:pb-0">
                <span className="absolute -left-[37px] top-2 h-2.5 w-2.5 rounded-full bg-terra ring-4 ring-paper" />
                <p className="font-display text-4xl text-teal md:absolute md:-left-[calc(25%+2rem)] md:top-0 md:w-[18%] md:text-right">{m.year}</p>
                <h3 className="mt-2 font-display text-2xl md:mt-0">{m.title}</h3>
                <p className="mt-2 max-w-xl text-mute">{m.body}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* Completed projects */}
      {site.features.showCompletedProjects && (
        <section className="container-site py-24 md:py-28">
          <SectionHeading title={a.completedTitle} />
          <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {completed.map((p) => (
              <ProjectCard key={p.slug} project={p} />
            ))}
          </div>
        </section>
      )}

      {/* Awards */}
      <section className="container-site pb-24 md:pb-28">
        <SectionHeading title={a.awardsTitle} body={<span className="text-[13px] italic">{a.awardsNote}</span>} />
        <ul className="mt-10 divide-y divide-line border-y border-line">
          {awards.map((w) => (
            <Reveal as="li" key={w.title} className="grid gap-2 py-6 md:grid-cols-12 md:items-baseline">
              <span className="font-display text-xl text-brass md:col-span-2">{w.year}</span>
              <span className="font-display text-2xl md:col-span-6">{w.title}</span>
              <span className="text-[14px] text-mute md:col-span-4 md:text-right">{w.by}</span>
            </Reveal>
          ))}
        </ul>
      </section>

      <CTASection eyebrow={site.home.office.eyebrow} title={site.home.office.title} body={site.home.office.body} image="/images/office/keys" imageAlt="A set of house keys on a wooden table" />
    </>
  );
}
