'use client';

import { type ReactNode, useEffect, useRef, useState } from 'react';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { Icon } from './ui';

const HOLD = 3; // seconds the finished screen stays before it starts again

/**
 * Plays a product screen when it comes into view. The moves themselves are CSS (styles/screens.css), timed by components/Screen.tsx.
 * With `loop` it starts over, stops while off screen, and has a pause button. Without it, it plays once, and again when its card is hovered.
 * `first` is for screens visible when the page opens. Without JavaScript, or with reduced motion, the finished screen shows.
 *
 * `data-run` on the wrapper: "wait" (empty), "run", "out" (clearing before it starts again). `data-held` means paused.
 */
export function Play({ seconds, loop, first, children }: { seconds: number; loop?: boolean; first?: boolean; children: ReactNode }) {
  const calm = useReducedMotion();
  const box = useRef<HTMLDivElement>(null);
  const [held, setHeld] = useState(false);
  const stopped = useRef(false); // someone pressed pause
  const pace = useRef<() => void>(undefined); // applies "paused" and "off screen"

  useEffect(() => {
    const el = box.current!;
    const area = el.parentElement!;
    if (calm) { delete el.dataset.run; return; }
    let seen = !!first, visible = false, done = false;
    let next: ReturnType<typeof setTimeout>;
    const clock = new Animation(new KeyframeEffect(null, null, { duration: (seconds + (loop ? HOLD : 0)) * 1000 }));
    const start = () => { done = false; el.dataset.run = 'run'; clock.currentTime = 0; clock.play(); pace.current!(); };
    pace.current = () => {
      const hold = !visible || stopped.current;
      el.toggleAttribute('data-held', hold);
      if (hold) clock.pause(); else if (!done && clock.playState === 'paused') clock.play();
    };
    clock.onfinish = () => {
      done = true;
      if (!loop) return;
      el.dataset.run = 'out';
      next = setTimeout(start, 240);
    };
    const watcher = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible && !seen) { seen = true; start(); } else if (seen) pace.current!();
    }, { rootMargin: '-12% 0px' });
    if (first) { visible = true; clock.play(); } else if (area.getBoundingClientRect().top > innerHeight) el.dataset.run = 'wait';
    watcher.observe(area);

    const card = loop ? null : area.closest('li, article, a');
    const again = () => { if (done) start(); };
    const hover = matchMedia('(hover: hover) and (pointer: fine)').matches;
    if (hover) card?.addEventListener('pointerenter', again);
    return () => { watcher.disconnect(); clearTimeout(next); clock.cancel(); card?.removeEventListener('pointerenter', again); };
  }, [calm, seconds, loop, first]);

  const toggle = () => { stopped.current = !held; setHeld(!held); pace.current!(); };
  return (
    <div className="play" ref={box} data-run={first ? 'run' : undefined}>
      {children}
      {loop && !calm && <button type="button" className="round play-toggle" aria-label={held ? 'Play the example' : 'Pause the example'} onClick={toggle}><Icon name={held ? 'play' : 'pause'} /></button>}
    </div>
  );
}
