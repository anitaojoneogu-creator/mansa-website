'use client';

import { useRef, useState } from 'react';
import { FILM } from '@/content/film';
import { Icon } from './ui';

/** Is someone saving data? */
export const saving = () => !!(navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
/** A phone needs only the lighter copy. The screen decides, not the window, so a short laptop window still gets the full film. */
const small = () => Math.min(screen.width, screen.height) < 600 || saving();

/**
 * A button that opens the whole film, with sound, in a window over the page. The captions are part of the picture.
 * Nothing downloads until it's pressed. `onOpen` hears true when the window opens and false when it closes.
 */
export function FilmButton({ onOpen }: { onOpen?: (open: boolean) => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
  const show = (next: boolean) => {
    const video = dialog.current!.querySelector('video');
    onOpen?.(next);
    if (next) {
      setOpen(true);
      dialog.current!.showModal();
      video?.play();
    } else { // the picture stays until the window has faded
      video?.pause();
      setTimeout(() => { if (!dialog.current?.open) setOpen(false); }, 300);
    }
  };

  return (
    <>
      <button type="button" className="film-button" onClick={() => show(true)}><Icon name="play" />Watch with sound <span aria-hidden="true">{FILM.time}</span><span className="sr-only">, {FILM.spoken}</span></button>
      {/* A press outside the picture closes it. Safari has no closedby yet, so the empty part of the window does the same. */}
      <dialog ref={dialog} className="film-window" aria-label={FILM.title} {...{ closedby: 'any' }} onClose={() => show(false)} onClick={(e) => { if (e.target === e.currentTarget) e.currentTarget.close(); }}>
        <button type="button" className="round" aria-label="Close the film" onClick={() => dialog.current!.close()}><Icon name="close" /></button>
        {open && <video src={small() ? FILM.light : FILM.full} poster={FILM.poster} width={1920} height={1080} controls autoPlay playsInline aria-label={`${FILM.title}. Film, with captions in the picture.`} onEnded={() => dialog.current!.close()} />}
      </dialog>
    </>
  );
}
