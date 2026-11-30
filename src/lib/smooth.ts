import Lenis from 'lenis';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { prefersReducedMotion } from './utils';

gsap.registerPlugin(ScrollTrigger);
// Phones: don't recalculate (and jump) when the address bar shows/hides while scrolling
ScrollTrigger.config({ ignoreMobileResize: true });

let lenis: Lenis | null = null;

/** Smooth scrolling (Lenis) synced with GSAP ScrollTrigger. Skipped for reduced motion. */
export function initSmoothScroll() {
  if (lenis || prefersReducedMotion()) return;
  lenis = new Lenis({ lerp: 0.11, smoothWheel: true, wheelMultiplier: 1 });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((t) => lenis?.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);
}

export function scrollToTarget(target: string | HTMLElement | number, offset = -80) {
  const el = typeof target === 'string' ? document.getElementById(target) : target;
  if (el === null) return;
  if (lenis) lenis.scrollTo(el as HTMLElement | number, { offset, duration: 1.2 });
  else if (typeof el === 'number') window.scrollTo({ top: el, behavior: 'smooth' });
  else el.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth', block: 'start' });
}

export function scrollTop() {
  if (lenis) lenis.scrollTo(0, { immediate: true });
  else window.scrollTo(0, 0);
}

export function lockScroll(lock: boolean) {
  if (lenis) (lock ? lenis.stop() : lenis.start());
  document.documentElement.style.overflow = lock ? 'hidden' : '';
}

export { gsap, ScrollTrigger };
