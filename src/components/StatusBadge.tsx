import { site } from '../config/site.config';
import type { ProjectStatus } from '../types';
import { cx } from '../lib/utils';

const tone: Record<ProjectStatus, string> = {
  ongoing: 'bg-stone text-ink',
  'ready-to-move': 'bg-teal text-stone',
  upcoming: 'bg-brass text-ink',
  completed: 'bg-ink text-stone',
};

export default function StatusBadge({ status, className }: { status: ProjectStatus; className?: string }) {
  return (
    <span className={cx('inline-flex items-center gap-1.5 rounded-xs px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.14em]', tone[status], className)}>
      <span className="h-1.5 w-1.5 rounded-full bg-current opacity-70" />
      {site.labels.status[status]}
    </span>
  );
}
