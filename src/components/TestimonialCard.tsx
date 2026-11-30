import { initials } from '../lib/utils';

export interface Testimonial { name: string; project: string; role: string; quote: string }

/** Quote card with an initials avatar (no photos of people). */
export default function TestimonialCard({ t }: { t: Testimonial }) {
  return (
    <figure className="flex h-full flex-col border border-line bg-paper p-7 sm:p-9">
      <span aria-hidden className="font-display text-6xl leading-none text-brass">“</span>
      <blockquote className="mt-2 flex-1 font-display text-[1.25rem] leading-snug text-ink">{t.quote}</blockquote>
      <figcaption className="mt-8 flex items-center gap-4 border-t border-line pt-6">
        <span aria-hidden className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-teal text-[13px] font-semibold tracking-wider text-stone">
          {initials(t.name)}
        </span>
        <span>
          <span className="block text-[14px] font-semibold">{t.name}</span>
          <span className="block text-[12.5px] text-mute">{t.role} · {t.project}</span>
        </span>
      </figcaption>
    </figure>
  );
}
