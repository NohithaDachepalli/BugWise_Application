'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

export function AuthNavLink({ href, className, children }) {
  const router = useRouter();

  useEffect(() => {
    router.prefetch(href);
  }, [href, router]);

  const prefetchRoute = () => {
    router.prefetch(href);
  };

  return (
    <Link
      href={href}
      prefetch
      onMouseEnter={prefetchRoute}
      onFocus={prefetchRoute}
      style={{ touchAction: 'manipulation' }}
      className={className}
    >
      {children}
    </Link>
  );
}
