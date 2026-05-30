import { AnimatedCounter } from '@/components/AnimatedCounter';
import { AuthNavLink } from '@/components/AuthNavLink';
import { Bot, Bug, ShieldCheck } from 'lucide-react';

export default function HomePage() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-gradient-animate text-slate-900 dark:text-white">
      <div className="absolute inset-0">
        <div className="pointer-events-none absolute -left-48 -top-24 h-80 w-80 rounded-full bg-teal-300/25 blur-3xl animate-[pulse_8s_ease-in-out_infinite]" />
        <div className="pointer-events-none absolute right-10 top-32 h-64 w-64 rounded-full bg-rose-300/20 blur-3xl animate-[pulse_10s_ease-in-out_infinite]" />
        <div className="pointer-events-none absolute left-1/2 top-20 h-96 w-96 -translate-x-1/2 rounded-full bg-sky-300/20 blur-3xl animate-[pulse_9s_ease-in-out_infinite]" />
      </div>

      <header className="relative z-10 mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-6 md:px-12">
        <div className="text-lg font-bold tracking-tight text-slate-900 dark:text-white">BugWise - AI Bug Tracker</div>
        <nav className="flex items-center gap-3">
          <AuthNavLink
            href="/sign-in"
            className="btn-interactive rounded-full border border-slate-300/80 bg-white/70 px-4 py-2 text-sm font-semibold text-slate-700 backdrop-blur dark:border-white/20 dark:bg-white/10 dark:text-white"
          >
            Sign In
          </AuthNavLink>
          <AuthNavLink
            href="/sign-up"
            className="btn-interactive rounded-full bg-teal-500 px-4 py-2 text-sm font-semibold text-white"
          >
            Sign Up
          </AuthNavLink>
        </nav>
      </header>

      <section className="relative z-10 flex min-h-[75vh] items-center justify-center px-6 py-16 text-center md:px-12">
        <div className="w-full max-w-3xl rounded-3xl border border-white/60 bg-white/65 p-10 shadow-2xl backdrop-blur-xl animate-fade-in dark:border-white/10 dark:bg-slate-900/55">
          <p className="mb-4 text-sm uppercase tracking-widest text-teal-600 dark:text-emerald-300">AI-Powered Issue Tracking</p>
          <h1 className="mx-auto mb-6 max-w-2xl text-2xl font-extrabold leading-tight text-slate-900 dark:text-white md:text-4xl">
            <span className="bg-gradient-to-r from-teal-500 via-sky-500 to-rose-400 bg-clip-text text-transparent animate-typing">
              Track, Analyze, and Fix Bugs Faster with AI
            </span>
          </h1>
          <p className="mb-10 text-lg text-slate-600 dark:text-slate-300">
            BugWise brings intelligent duplicate detection, context-aware suggestions, and actionable tracking into one modern dashboard-designed for teams moving at speed.
          </p>

          <div className="mx-auto flex flex-wrap justify-center gap-4">
            <AuthNavLink
              href="/sign-in"
              className="btn-interactive inline-flex rounded-xl bg-teal-500 px-6 py-3 text-lg font-semibold text-white shadow-lg transition hover:shadow-xl"
            >
              Sign In
            </AuthNavLink>
            <AuthNavLink
              href="/sign-up"
              className="btn-interactive inline-flex rounded-xl border border-slate-300/80 bg-white/75 px-6 py-3 text-lg font-semibold text-slate-700 shadow-lg transition hover:bg-white/90 hover:shadow-xl dark:border-white/20 dark:bg-white/10 dark:text-white dark:hover:bg-white/20"
            >
              Sign Up
            </AuthNavLink>
          </div>
        </div>
      </section>

      <section className="relative z-10 mx-auto mb-12 max-w-6xl px-6 md:px-12">
        <h2 className="mb-8 text-center text-3xl font-bold text-slate-900 dark:text-white">Platform Features</h2>
        <div className="grid gap-6 md:grid-cols-3">
          <div className="glass p-6 text-left transition hover:-translate-y-1 hover:shadow-xl">
            <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-teal-500/15 text-teal-600 dark:bg-sky-500/25 dark:text-cyan-300">
              <Bot className="h-6 w-6" />
            </div>
            <h3 className="text-xl font-semibold text-slate-900 dark:text-white">AI Suggestions</h3>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">Get instant fix recommendations for the reported issue, tailored by context.</p>
          </div>
          <div className="glass p-6 text-left transition hover:-translate-y-1 hover:shadow-xl">
            <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-500/15 text-emerald-600 dark:bg-fuchsia-500/25 dark:text-fuchsia-200">
              <ShieldCheck className="h-6 w-6" />
            </div>
            <h3 className="text-xl font-semibold text-slate-900 dark:text-white">Duplicate Detection</h3>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">Prevent duplicate reports with robust TF-IDF similarity checks.</p>
          </div>
          <div className="glass p-6 text-left transition hover:-translate-y-1 hover:shadow-xl">
            <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-rose-500/15 text-rose-500 dark:bg-purple-500/25 dark:text-purple-200">
              <Bug className="h-6 w-6" />
            </div>
            <h3 className="text-xl font-semibold text-slate-900 dark:text-white">Smart Dashboard</h3>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">Visualize progress and AI-driven insights in a single pane.</p>
          </div>
        </div>
      </section>

      <section className="relative z-10 mx-auto mb-16 max-w-6xl px-6 md:px-12">
        <h2 className="mb-8 text-center text-3xl font-bold text-slate-900 dark:text-white">Trusted By Teams</h2>
        <div className="grid gap-6 md:grid-cols-3">
          <AnimatedCounter label="Bugs tracked" end={12000} suffix="+" />
          <AnimatedCounter label="Fix speed improvement" end={52} suffix="%" />
          <AnimatedCounter label="Users" end={4200} suffix="+" />
        </div>
      </section>

      <section className="relative z-10 mx-auto max-w-6xl px-6 pb-16 md:px-12">
        <div className="glass rounded-3xl border border-white/60 bg-white/65 p-8 text-center shadow-2xl backdrop-blur-xl dark:border-white/10 dark:bg-slate-900/55">
          <h3 className="text-2xl font-bold text-slate-900 dark:text-white">See it in action</h3>
          <p className="mt-2 text-slate-600 dark:text-slate-300">Get a quick look at your future dashboard with real-time metrics and bug workflows.</p>
          <div className="mx-auto mt-6 h-[220px] max-w-4xl rounded-2xl bg-gradient-to-br from-teal-100 via-white to-sky-100 p-4 shadow-inner dark:from-slate-900 dark:to-slate-800/60">
            <div className="h-full w-full rounded-xl border border-white/70 bg-white/60 dark:border-slate-700 dark:bg-black/20" />
          </div>
        </div>
      </section>

      <footer className="relative z-10 mx-auto flex w-full max-w-6xl justify-between px-6 py-8 text-sm text-slate-500 md:px-12 dark:text-slate-400">
        <span>© {new Date().getFullYear()} BugWise</span>
        <span>Built with Next.js + Clerk + Tailwind</span>
      </footer>
    </main>
  );
}
