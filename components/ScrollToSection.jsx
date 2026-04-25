'use client';

import { useEffect } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';

export default function ScrollToSection() {
  const searchParams = useSearchParams();
  const router = useRouter();

  useEffect(() => {
    const target = searchParams.get('scrollTo');
    if (!target) return;

    // Remove the query param from the URL cleanly
    router.replace('/', { scroll: false });

    // Wait a tick for the page to finish mounting, then scroll
    const attempt = (retries = 10) => {
      const section = document.getElementById(target);
      if (section) {
        const offset = 80;
        const pos = section.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top: pos, behavior: 'smooth' });
      } else if (retries > 0) {
        setTimeout(() => attempt(retries - 1), 150);
      }
    };

    // Small initial delay so the DOM is fully ready
    setTimeout(() => attempt(), 300);
  }, [searchParams, router]);

  return null;
}
