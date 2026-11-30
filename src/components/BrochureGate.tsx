import { useEffect, useId, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import Icon from './Icon';
import { site } from '../config/site.config';
import type { Project } from '../types';
import { projectVars, whatsappUrl } from '../lib/utils';
import { lockScroll } from '../lib/smooth';

/** Brochure download: a short form step first (opens a pre-filled WhatsApp message), then serves the static PDF. */
export default function BrochureGate({ project, className = 'btn-outline' }: { project: Project; className?: string }) {
  const [open, setOpen] = useState(false);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [error, setError] = useState(false);
  const id = useId();
  const t = site.brochureGate;

  useEffect(() => {
    if (!open) return;
    lockScroll(true);
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => {
      lockScroll(false);
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  if (!project.brochure) return null;

  const download = () => {
    const a = document.createElement('a');
    a.href = project.brochure!;
    a.download = project.brochure!.split('/').pop()!;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setOpen(false);
  };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !/^\+?[\d\s-]{10,15}$/.test(phone.trim())) return setError(true);
    window.open(whatsappUrl('brochure', { ...projectVars(project), name: `${name.trim()} (${phone.trim()})` }), '_blank', 'noopener');
    download();
  };

  return (
    <>
      <button type="button" onClick={() => setOpen(true)} className={className}>
        <Icon name="download" className="h-[18px] w-[18px]" />
        {site.cta.brochure}
      </button>
      {createPortal(
        <AnimatePresence>
          {open && (
            <motion.div className="fixed inset-0 z-[60] flex items-end justify-center bg-ink/60 p-0 sm:items-center sm:p-6" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setOpen(false)}>
              <motion.form
                role="dialog"
                aria-modal="true"
                aria-labelledby={`${id}-t`}
                onSubmit={submit}
                onClick={(e) => e.stopPropagation()}
                initial={{ y: 40, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: 40, opacity: 0 }}
                transition={{ duration: 0.35, ease: [0.22, 0.61, 0.36, 1] }}
                className="w-full max-w-md bg-stone p-6 pb-8 sm:p-8"
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="eyebrow">{project.name}</p>
                    <h2 id={`${id}-t`} className="mt-2 font-display text-3xl">{t.title}</h2>
                  </div>
                  <button type="button" onClick={() => setOpen(false)} className="-mr-2 -mt-1 flex h-11 w-11 items-center justify-center" aria-label={site.ui.close}>
                    <Icon name="close" />
                  </button>
                </div>
                <p className="mt-3 text-[14px] text-mute">{t.body}</p>
                <div className="mt-6 space-y-4">
                  <div>
                    <label className="label" htmlFor={`${id}-n`}>{t.name}</label>
                    <input id={`${id}-n`} className="field" value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" autoFocus />
                  </div>
                  <div>
                    <label className="label" htmlFor={`${id}-p`}>{t.phone}</label>
                    <input id={`${id}-p`} className="field" type="tel" inputMode="tel" value={phone} onChange={(e) => setPhone(e.target.value)} autoComplete="tel" />
                  </div>
                  {error && <p role="alert" className="text-[13px] text-terra">{site.contactPage.form.required}</p>}
                </div>
                <div className="mt-7 flex flex-col gap-3">
                  <button type="submit" className="btn-primary w-full">
                    <Icon name="whatsapp" className="h-[18px] w-[18px]" /> {t.submitWhatsApp}
                  </button>
                  <button type="button" onClick={download} className="btn-ghost justify-center">{t.submitDirect}</button>
                </div>
                <p className="mt-4 text-center text-[12px] text-mute">{t.note}</p>
              </motion.form>
            </motion.div>
          )}
        </AnimatePresence>,
        document.body,
      )}
    </>
  );
}
