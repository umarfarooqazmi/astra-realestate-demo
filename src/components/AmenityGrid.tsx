import Icon from './Icon';
import { Reveal } from './primitives';
import { getAmenity } from '../data/amenities';

export default function AmenityGrid({ keys, columns = 4 }: { keys: string[]; columns?: 3 | 4 }) {
  const items = keys.map(getAmenity).filter(Boolean);
  return (
    <ul className={`grid grid-cols-2 border-l border-t border-line ${columns === 4 ? 'md:grid-cols-4' : 'md:grid-cols-3'}`}>
      {items.map((a, i) => (
        <Reveal as="li" key={a!.key} delay={(i % 4) * 0.05} className="group border-b border-r border-line p-5 transition-colors duration-500 hover:bg-paper sm:p-7">
          <Icon name={a!.icon} className="h-7 w-7 text-teal transition-transform duration-500 group-hover:-translate-y-0.5" strokeWidth={1.25} />
          <h3 className="mt-5 font-display text-[1.2rem] leading-tight">{a!.label}</h3>
          <p className="mt-2 text-[13.5px] leading-relaxed text-mute">{a!.description}</p>
        </Reveal>
      ))}
    </ul>
  );
}
