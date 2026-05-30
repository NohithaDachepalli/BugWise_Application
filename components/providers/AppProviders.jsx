'use client';

import { ClerkProvider } from '@clerk/nextjs';
import { ThemeProvider } from 'next-themes';
import { Toaster } from 'sonner';
import { ClerkRuntimeBoundary } from '@/components/auth/ClerkRuntimeBoundary';

export function AppProviders({ children }) {
  const publishableKey = process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY;

  if (!publishableKey) {
    return (
      <ThemeProvider attribute="class" defaultTheme="light" enableSystem>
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

  return (
    <ClerkRuntimeBoundary>
      <ClerkProvider publishableKey={publishableKey}>
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem>
          {children}
          <Toaster
            richColors
            position="top-right"
            toastOptions={{
              className: 'border border-border bg-card text-foreground',
            }}
          />
        </ThemeProvider>
      </ClerkProvider>
    </ClerkRuntimeBoundary>
  );
}
