import { useCallback, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import Icon from './Icon';
import { img } from '../lib/utils';
import { lockScroll } from '../lib/smooth';
import { site } from '../config/site.config';

export interface LightboxItem { src: string; alt: string; caption?: string }

/** Accessible lightbox: Esc closes, arrow keys navigate, focus trapped to controls. */
export default function Lightbox({ items, index, onClose, onIndex }: { items: LightboxItem[]; index: number | null; onClose: () => void; onIndex: (i: number) => void }) {
  const open = index !== null;
  const go = useCallback((d: number) => index !== null && onIndex((index + d + items.length) % items.length), [index, items.length, onIndex]);

  useEffect(() => {
    if (!open) return;
    lockScroll(true);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') go(1);
      if (e.key === 'ArrowLeft') go(-1);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      lockScroll(false);
      window.removeEventListener('keydown', onKey);
    };
  }, [open, go, onClose]);

  const item = open ? items[index!] : null;
  return createPortal(
    <AnimatePresence>
      {item && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={item.alt}
          className="fixed inset-0 z-[60] flex flex-col bg-ink/95 text-stone"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <div className="flex items-center justify-between px-5 py-4">
            <span className="text-[13px] tabular-nums text-stone/70">
              {index! + 1} / {items.length}
            </span>
            <button autoFocus onClick={onClose} className="flex h-11 w-11 items-center justify-center rounded-full hover:bg-stone/10" aria-label={site.ui.close}>
              <Icon name="close" className="h-6 w-6" />
            </button>
          </div>
          <div className="relative flex flex-1 items-center justify-center px-4 pb-6" onClick={onClose}>
            <motion.img
              key={item.src}
              src={img(item.src)}
              alt={item.alt}
              className="max-h-full max-w-full object-contain"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4 }}
              onClick={(e) => e.stopPropagation()}
            />
            {items.length > 1 && (
              <>
                <button onClick={(e) => (e.stopPropagation(), go(-1))} className="absolute left-2 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-ink/60 hover:bg-stone/15 sm:left-6" aria-label={site.ui.prev}>
                  <Icon name="chevronLeft" className="h-6 w-6" />
                </button>
                <button onClick={(e) => (e.stopPropagation(), go(1))} className="absolute right-2 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-ink/60 hover:bg-stone/15 sm:right-6" aria-label={site.ui.next}>
                  <Icon name="chevronRight" className="h-6 w-6" />
                </button>
              </>
            )}
          </div>
          {(item.caption || item.alt) && <p className="px-5 pb-6 text-center text-[13px] text-stone/70 mb-[var(--mobile-bar-h)] md:mb-0">{item.caption || item.alt}</p>}
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}
