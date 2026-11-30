import { site } from '../config/site.config';

/** Branded overlay shown while a 3D scene initialises (sits above a static image, never blocks content). */
export default function Loader3D({ visible, label = site.ui.loading3D }: { visible: boolean; label?: string }) {
  return (
    <div
      aria-hidden={!visible}
      className={`pointer-events-none absolute inset-0 z-10 flex items-end justify-start p-6 transition-opacity duration-700 sm:p-10 ${visible ? 'opacity-100' : 'opacity-0'}`}
    >
      <div className="flex items-center gap-3 rounded-xs bg-stone/85 px-4 py-2.5 backdrop-blur-[2px]">
        <img src={site.brand.logoMark} alt="" className="h-5 w-5 animate-pulse" />
        <span className="text-[12px] font-semibold uppercase tracking-[0.18em] text-ink/80">{label}</span>
        <span className="relative h-px w-14 overflow-hidden bg-ink/15">
          <span className="absolute inset-y-0 left-0 w-1/2 animate-[loader_1.2s_ease-in-out_infinite] bg-teal" />
        </span>
      </div>
      <style>{`@keyframes loader{0%{transform:translateX(-100%)}100%{transform:translateX(200%)}}`}</style>
    </div>
  );
}
