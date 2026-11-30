import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import { motion, useInView, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { cx, img, prefersReducedMotion } from '../lib/utils';
import { site } from '../config/site.config';

/** Responsive WebP image: <base>-sm.webp (720w) + <base>.webp (1600w), lazy by default, fixed aspect to avoid layout shift. */
export function Img({
  src,
  alt,
  className,
  imgClassName,
  ratio,
  sizes = '(max-width: 768px) 100vw, 50vw',
  eager,
  style,
}: {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  ratio?: string; // e.g. "4/5"
  sizes?: string;
  eager?: boolean;
  style?: CSSProperties;
}) {
  const [loaded, setLoaded] = useState(false);
  const isVector = /\.svg$/.test(src);
  return (
    <div className={cx('relative overflow-hidden bg-line/40', className)} style={{ aspectRatio: ratio, ...style }}>
      <img
        src={img(src)}
        srcSet={isVector ? undefined : `${img(src, 'sm')} 720w, ${img(src)} 1600w`}
        sizes={isVector ? undefined : sizes}
        alt={alt}
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
        // @ts-expect-error fetchpriority is valid HTML
        fetchpriority={eager ? 'high' : undefined}
        onLoad={() => setLoaded(true)}
        className={cx('h-full w-full object-cover transition-opacity duration-700', loaded ? 'opacity-100' : 'opacity-0', imgClassName)}
      />
    </div>
  );
}

/** Scroll reveal with a slight perspective lift (not a flat fade). */
export function Reveal({ children, delay = 0, className, as = 'div', y = 28 }: { children: ReactNode; delay?: number; className?: string; as?: 'div' | 'li' | 'section'; y?: number }) {
  const reduce = useReducedMotion();
  const M = motion[as];
  if (reduce) return <M className={className}>{children}</M>;
  return (
    <M
      className={className}
      style={{ transformPerspective: 1200 }}
      initial={{ opacity: 0, y, rotateX: 6 }}
      whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
      viewport={{ once: true, margin: '0px 0px -10% 0px' }}
      transition={{ duration: 0.9, delay, ease: [0.22, 0.61, 0.36, 1] }}
    >
      {children}
    </M>
  );
}

/** Image with depth parallax tied to scroll position. */
export function ParallaxImg({ src, alt, className, ratio, strength = 60, sizes }: { src: string; alt: string; className?: string; ratio?: string; strength?: number; sizes?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], [-strength, strength]);
  return (
    <div ref={ref} className={cx('relative overflow-hidden', className)} style={{ aspectRatio: ratio }}>
      <motion.div className="absolute inset-[-12%_0]" style={reduce ? undefined : { y }}>
        <Img src={src} alt={alt} className="h-full w-full" sizes={sizes} />
      </motion.div>
    </div>
  );
}

/** Number count-up when scrolled into view. */
export function Counter({ value, decimals = 0, suffix = '' }: { value: number; decimals?: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: '-10% 0px' });
  const [n, setN] = useState(prefersReducedMotion() ? value : 0);
  useEffect(() => {
    if (!inView || prefersReducedMotion()) return;
    let raf = 0;
    const start = performance.now();
    const tick = (t: number) => {
      const k = Math.min(1, (t - start) / 1800);
      setN(value * (1 - Math.pow(1 - k, 3)));
      if (k < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, value]);
  return (
    <span ref={ref} className="tabular-nums">
      {n.toLocaleString(site.currency.locale, { minimumFractionDigits: decimals, maximumFractionDigits: decimals })}
      {suffix}
    </span>
  );
}

export function ReraNote({ rera, className }: { rera: string; className?: string }) {
  return (
    <p className={cx('text-[12px] leading-snug text-mute', className)}>
      <span className="font-semibold text-ink">{site.labels.rera}: </span>
      <span className="font-mono">{rera}</span> <span className="italic">({site.labels.reraSample})</span>
    </p>
  );
}

/** Mouse-tilt wrapper for cards (depth on hover; disabled for touch & reduced motion). */
export function Tilt({ children, className, max = 5 }: { children: ReactNode; className?: string; max?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const onMove = (e: React.PointerEvent) => {
    if (e.pointerType !== 'mouse' || prefersReducedMotion() || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    ref.current.style.transform = `perspective(1100px) rotateY(${x * max}deg) rotateX(${-y * max}deg) translateZ(0)`;
  };
  const reset = () => ref.current && (ref.current.style.transform = 'perspective(1100px) rotateY(0) rotateX(0)');
  return (
    <div ref={ref} onPointerMove={onMove} onPointerLeave={reset} className={cx('card-tilt', className)}>
      {children}
    </div>
  );
}
