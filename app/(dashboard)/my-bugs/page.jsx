import { auth } from '@clerk/nextjs/server';
import { BugList } from '@/components/BugList';
import { getBugsForUser } from '@/lib/bug-data';

export default async function MyBugsPage() {
  const { userId } = await auth();
  const bugs = await getBugsForUser(userId);

  return (
    <div className="space-y-6">
      <div className="rounded-[28px] border border-border/70 bg-background/70 p-6">
        <p className="text-sm font-medium text-sky-500">My Bugs</p>
        <h1 className="mt-1 text-3xl font-semibold tracking-tight text-foreground">Review your issues, filter them, and update status</h1>
        <p className="mt-3 max-w-3xl text-sm text-slate-500 dark:text-slate-400">
          Only bugs that belong to your Clerk account are loaded here, and each detail view includes the generated AI debugging suggestion.
        </p>
        <div className="mt-5 flex flex-wrap gap-3">
          <a
            href="/api/bugs/export?format=csv"
            className="rounded-full border border-border/70 px-4 py-2 text-sm font-medium text-foreground transition hover:border-emerald-500/40 hover:bg-emerald-500/10"
          >
            Download CSV
          </a>
          <a
            href="/api/bugs/export?format=json"
            className="rounded-full border border-border/70 px-4 py-2 text-sm font-medium text-foreground transition hover:border-sky-500/40 hover:bg-sky-500/10"
          >
            Download JSON
          </a>
        </div>
      </div>
      <BugList bugs={bugs} />
    </div>
  );
}
