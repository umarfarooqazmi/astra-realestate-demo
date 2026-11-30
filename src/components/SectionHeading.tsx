import type { ReactNode } from 'react';
import { Reveal } from './primitives';
import { cx } from '../lib/utils';

export default function SectionHeading({
  eyebrow,
  title,
  body,
  action,
  align = 'left',
  light,
  as: H = 'h2',
  className,
}: {
  eyebrow?: string;
  title: string;
  body?: ReactNode;
  action?: ReactNode;
  align?: 'left' | 'center';
  light?: boolean;
  as?: 'h1' | 'h2';
  className?: string;
}) {
  return (
    <Reveal className={cx('flex flex-col gap-6 md:flex-row md:items-end md:justify-between', align === 'center' && 'items-center text-center md:flex-col md:items-center', className)}>
      <div className={cx('max-w-3xl', align === 'center' && 'mx-auto')}>
        {eyebrow && (
          <p className={cx(light ? 'eyebrow-light' : 'eyebrow', 'mb-4 flex items-center gap-3', align === 'center' && 'justify-center')}>
            <span className={cx('h-px w-8', light ? 'bg-stone/50' : 'bg-teal/50')} />
            {eyebrow}
          </p>
        )}
        <H className={cx(H === 'h1' ? 't-h1' : 't-h2', light ? 'text-stone' : 'text-ink')}>{title}</H>
        {body && <div className={cx('mt-5 max-w-2xl', light ? 'text-stone/75 text-[17px] leading-relaxed' : 'lede', align === 'center' && 'mx-auto')}>{body}</div>}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </Reveal>
  );
}
