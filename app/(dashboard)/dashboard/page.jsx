import { auth } from '@clerk/nextjs/server';
import Link from 'next/link';
import { Bot, Bug, ShieldCheck, Zap } from 'lucide-react';
import { getBugsForUser } from '@/lib/bug-data';
import { getCategoryCounts, getStatusCounts } from '@/utils/format';
import { StatCard } from '@/components/StatCard';
import { RecentBugCard } from '@/components/RecentBugCard';

export default async function DashboardPage() {
  const { userId } = await auth();
  const bugs = await getBugsForUser(userId);
  const counts = getStatusCounts(bugs);
  const categoryCounts = getCategoryCounts(bugs);
  const recentBugs = bugs.slice(0, 3);

  return (
    <div className="space-y-10 px-4 py-10 sm:px-8 lg:px-16">
      <div className="relative overflow-hidden rounded-[32px] border border-white/75 bg-gradient-to-br from-[#dff6f2] via-[#ecf8ff] to-[#fff0e7] p-8 shadow-[0_30px_80px_rgba(15,23,42,0.10)] md:p-10">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(20,184,166,0.18),transparent_30%),radial-gradient(circle_at_bottom_right,rgba(251,146,60,0.16),transparent_26%)]" />
        <div className="relative z-10 mx-auto flex max-w-5xl flex-col items-center text-center">
          <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-teal-200 bg-white/70 px-4 py-1 text-sm font-medium text-teal-700 backdrop-blur">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-teal-500 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-teal-500" />
            </span>
            AI-Powered Bug Tracking
          </div>

          <h1 className="text-4xl font-extrabold tracking-tight text-slate-900 md:text-6xl">
            Squash Bugs Faster with <br className="hidden md:block" />
            <span className="bg-gradient-to-r from-cyan-600 via-sky-500 to-rose-400 bg-clip-text text-transparent">Intelligent Suggestions</span>
          </h1>

          <p className="mt-5 max-w-3xl text-lg leading-8 text-slate-600 md:text-xl">
            BugWise is a modern issue tracker that uses AI to detect duplicate reports and automatically suggests actionable fixes based on the context of your bugs.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Link href="/report-bug" className="btn-primary inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-teal-400 to-cyan-500 px-7 py-3 text-lg font-semibold text-slate-950 shadow-lg shadow-cyan-500/30 transition hover:from-teal-300 hover:to-cyan-400">
              Get Started Free <Zap className="h-5 w-5" />
            </Link>
            <Link href="#features" className="btn-secondary rounded-2xl border border-slate-300 bg-white/75 px-7 py-3 text-lg text-slate-700 transition hover:bg-white/90">
              Learn More
            </Link>
          </div>
        </div>
      </div>

      <div id="features" className="mx-auto grid max-w-5xl gap-8 md:grid-cols-3">
        <FeatureCard
          icon={<Bot className="h-8 w-8 text-cyan-600 dark:text-cyan-300" />}
          title="AI Fix Suggestions"
          desc="Instantly receive possible solutions to your bugs based on an intelligent keyword rule engine."
        />
        <FeatureCard
          icon={<ShieldCheck className="h-8 w-8 text-emerald-600 dark:text-emerald-300" />}
          title="Duplicate Detection"
          desc="Our TF-IDF model scans incoming bugs against your corpus to warn you of duplicates before creation."
        />
        <FeatureCard
          icon={<Bug className="h-8 w-8 text-rose-500 dark:text-rose-300" />}
          title="Streamlined Tracking"
          desc="Filter, search, and update bug statuses with a blazing fast UI and modern design."
        />
      </div>

      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
        <StatCard title="Total Bugs" value={counts.total} accent="#10b981" helper="Every issue you have reported in this workspace." />
        <StatCard title="Open" value={counts.Open} accent="#f59e0b" helper="Fresh bugs that still need triage." />
        <StatCard title="In Progress" value={counts['In Progress']} accent="#0ea5e9" helper="Bugs currently being investigated or fixed." />
        <StatCard title="Fixed" value={counts.Fixed} accent="#22c55e" helper="Resolved issues that are ready for verification." />
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
        <div className="surface-soft rounded-[28px] p-6">
          <p className="text-sm font-medium text-teal-700 dark:text-emerald-400">Recent activity</p>
          <h2 className="mt-1 text-2xl font-semibold text-slate-900 dark:text-white">Latest bugs and AI suggestions</h2>
          <div className="mt-5 grid gap-4">
            {recentBugs.length > 0 ? (
              recentBugs.map((bug) => <RecentBugCard key={bug._id} bug={bug} />)
            ) : (
              <div className="rounded-xl border border-dashed border-slate-300 p-10 text-center text-sm text-slate-500 dark:border-slate-600 dark:text-slate-400">
                No bugs yet. Report your first bug to see AI-assisted debugging suggestions here.
              </div>
            )}
          </div>
        </div>

        <div className="surface-soft rounded-[28px] p-6">
          <p className="text-sm font-medium text-sky-700 dark:text-sky-400">AI summary</p>
          <h2 className="mt-1 text-2xl font-semibold text-slate-900 dark:text-white">Bug categories in your queue</h2>
          <div className="mt-6 grid gap-4">
            {Object.keys(categoryCounts).length ? (
              Object.entries(categoryCounts).map(([category, value]) => (
                <div key={category} className="flex items-center justify-between rounded-2xl border border-slate-200 bg-white/70 p-5 dark:border-slate-700 dark:bg-slate-800/70">
                  <span className="text-sm font-semibold text-slate-900 dark:text-white">{category}</span>
                  <span className="text-sm text-slate-500 dark:text-slate-400">{value} bugs</span>
                </div>
              ))
            ) : (
              <div className="rounded-xl border border-dashed border-slate-300 p-10 text-center text-sm text-slate-500 dark:border-slate-600 dark:text-slate-400">
                Report bugs to see category distribution and AI summaries.
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function FeatureCard({ icon, title, desc }) {
  return (
    <div className="surface-soft rounded-[28px] p-6 transition hover:-translate-y-1">
      <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-sky-100 to-white dark:from-slate-800 dark:to-slate-900">{icon}</div>
      <h3 className="mb-2 text-xl font-bold text-slate-900 dark:text-white">{title}</h3>
      <p className="leading-relaxed text-slate-600 dark:text-slate-400">{desc}</p>
    </div>
  );
}
