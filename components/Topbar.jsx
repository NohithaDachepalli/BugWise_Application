import { currentUser } from '@clerk/nextjs/server';

export async function Topbar() {
  const user = await currentUser();

  return (
    <div className="surface-soft flex flex-col gap-4 rounded-[28px] p-6 shadow-glow xl:flex-row xl:items-center xl:justify-between">
      <div>
        <p className="text-sm font-medium text-teal-700 dark:text-emerald-400">Welcome back</p>
        <h2 className="mt-1 text-3xl font-semibold tracking-tight text-foreground">
          {user?.firstName ? `${user.firstName}'s workspace` : 'Your bug workspace'}
        </h2>
        <p className="mt-2 max-w-2xl text-sm text-slate-500 dark:text-slate-400">
          Track issues, prioritize the noisy ones, and let the built-in AI suggest the next debugging step.
        </p>
      </div>
      <div className="grid gap-3 rounded-3xl border border-slate-200/80 bg-white/80 px-5 py-4 text-sm text-slate-500 dark:border-border/70 dark:bg-background/60 dark:text-slate-300">
        <span className="font-medium text-foreground">{user?.fullName || 'Clerk User'}</span>
        <span>{user?.primaryEmailAddress?.emailAddress || 'No email found'}</span>
      </div>
    </div>
  );
}
