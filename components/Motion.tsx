'use client';

import { type ReactNode, useEffect, ViewTransition } from 'react';
import { usePath } from '@/hooks/usePath';

/**
 * Holds the page. It fades one page into the next, and plays each `data-play` part once, when it's first seen.
 * Parts already on screen are left alone, so nothing that was visible disappears. Styles: styles/motion.css.
 */
export function PageMotion({ children }: { children: ReactNode }) {
  const path = usePath();

  useEffect(() => {
    const watcher = new IntersectionObserver((entries) => {
      for (const { isIntersecting, target } of entries) {
        if (!isIntersecting) continue;
        (target as HTMLElement).dataset.play = 'go';
        watcher.unobserve(target);
      }
    }, { rootMargin: '0px 0px -20%' });
    for (const part of document.querySelectorAll<HTMLElement>('[data-play=""], [data-play="wait"]')) {
      if (part.getBoundingClientRect().top < innerHeight) continue;
      part.dataset.play = 'wait';
      watcher.observe(part);
    }
    return () => watcher.disconnect();
  }, [path]);

  return <ViewTransition key={path} exit="page" default="none"><main id="main">{children}</main></ViewTransition>;
}
