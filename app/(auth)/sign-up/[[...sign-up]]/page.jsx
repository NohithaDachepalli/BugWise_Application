import Link from 'next/link';
import { ClerkLoaded, ClerkLoading, SignUp } from '@clerk/nextjs';
import { ClerkRuntimeBoundary } from '@/components/auth/ClerkRuntimeBoundary';

export default function SignUpPage() {
  if (!process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-gradient-to-b from-[#f7fffd] via-[#eef8ff] to-[#fff4ec] px-4">
        <section className="w-full max-w-md rounded-2xl border border-white/70 bg-white/70 p-8 shadow-lg backdrop-blur-lg animate-fade-in">
          <h1 className="text-center text-2xl font-semibold text-slate-900">Clerk setup required</h1>
          <p className="mt-3 text-center text-sm text-slate-600">
            Add `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY` and `CLERK_SECRET_KEY` to your `.env.local` file to enable sign-up.
          </p>
        </section>
      </main>
    );
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-gradient-to-b from-[#f7fffd] via-[#eef8ff] to-[#fff4ec] px-4">
      <section className="w-full max-w-md rounded-2xl border border-white/70 bg-white/70 p-8 shadow-lg backdrop-blur-lg animate-fade-in">
        <div className="mb-6 text-center">
          <h1 className="text-3xl font-bold text-slate-900">Sign Up</h1>
          <p className="mt-2 text-sm text-slate-600">Create your account and start tracking bugs in seconds</p>
        </div>

        <ClerkRuntimeBoundary>
          <ClerkLoading>
            <div className="rounded-xl border border-slate-200 bg-white p-6 text-center text-slate-700">Loading sign-up...</div>
          </ClerkLoading>

          <ClerkLoaded>
            <SignUp
              path="/sign-up"
              routing="path"
              signInUrl="/sign-in"
              forceRedirectUrl="/dashboard"
              appearance={{
                variables: {
                  colorPrimary: '#14b8a6',
                  colorBackground: '#ffffff',
                  colorText: '#17324d',
                  colorInputBackground: '#ffffff',
                  colorInputBorder: '#cbd5e1',
                  borderRadius: '12px',
                },
                elements: {
                  card: 'bg-transparent border-none shadow-none',
                  headerTitle: 'text-3xl font-bold text-slate-900',
                  headerSubtitle: 'text-sm text-slate-600',
                  formFieldInput: 'rounded-xl border border-slate-300 bg-white px-4 py-3 text-slate-900 placeholder-slate-400',
                  socialButtonsBlockButton: 'rounded-xl bg-white text-slate-700 border border-slate-300 hover:bg-slate-50',
                  buttonPrimary: 'rounded-xl bg-teal-500 px-4 py-3 text-white hover:bg-teal-400',
                  footerActionLink: 'text-teal-600 hover:text-teal-500',
                },
              }}
            />

            <p className="mt-6 text-center text-sm text-slate-600">
              Already have an account?{' '}
              <Link href="/sign-in" className="font-semibold text-teal-600 hover:text-teal-500">
                Sign In
              </Link>
            </p>
          </ClerkLoaded>
        </ClerkRuntimeBoundary>
      </section>
    </main>
  );
}
