import clsx from 'clsx';

const statusStyles = {
  Open: 'bg-amber-500/15 text-amber-600 dark:text-amber-300',
  'In Progress': 'bg-sky-500/15 text-sky-600 dark:text-sky-300',
  Fixed: 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-300',
};

export function StatusBadge({ status }) {
  return (
    <span
      className={clsx(
        'inline-flex rounded-full px-3 py-1 text-xs font-semibold',
        statusStyles[status] || 'bg-slate-500/15 text-slate-500'
      )}
    >
      {status}
    </span>
  );
}
