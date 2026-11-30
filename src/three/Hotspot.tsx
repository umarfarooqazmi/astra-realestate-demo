import { Html } from '@react-three/drei';
import type { Hotspot as HotspotT } from '../types';

/** A 3D-anchored label that fades in once scroll passes its `scrollPoint`. Clickable → scrolls to a section. */
export default function Hotspot({ spot, active, onSelect }: { spot: HotspotT; active: boolean; onSelect: (s: HotspotT) => void }) {
  return (
    <Html position={spot.position} center zIndexRange={[20, 0]} style={{ pointerEvents: active ? 'auto' : 'none' }}>
      <button
        type="button"
        onClick={() => onSelect(spot)}
        tabIndex={active ? 0 : -1}
        aria-hidden={!active}
        className={`group flex items-center gap-2 whitespace-nowrap transition-all duration-500 ${active ? 'translate-y-0 opacity-100' : 'translate-y-2 opacity-0'}`}
      >
        <span className="relative flex h-3.5 w-3.5 items-center justify-center">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-terra/40" />
          <span className="relative h-2.5 w-2.5 rounded-full border-2 border-stone bg-terra" />
        </span>
        <span className="rounded-xs bg-ink/85 px-2.5 py-1 text-[12px] font-medium text-stone shadow-sm group-hover:bg-teal">{spot.label}</span>
      </button>
    </Html>
  );
}
