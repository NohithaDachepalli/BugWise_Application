import Link from 'next/link';
import { LayoutDashboard, Bug, ListChecks, KeyRound } from 'lucide-react';
import { auth, currentUser } from '@clerk/nextjs/server';
import { ThemeToggle } from './ThemeToggle';
import { UserButton } from '@clerk/nextjs';

const navItems = [
  { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/report-bug', label: 'Report Bug', icon: Bug },
  { href: '/my-bugs', label: 'My Bugs', icon: ListChecks },
  { href: '/settings', label: 'Extension Tokens', icon: KeyRound },
];

export async function Sidebar() {
  const { userId } = await auth();
  const user = userId ? await currentUser() : null;

  return (
    <aside className="surface-soft flex h-full w-full flex-col rounded-[28px] p-6 text-slate-800 shadow-glow dark:text-slate-100">
      <div className="mb-10 flex items-center justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-teal-700 dark:text-teal-300">AI Bug Tracker</p>
          <h1 className="mt-2 text-2xl font-semibold text-slate-900 dark:text-white">Ship fixes faster</h1>
        </div>
        <ThemeToggle />
      </div>

      <nav className="flex flex-1 flex-col gap-3">
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              className="group flex items-center gap-3 rounded-2xl border border-slate-200/80 bg-white/75 px-4 py-3 text-sm font-medium text-slate-700 transition hover:border-teal-200 hover:bg-teal-50 hover:text-teal-700 dark:border-white/5 dark:bg-white/5 dark:text-slate-200 dark:hover:border-emerald-300/30 dark:hover:bg-emerald-400/10"
            >
              <Icon className="h-4 w-4 text-teal-600 transition group-hover:scale-110 dark:text-emerald-300" />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>

      <div className="mt-8 rounded-3xl border border-white/60 bg-white/85 p-4 shadow-sm dark:border-white/10 dark:bg-white/5">
        <p className="text-xs uppercase tracking-[0.22em] text-slate-500 dark:text-slate-400">Signed in as</p>
        <p className="mt-3 text-base font-semibold text-slate-900 dark:text-white">{user?.fullName || 'Clerk User'}</p>
        <p className="text-sm text-slate-600 dark:text-slate-300">{user?.primaryEmailAddress?.emailAddress || 'No email found'}</p>
        <div className="mt-4 flex items-center justify-between">
          <span className="text-xs text-slate-500 dark:text-slate-400">Profile</span>
          <UserButton afterSignOutUrl="/sign-in" />
        </div>
      </div>
    </aside>
  );
}
