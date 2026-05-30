import Link from 'next/link';
import { SignIn } from '@clerk/nextjs';
import { ClerkRuntimeBoundary } from '@/components/auth/ClerkRuntimeBoundary';

export default function SignInPage() {
  if (!process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-gradient-to-br from-[#f7fffd] via-[#eef8ff] to-[#fff4ec]">
        <p className="text-slate-800">Clerk key missing</p>
      </main>
    );
  }

  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-gradient-to-br from-[#f7fffd] via-[#eef8ff] to-[#fff4ec] px-4">
      <div className="absolute -left-32 -top-32 h-96 w-96 rounded-full bg-teal-300/25 blur-3xl" />
      <div className="absolute -bottom-32 -right-32 h-96 w-96 rounded-full bg-rose-300/20 blur-3xl" />

      <section className="relative w-full max-w-md rounded-2xl border border-white/70 bg-white/70 p-8 shadow-2xl backdrop-blur-xl">
        <div className="mb-6 text-center">
          <h1 className="text-3xl font-bold text-slate-900">Welcome Back</h1>
          <p className="mt-2 text-sm text-slate-600">
            Sign in to continue to <span className="text-teal-600">BugWise</span>
          </p>
        </div>

        <ClerkRuntimeBoundary>
          <SignIn
            path="/sign-in"
            routing="path"
            signUpUrl="/sign-up"
            forceRedirectUrl="/dashboard"
            appearance={{
              variables: {
                colorPrimary: '#14b8a6',
                colorBackground: 'transparent',
                colorText: '#17324d',
                colorInputBackground: '#ffffff',
                colorInputBorder: '#cbd5e1',
                borderRadius: '12px',
              },
              elements: {
                card: 'bg-transparent border-none shadow-none',
                headerTitle: 'hidden',
                headerSubtitle: 'hidden',
                formFieldInput:
                  'rounded-xl border border-slate-300 bg-white px-4 py-3 text-slate-900 placeholder-slate-400 focus:ring-2 focus:ring-teal-500',
                socialButtonsBlockButton:
                  'rounded-xl bg-white text-slate-700 border border-slate-300 hover:bg-slate-50 transition-all',
                buttonPrimary:
                  'rounded-xl bg-teal-500 px-4 py-3 text-white hover:bg-teal-400 transition-all',
                footerActionLink: 'text-teal-600 hover:text-teal-500',
              },
            }}
          />
        </ClerkRuntimeBoundary>

        <div className="mt-6 text-center text-sm text-slate-600">
          Don&apos;t have an account?{' '}
          <Link href="/sign-up" className="font-semibold text-teal-600 hover:text-teal-500">
            Sign Up
          </Link>
        </div>
      </section>
    </main>
  );
}
