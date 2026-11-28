'use client';

import { useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollToPlugin } from 'gsap/ScrollToPlugin';

// Export helper for programmatic scroll
export function gsapScrollTo(target: string | number | HTMLElement, offsetY = 88, duration = 1.3) {
  if (typeof window === 'undefined') return;
  gsap.registerPlugin(ScrollToPlugin);

  if (target === '#home' || target === '#' || target === 0) {
    gsap.to(window, {
      duration,
      scrollTo: { y: 0, autoKill: true },
      ease: 'power2.inOut',
    });
    return;
  }

  const el = typeof target === 'string' ? document.getElementById(target.replace('#', '')) : target;
  if (el) {
    gsap.to(window, {
      duration,
      scrollTo: {
        y: el,
        offsetY,
        autoKill: true,
      },
      ease: 'power2.inOut',
    });
  }
}

export default function SmoothScroll() {
  useEffect(() => {
    // Register GSAP ScrollToPlugin
    gsap.registerPlugin(ScrollToPlugin);

    // Global listener for all hash links across the website
    const handleAnchorClick = (e: MouseEvent) => {
      const target = (e.target as HTMLElement).closest('a[href^="#"]');
      if (!target) return;

      const href = target.getAttribute('href');
      if (!href) return;

      const id = href.replace('#', '');
      if (id === 'home' || id === '') {
        e.preventDefault();
        gsap.to(window, {
          duration: 1.3,
          scrollTo: { y: 0, autoKill: true },
          ease: 'power2.inOut',
        });
        window.history.pushState(null, '', '#');
        return;
      }

      const el = document.getElementById(id);
      if (el) {
        e.preventDefault();
        gsap.to(window, {
          duration: 1.3,
          scrollTo: {
            y: el,
            offsetY: 88,
            autoKill: true,
          },
          ease: 'power2.inOut',
        });
        window.history.pushState(null, '', href);
      }
    };

    document.addEventListener('click', handleAnchorClick);
    return () => {
      document.removeEventListener('click', handleAnchorClick);
    };
  }, []);

  return null;
}
