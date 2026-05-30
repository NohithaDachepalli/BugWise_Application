'use client';

import { Component } from 'react';
import { usePathname } from 'next/navigation';
import { ThemeProvider } from 'next-themes';
import { Toaster } from 'sonner';
import { AuthUnavailableCard } from '@/components/auth/AuthUnavailableCard';

class Boundary extends Component {
  constructor(props) {
    super(props);
    this.state = { error: null };
  }

  static getDerivedStateFromError(error) {
    return { error };
  }

  componentDidUpdate(prevProps) {
    if (prevProps.resetKey !== this.props.resetKey && this.state.error) {
      this.setState({ error: null });
    }
  }

  render() {
    if (this.state.error) {
      return this.props.fallback(this.state.error);
    }

    return this.props.children;
  }
}

function ProvidersOnly({ children }) {
  return (
    <ThemeProvider attribute="class" defaultTheme="dark" enableSystem>
      {children}
      <Toaster
        richColors
        position="top-right"
        toastOptions={{
          className: 'border border-border bg-card text-foreground',
        }}
      />
    </ThemeProvider>
  );
}

function ClerkFailureFallback({ pathname, children, error }) {
  const isAuthPage = pathname?.startsWith('/sign-in') || pathname?.startsWith('/sign-up');
  const isClerkError =
    error instanceof Error &&
    /clerk|failed_to_load_clerk_js|failed to load clerk/i.test(`${error.name} ${error.message}`);

  if (isAuthPage || isClerkError) {
    if (isAuthPage) {
      return (
        <ProvidersOnly>
          <main className="flex min-h-screen items-center justify-center bg-gradient-to-br from-[#f7fffd] via-[#eef8ff] to-[#fff4ec] px-4">
            <AuthUnavailableCard />
          </main>
        </ProvidersOnly>
      );
    }

    return (
      <ProvidersOnly>
        <div className="fixed inset-x-0 top-0 z-50 flex justify-center px-4 pt-4">
          <div className="max-w-2xl rounded-2xl border border-amber-200 bg-white/95 px-4 py-3 text-sm text-slate-700 shadow-lg backdrop-blur">
            Authentication could not be loaded right now, so the page is running in public mode. Reload after restoring access to Clerk.
          </div>
        </div>
        {children}
      </ProvidersOnly>
    );
  }

  return (
    <ProvidersOnly>
      <main className="flex min-h-screen items-center justify-center px-4">
        <div className="surface-soft w-full max-w-lg rounded-3xl p-8 text-center">
          <h1 className="text-2xl font-semibold text-slate-900 dark:text-white">Something went wrong</h1>
          <p className="mt-3 text-sm text-slate-600 dark:text-slate-300">Reload the page to try again.</p>
        </div>
      </main>
    </ProvidersOnly>
  );
}

export function ClerkRuntimeBoundary({ children }) {
  const pathname = usePathname();

  return (
    <Boundary
      resetKey={pathname}
      fallback={(error) => <ClerkFailureFallback pathname={pathname} error={error}>{children}</ClerkFailureFallback>}
    >
      {children}
    </Boundary>
  );
}
