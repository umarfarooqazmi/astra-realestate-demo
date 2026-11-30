import { site } from '../config/site.config';
import credits from '../data/credits.json';
import Seo from '../components/Seo';
import SectionHeading from '../components/SectionHeading';

export default function Credits() {
  return (
    <>
      <Seo title={site.footer.credits} />
      <section className="container-site pb-24 pt-[calc(var(--nav-h)+3.5rem)] md:pt-[calc(var(--nav-h)+5rem)]">
        <SectionHeading as="h1" title={site.footer.credits} body={site.credits.intro} />
        <ul className="mt-12 divide-y divide-line border-y border-line text-[14px]">
          {credits.map((c) => (
            <li key={c.file} className="grid gap-1 py-3 sm:grid-cols-12 sm:gap-4">
              <code className="truncate text-mute sm:col-span-6">{c.file}</code>
              <span className="sm:col-span-3">{c.author}</span>
              <a href={c.url} target="_blank" rel="noopener noreferrer" className="text-teal underline underline-offset-4 sm:col-span-3">Unsplash</a>
            </li>
          ))}
        </ul>
        <p className="mt-8 max-w-2xl text-[14px] text-mute">{site.credits.models}</p>
      </section>
    </>
  );
}
