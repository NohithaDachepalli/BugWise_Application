import Link from 'next/link';

const tasks = [
  { title: 'Report a bug', description: 'Submit a new issue with steps to reproduce.', route: '/report-bug' },
  { title: 'View my bugs', description: 'Track and update existing reports.', route: '/dashboard' },
  { title: 'Duplicate detection', description: 'Check for duplicate bugs automatically.', route: '/dashboard' },
  { title: 'AI suggestions', description: 'Get instant fix suggestions from AI.', route: '/dashboard' },
];

export function LandingTaskBar() {
  return (
    <section className="rounded-[28px] border border-border/70 bg-slate-900/60 p-6 shadow-glow backdrop-blur">
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-xl font-semibold text-white">Quick task bar</h2>
        <p className="text-sm text-slate-300">Manage your workflow in one place.</p>
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        {tasks.map((task) => (
          <Link
            key={task.title}
            href={task.route}
            className="rounded-2xl border border-white/20 bg-white/5 p-4 transition-colors hover:border-white/40 hover:bg-white/10"
          >
            <p className="font-semibold text-white">{task.title}</p>
            <p className="mt-1 text-sm text-slate-300">{task.description}</p>
          </Link>
        ))}
      </div>
    </section>
  );
}
