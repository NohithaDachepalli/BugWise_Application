'use client';

import Link from 'next/link';

export function AuthUnavailableCard({
  title = 'Authentication is temporarily unavailable',
  description = 'BugWise could not load the Clerk authentication script in this browser session. This usually means the local network, DNS, firewall, or an extension blocked the Clerk asset request.',
}) {
  return (
    <section className="w-full max-w-xl rounded-3xl border border-white/70 bg-white/80 p-8 shadow-2xl backdrop-blur-xl">
      <div className="inline-flex rounded-full border border-amber-200 bg-amber-50 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-amber-700">
        Auth fallback
      </div>

      <h1 className="mt-5 text-3xl font-bold text-slate-900">{title}</h1>
      <p className="mt-3 text-sm leading-6 text-slate-600">{description}</p>

      <div className="mt-6 rounded-2xl border border-slate-200 bg-slate-50 p-4 text-sm text-slate-700">
        <p className="font-semibold text-slate-900">What to check</p>
        <p className="mt-2">Allow requests to Clerk in the browser, then reload this page. If you are offline, reconnect and try again.</p>
      </div>

      <div className="mt-6 flex flex-wrap gap-3">
        <button
          type="button"
          onClick={() => window.location.reload()}
          className="rounded-xl bg-teal-500 px-5 py-3 text-sm font-semibold text-white transition hover:bg-teal-400"
        >
          Reload page
        </button>
        <Link
          href="/"
          className="rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
        >
          Back to home
        </Link>
      </div>
    </section>
  );
}
