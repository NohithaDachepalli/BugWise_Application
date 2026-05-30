export default function DashboardLoading() {
  return (
    <div className="flex min-h-[320px] items-center justify-center">
      <div className="flex items-center gap-3 rounded-full border border-border/70 bg-card/70 px-5 py-3 text-sm font-medium text-foreground">
        <span className="h-4 w-4 animate-spin rounded-full border-2 border-emerald-500 border-t-transparent" />
        Loading your bug workspace...
      </div>
    </div>
  );
}
