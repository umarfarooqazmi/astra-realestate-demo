import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import Icon from './Icon';
import { CallButton, SiteVisitButton, WhatsAppButton } from './CTAButtons';
import { site, type FeatureKey } from '../config/site.config';
import { cx } from '../lib/utils';
import { lockScroll } from '../lib/smooth';

const moreItems = () => site.nav.more.filter((m) => !('feature' in m) || site.features[m.feature as FeatureKey]);

export function Logo({ light }: { light?: boolean }) {
  return (
    <Link to="/" className="flex items-center gap-3" aria-label={`${site.brand.name} — ${site.ui.homeLink}`}>
      <img src={site.brand.logoMark} alt="" className="h-8 w-8" width={32} height={32} />
      <span className={cx('font-display text-[1.35rem] leading-none tracking-tight', light ? 'text-stone' : 'text-ink')}>{site.brand.name}</span>
    </Link>
  );
}

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [more, setMore] = useState(false);
  const moreRef = useRef<HTMLDivElement>(null);
  const { pathname } = useLocation();

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24);
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);
  useEffect(() => {
    setOpen(false);
    setMore(false);
  }, [pathname]);
  useEffect(() => {
    lockScroll(open);
  }, [open]);
  useEffect(() => {
    if (!more) return;
    const close = (e: MouseEvent | KeyboardEvent) => {
      if (e instanceof KeyboardEvent ? e.key === 'Escape' : !moreRef.current?.contains(e.target as Node)) setMore(false);
    };
    document.addEventListener('mousedown', close);
    document.addEventListener('keydown', close);
    return () => {
      document.removeEventListener('mousedown', close);
      document.removeEventListener('keydown', close);
    };
  }, [more]);

  const link = ({ isActive }: { isActive: boolean }) =>
    cx('relative py-2 text-[14px] font-medium transition-colors hover:text-teal', isActive ? 'text-teal after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:bg-teal' : 'text-ink/80');

  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:bg-ink focus:px-4 focus:py-2 focus:text-stone">
        {site.ui.skipToContent}
      </a>
      <header className={cx('fixed inset-x-0 top-0 z-50 transition-all duration-500', scrolled || open ? 'border-b border-line/80 bg-stone/95 backdrop-blur-md' : 'bg-transparent')}>
        <div className="container-site flex h-[var(--nav-h)] items-center justify-between gap-6">
          <Logo />
          <nav aria-label="Primary" className="hidden items-center gap-8 lg:flex">
            {site.nav.primary.map((n) => (
              <NavLink key={n.to} to={n.to} end={n.to === '/'} className={link}>
                {n.label}
              </NavLink>
            ))}
            <div ref={moreRef} className="relative">
              <button type="button" aria-expanded={more} aria-haspopup="true" onClick={() => setMore((v) => !v)} className="flex items-center gap-1 py-2 text-[14px] font-medium text-ink/80 hover:text-teal">
                {site.nav.moreLabel}
                <Icon name="chevronDown" className={cx('h-4 w-4 transition-transform', more && 'rotate-180')} />
              </button>
              <AnimatePresence>
                {more && (
                  <motion.ul
                    initial={{ opacity: 0, y: -6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.2 }}
                    className="absolute right-0 top-full mt-3 w-60 border border-line bg-paper py-2 shadow-[0_20px_40px_-20px_rgba(28,35,33,.3)]"
                  >
                    {moreItems().map((m) => (
                      <li key={m.to}>
                        <NavLink to={m.to} className={({ isActive }) => cx('block px-5 py-2.5 text-[14px] hover:bg-stone', isActive && 'text-teal')}>
                          {m.label}
                        </NavLink>
                      </li>
                    ))}
                  </motion.ul>
                )}
              </AnimatePresence>
            </div>
          </nav>
          <div className="hidden items-center gap-3 lg:flex">
            <CallButton iconOnly variant="outline" className="w-12 px-0" />
            <SiteVisitButton />
          </div>
          <button type="button" onClick={() => setOpen((v) => !v)} className="-mr-2 flex h-12 w-12 items-center justify-center lg:hidden" aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? site.ui.closeMenu : site.ui.openMenu}>
            <Icon name={open ? 'close' : 'menu'} className="h-6 w-6" />
          </button>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-x-0 bottom-0 top-[var(--nav-h)] z-40 overflow-y-auto bg-stone lg:hidden"
          >
            <nav aria-label="Mobile" className="container-site flex min-h-full flex-col py-8 pb-[calc(var(--mobile-bar-h)+2rem)]">
              <ul className="space-y-1">
                {[...site.nav.primary, ...moreItems()].map((n, i) => (
                  <motion.li key={n.to} initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.03 * i }}>
                    <NavLink to={n.to} end={n.to === '/'} className={({ isActive }) => cx('flex items-center justify-between border-b border-line py-4 font-display text-[1.7rem]', isActive && 'text-teal')}>
                      {n.label}
                      <Icon name="arrow" className="h-5 w-5 text-mute" />
                    </NavLink>
                  </motion.li>
                ))}
              </ul>
              <div className="mt-8 grid grid-cols-2 gap-3">
                <WhatsAppButton variant="dark" />
                <CallButton />
              </div>
              <p className="mt-6 text-[13px] text-mute">{site.contact.address.line2}, {site.contact.address.city}</p>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
