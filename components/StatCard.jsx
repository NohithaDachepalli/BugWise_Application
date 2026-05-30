'use client';

import { motion } from 'framer-motion';

export function StatCard({ title, value, accent, helper }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
      className="surface-soft rounded-[28px] p-5 shadow-glow"
    >
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm text-slate-500 dark:text-slate-400">{title}</p>
          <p className="mt-4 text-4xl font-semibold tracking-tight text-foreground">{value}</p>
        </div>
        <span className="h-3 w-3 rounded-full" style={{ backgroundColor: accent }} />
      </div>
      <p className="mt-6 text-sm text-slate-500 dark:text-slate-400">{helper}</p>
    </motion.div>
  );
}
