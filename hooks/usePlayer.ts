import { type RefObject, useEffect, useRef, useState } from 'react';

const STEP = 100;

/** A clock for the demos. It only runs while `box` is on screen, and stops (or calls `onEnd`) at `length`. */
export function usePlayer(box: RefObject<HTMLElement | null>, length: number, onEnd?: () => void) {
  const [elapsed, setElapsed] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [visible, setVisible] = useState(false);
  const time = useRef(0);
  const ended = useRef(onEnd);
  useEffect(() => { ended.current = onEnd; });

  const seek = (ms: number) => { time.current = ms; setElapsed(ms); };

  useEffect(() => {
    const watcher = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0.15 });
    watcher.observe(box.current!);
    return () => watcher.disconnect();
  }, [box]);

  useEffect(() => {
    if (!playing || !visible) return;
    const timer = setInterval(() => {
      if (document.hidden) return;
      if (time.current < length) return seek(time.current + STEP);
      seek(0);
      if (ended.current) ended.current();
      else setPlaying(false);
    }, STEP);
    return () => clearInterval(timer);
  }, [playing, visible, length]);

  // `running`: the clock is moving right now.
  // `idle`: not started, or finished. Show the demo complete.
  return { elapsed, playing, running: playing && visible, setPlaying, seek, idle: !playing && elapsed === 0 };
}
