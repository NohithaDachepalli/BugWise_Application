import { auth } from '@clerk/nextjs/server';
import { redirect } from 'next/navigation';
import { Sidebar } from '@/components/Sidebar';
import { Topbar } from '@/components/Topbar';

export const dynamic = 'force-dynamic';

export default async function DashboardLayout({ children }) {
  const { userId } = await auth();

  if (!userId) {
    redirect('/sign-in');
  }

  return (
    <div className="min-h-screen bg-mesh px-4 py-4 text-foreground dark:bg-mesh-dark sm:px-6 lg:px-8">
      <div className="grid min-h-[calc(100vh-2rem)] w-full gap-4 lg:grid-cols-[280px_1fr]">
        <Sidebar />
        <div className="flex flex-col gap-4">
          <Topbar />
          <div className="flex-1 rounded-[28px] border border-white/60 bg-white/50 p-5 shadow-glow backdrop-blur-xl dark:border-border/70 dark:bg-card/70 sm:p-6">
            {children}
          </div>
        </div>
      </div>
    </div>
  );
}
