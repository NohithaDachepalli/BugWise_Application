import { redirect } from 'next/navigation';
import { auth } from '@clerk/nextjs/server';

export default async function AuthLayout({ children }) {
  const { userId } = await auth();

  if (userId) {
    redirect('/dashboard');
  }

  // ✅ ONLY return children (no UI wrapper)
  return <>{children}</>;
}