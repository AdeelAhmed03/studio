'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

export function Analytics() {
  const pathname = usePathname();

  useEffect(() => {
    // Google Analytics
    const gaId = process.env.NEXT_PUBLIC_GA_ID;
    if (gaId) {
      const gtag = (window as any).gtag;
      if (gtag) {
        gtag('config', gaId, {
          page_path: pathname,
        });
      }
    }

    // Vercel Analytics
    // Vercel Analytics automatically tracks page views when enabled in dashboard
  }, [pathname]);

  return null;
}
