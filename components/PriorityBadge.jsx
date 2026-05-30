import clsx from 'clsx';

const priorityStyles = {
  Low: 'text-emerald-600 dark:text-emerald-300',
  Medium: 'text-amber-600 dark:text-amber-300',
  High: 'text-rose-600 dark:text-rose-300',
};

export function PriorityBadge({ priority }) {
  return (
    <span className={clsx('text-sm font-semibold', priorityStyles[priority] || 'text-slate-500')}>
      {priority}
    </span>
  );
}
