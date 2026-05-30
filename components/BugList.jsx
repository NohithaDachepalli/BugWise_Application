'use client';

import { useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { toast } from 'sonner';
import { PriorityBadge } from '@/components/PriorityBadge';
import { StatusBadge } from '@/components/StatusBadge';
import { formatDate } from '@/utils/format';

const statuses = ['All', 'Open', 'In Progress', 'Fixed'];

export function BugList({ bugs, initialStatus = 'All' }) {
  const router = useRouter();
  const [filter, setFilter] = useState(initialStatus);
  const [selectedBugId, setSelectedBugId] = useState(bugs[0]?._id || null);
  const [isUpdating, setIsUpdating] = useState(false);

  const filteredBugs = useMemo(() => {
    if (filter === 'All') {
      return bugs;
    }

    return bugs.filter((bug) => bug.status === filter);
  }, [bugs, filter]);

  const selectedBug = filteredBugs.find((bug) => bug._id === selectedBugId) || filteredBugs[0] || null;

  async function updateStatus(status) {
    if (!selectedBug) {
      return;
    }

    try {
      setIsUpdating(true);
      const response = await fetch(`/api/bugs/${selectedBug._id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status }),
      });

      if (!response.ok) {
        throw new Error('Could not update status.');
      }

      toast.success('Bug status updated.');
      router.refresh();
    } catch (error) {
      toast.error(error.message || 'Status update failed.');
    } finally {
      setIsUpdating(false);
    }
  }

  return (
    <div className="grid gap-6 xl:grid-cols-[360px_1fr]">
      <div className="rounded-[28px] border border-border/70 bg-background/70 p-5">
        <div className="flex flex-wrap gap-2">
          {statuses.map((status) => (
            <button
              key={status}
              type="button"
              onClick={() => setFilter(status)}
              className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                filter === status
                  ? 'bg-emerald-500 text-white'
                  : 'bg-muted text-slate-600 hover:bg-slate-200 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800'
              }`}
            >
              {status}
            </button>
          ))}
        </div>

        <div className="mt-5 grid gap-3">
          {filteredBugs.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-border p-8 text-center text-sm text-slate-500 dark:text-slate-400">
              No bugs found for this filter yet.
            </div>
          ) : (
            filteredBugs.map((bug, index) => (
              <motion.button
                key={bug._id}
                type="button"
                onClick={() => setSelectedBugId(bug._id)}
                initial={{ opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.25, delay: index * 0.04 }}
                className={`rounded-[24px] border p-4 text-left transition ${
                  selectedBug?._id === bug._id
                    ? 'border-emerald-500/50 bg-emerald-500/10'
                    : 'border-border/70 bg-card/40 hover:border-emerald-500/30'
                }`}
              >
                <div className="flex items-center justify-between gap-3">
                  <h3 className="line-clamp-1 text-base font-semibold text-foreground">{bug.title}</h3>
                  <StatusBadge status={bug.status} />
                </div>
                <p className="mt-2 line-clamp-2 text-sm text-slate-500 dark:text-slate-400">{bug.description}</p>
                <div className="mt-4 flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                  <PriorityBadge priority={bug.priority} />
                  <span>{bug.category || 'Uncategorized'}</span>
                  <span>{formatDate(bug.createdAt)}</span>
                </div>
                {bug.duplicate?.isDuplicate ? (
                  <div className="mt-3 inline-flex rounded-full border border-rose-500/40 bg-rose-500/10 px-3 py-1 text-xs font-semibold text-rose-600 dark:text-rose-300">
                    Duplicate detected
                  </div>
                ) : null}
              </motion.button>
            ))
          )}
        </div>
      </div>

      <div className="rounded-[28px] border border-border/70 bg-background/70 p-6">
        {!selectedBug ? (
          <div className="flex h-full min-h-[420px] items-center justify-center rounded-[24px] border border-dashed border-border text-sm text-slate-500 dark:text-slate-400">
            Select a bug to see its details and AI suggestion.
          </div>
        ) : (
          <div className="space-y-6">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <p className="text-sm text-slate-500 dark:text-slate-400">Reported {formatDate(selectedBug.createdAt)}</p>
                <h2 className="mt-2 text-3xl font-semibold tracking-tight text-foreground">{selectedBug.title}</h2>
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <PriorityBadge priority={selectedBug.priority} />
                <StatusBadge status={selectedBug.status} />
              </div>
            </div>

            <div className="grid gap-4 lg:grid-cols-2">
              <div className="rounded-[24px] border border-border/70 bg-card/50 p-5">
                <p className="text-xs uppercase tracking-[0.24em] text-slate-500 dark:text-slate-400">Description</p>
                <p className="mt-3 whitespace-pre-wrap text-sm leading-7 text-foreground">{selectedBug.description}</p>
              </div>
              <div className="rounded-[24px] border border-border/70 bg-card/50 p-5">
                <p className="text-xs uppercase tracking-[0.24em] text-slate-500 dark:text-slate-400">Error Message</p>
                <p className="mt-3 whitespace-pre-wrap text-sm leading-7 text-foreground">
                  {selectedBug.errorMessage || 'No error message provided.'}
                </p>
              </div>
            </div>

            <div className="grid gap-4 lg:grid-cols-2">
              <div className="rounded-[24px] border border-border/70 bg-card/50 p-5">
                <p className="text-xs uppercase tracking-[0.24em] text-slate-500 dark:text-slate-400">Language</p>
                <p className="mt-3 text-sm font-semibold text-foreground">{selectedBug.language || 'Not specified'}</p>
              </div>
              <div className="rounded-[24px] border border-border/70 bg-card/50 p-5">
                <p className="text-xs uppercase tracking-[0.24em] text-slate-500 dark:text-slate-400">Framework</p>
                <p className="mt-3 text-sm font-semibold text-foreground">{selectedBug.framework || 'Not specified'}</p>
              </div>
            </div>

            <div className="grid gap-4 lg:grid-cols-2">
              <div className="rounded-[24px] border border-border/70 bg-card/50 p-5">
                <p className="text-xs uppercase tracking-[0.24em] text-slate-500 dark:text-slate-400">Expected vs Actual</p>
                <p className="mt-3 text-sm font-semibold text-foreground">Expected</p>
                <p className="mt-1 whitespace-pre-wrap text-sm text-slate-600 dark:text-slate-300">
                  {selectedBug.expectedBehavior || 'Not specified.'}
                </p>
                <p className="mt-4 text-sm font-semibold text-foreground">Actual</p>
                <p className="mt-1 whitespace-pre-wrap text-sm text-slate-600 dark:text-slate-300">
                  {selectedBug.actualBehavior || 'Not specified.'}
                </p>
              </div>
              <div className="rounded-[24px] border border-border/70 bg-card/50 p-5">
                <p className="text-xs uppercase tracking-[0.24em] text-slate-500 dark:text-slate-400">OS</p>
                <p className="mt-3 text-sm font-semibold text-foreground">{selectedBug.os || 'Not specified'}</p>
              </div>
            </div>

            <div className="grid gap-4 lg:grid-cols-2">
              <div className="rounded-[24px] border border-border/70 bg-card/50 p-5">
                <p className="text-xs uppercase tracking-[0.24em] text-slate-500 dark:text-slate-400">Browser</p>
                <p className="mt-3 text-sm font-semibold text-foreground">{selectedBug.browser || 'Not specified'}</p>
              </div>
            </div>

            <div className="grid gap-4 lg:grid-cols-2">
              <div className="rounded-[24px] border border-amber-500/20 bg-amber-500/10 p-5">
                <p className="text-xs uppercase tracking-[0.24em] text-amber-700 dark:text-amber-200">Possible Cause</p>
                <p className="mt-3 text-sm leading-7 text-foreground">{selectedBug.aiSuggestion?.cause}</p>
              </div>
              <div className="rounded-[24px] border border-emerald-500/20 bg-emerald-500/10 p-5">
                <p className="text-xs uppercase tracking-[0.24em] text-emerald-700 dark:text-emerald-200">Suggested Fix</p>
                <p className="mt-3 text-sm leading-7 text-foreground">{selectedBug.aiSuggestion?.fix}</p>
                <p className="mt-4 text-xs text-slate-500 dark:text-slate-400">Source: {selectedBug.aiSuggestion?.source || 'rule-based'}</p>
              </div>
            </div>

            <div className="grid gap-4 lg:grid-cols-3">
              <div className="rounded-[24px] border border-border/70 bg-card/50 p-5">
                <p className="text-xs uppercase tracking-[0.24em] text-slate-500 dark:text-slate-400">Category</p>
                <p className="mt-3 text-sm font-semibold text-foreground">{selectedBug.category || 'Uncategorized'}</p>
              </div>
              <div className="rounded-[24px] border border-border/70 bg-card/50 p-5">
                <p className="text-xs uppercase tracking-[0.24em] text-slate-500 dark:text-slate-400">Predicted Severity</p>
                <p className="mt-3 text-sm font-semibold text-foreground">{selectedBug.predictedSeverity || 'Medium'}</p>
              </div>
              <div className="rounded-[24px] border border-border/70 bg-card/50 p-5">
                <p className="text-xs uppercase tracking-[0.24em] text-slate-500 dark:text-slate-400">AI Triage</p>
                <p className="mt-3 text-sm font-semibold text-foreground">{selectedBug.triage?.team || 'General'}</p>
                <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">{selectedBug.triage?.reason || 'No triage reason available.'}</p>
              </div>
            </div>

            <div className="grid gap-4 lg:grid-cols-2">
              <div className="rounded-[24px] border border-border/70 bg-card/50 p-5">
                <p className="text-xs uppercase tracking-[0.24em] text-slate-500 dark:text-slate-400">Reported At</p>
                <p className="mt-3 text-sm font-semibold text-foreground">{formatDate(selectedBug.createdAt)}</p>
              </div>
              <div className="rounded-[24px] border border-border/70 bg-card/50 p-5">
                <p className="text-xs uppercase tracking-[0.24em] text-slate-500 dark:text-slate-400">Fixed At</p>
                <p className="mt-3 text-sm font-semibold text-foreground">
                  {selectedBug.fixedAt ? formatDate(selectedBug.fixedAt) : 'Not fixed yet'}
                </p>
              </div>
            </div>

            {selectedBug.duplicate?.isDuplicate ? (
              <div className="rounded-[24px] border border-rose-500/30 bg-rose-500/10 p-5 text-sm text-rose-600 dark:text-rose-300">
                This report looks similar to an earlier bug. Consider reviewing the original before proceeding.
              </div>
            ) : null}

            {selectedBug.suspectedFiles?.length ? (
              <div className="rounded-[24px] border border-border/70 bg-card/50 p-5">
                <p className="text-xs uppercase tracking-[0.24em] text-slate-500 dark:text-slate-400">Suspected Files</p>
                <div className="mt-3 flex flex-wrap gap-2 text-xs text-slate-600 dark:text-slate-300">
                  {selectedBug.suspectedFiles.map((file) => (
                    <span key={file} className="rounded-full border border-border/70 px-3 py-1">
                      {file}
                    </span>
                  ))}
                </div>
              </div>
            ) : null}

            <div>
              <p className="text-sm font-medium text-foreground">Update status</p>
              <div className="mt-3 flex flex-wrap gap-3">
                {statuses.slice(1).map((status) => (
                  <button
                    key={status}
                    type="button"
                    disabled={isUpdating || selectedBug.status === status}
                    onClick={() => updateStatus(status)}
                    className="rounded-full border border-border/70 px-4 py-2 text-sm font-medium transition hover:border-emerald-500/40 hover:bg-emerald-500/10 disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    {isUpdating && selectedBug.status !== status ? 'Saving...' : status}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
