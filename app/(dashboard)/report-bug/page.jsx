import { ReportBugForm } from '@/components/ReportBugForm';

export default function ReportBugPage() {
  return (
    <div className="space-y-6">
      <div className="rounded-[28px] border border-border/70 bg-background/70 p-6">
        <p className="text-sm font-medium text-emerald-500">Report Bug</p>
        <h1 className="mt-1 text-3xl font-semibold tracking-tight text-foreground">Capture the bug with enough signal for AI analysis</h1>
        <p className="mt-3 max-w-3xl text-sm text-slate-500 dark:text-slate-400">
          Every report is stored against the authenticated Clerk user, then analyzed immediately to generate a possible cause and suggested fix.
        </p>
      </div>
      <div className="rounded-[28px] border border-border/70 bg-background/70 p-6">
        <ReportBugForm />
      </div>
    </div>
  );
}
