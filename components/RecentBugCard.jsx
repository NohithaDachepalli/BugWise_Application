'use client';

import { motion } from 'framer-motion';
import { PriorityBadge } from '@/components/PriorityBadge';
import { StatusBadge } from '@/components/StatusBadge';
import { formatDate } from '@/utils/format';

export function RecentBugCard({ bug }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="surface-soft rounded-[24px] p-5"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="text-lg font-semibold text-foreground">{bug.title}</h3>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">Created {formatDate(bug.createdAt)}</p>
        </div>
        <div className="flex items-center gap-3">
          <PriorityBadge priority={bug.priority} />
          <StatusBadge status={bug.status} />
        </div>
      </div>
      <div className="mt-3 flex flex-wrap items-center gap-3 text-xs text-slate-500 dark:text-slate-400">
        <span className="rounded-full border border-border/70 px-3 py-1">{bug.category || 'Uncategorized'}</span>
        <span className="rounded-full border border-border/70 px-3 py-1">Predicted {bug.predictedSeverity || 'Medium'}</span>
        {bug.duplicate?.isDuplicate ? (
          <span className="rounded-full border border-rose-500/40 bg-rose-500/10 px-3 py-1 text-rose-600 dark:text-rose-300">Duplicate</span>
        ) : null}
      </div>
      <p className="mt-4 line-clamp-2 text-sm text-slate-600 dark:text-slate-300">{bug.description}</p>
      <div className="mt-5 rounded-2xl border border-emerald-500/15 bg-emerald-500/8 p-4">
        <p className="text-xs uppercase tracking-[0.2em] text-emerald-600 dark:text-emerald-300">AI suggested fix</p>
        <p className="mt-2 text-sm text-foreground">{bug.aiSuggestion?.fix}</p>
      </div>
    </motion.div>
  );
}
