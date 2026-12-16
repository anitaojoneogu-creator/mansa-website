'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import { file } from '@/content/site';
import { appTitle, FILMS } from '@/content/products';
import { usePlayer } from '@/hooks/usePlayer';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { Screen, secondsOf } from './Screen';
import { panelProps, Tabs } from './Tabs';
import { Eyebrow, Icon } from './ui';

/** Six scenes, one for each product. Each plays the app in use, then the next one starts, unless someone picked a scene. */
export function SeeItInAction() {
  const calm = useReducedMotion();
  const [id, setId] = useState('interpret');
  const [held, setHeld] = useState(false); // someone picked a scene, so stay on it
  const [turn, setTurn] = useState(0); // starts the screen again when the same scene repeats
  const box = useRef<HTMLDivElement>(null);
  const product = FILMS.find((p) => p.id === id)!;
  const { film } = product;
  const screen = { title: appTitle(product), badge: product.badge, live: product.live, blocks: product.screen };
  const length = Math.round(secondsOf(screen) + 2.5) * 1000; // time to read the answer
  const { elapsed, playing, running, setPlaying, seek, idle } = usePlayer(box, length, () => {
    setTurn((t) => t + 1);
    if (!held) setId(FILMS[(FILMS.indexOf(product) + 1) % FILMS.length].id);
  });
  useEffect(() => setPlaying(!calm), [calm, setPlaying]);

  return (
    <section className="section" id="see-it" aria-labelledby="see-title">
      <div className="wrap">
        <Eyebrow>See it in action</Eyebrow>
        <h2 id="see-title">See Mansa in the real world</h2>
        <Tabs label="Choose a scene" name="film" className="step-tabs" items={FILMS} value={id} onChange={(next) => { setHeld(true); setId(next); seek(0); setTurn((t) => t + 1); }}
          render={(p, i) => <><span className="num">0{i + 1}</span>{p.short}</>} />
        <div className="film" ref={box} {...panelProps('film', id)}>
          <Image key={film.image} src={file(film.image)} alt="" fill sizes="(max-width: 78rem) 100vw, 1200px" />
          <div className="film-left">
            <button type="button" className="round big" aria-label={playing ? 'Pause the scene' : 'Play the scene'} onClick={() => setPlaying(!playing)}><Icon name={playing ? 'pause' : 'play'} /></button>
            <div>
              <p className="label">0{FILMS.indexOf(product) + 1} / {product.name} · {film.place}</p>
              <h3>{film.title}</h3>
              <p>{film.text}</p>
            </div>
          </div>
          <div className="play" key={id + turn} data-run={idle ? undefined : 'run'} data-held={running ? undefined : ''}><Screen {...screen} /></div>
          <span className="track" aria-hidden="true"><i style={{ transform: `scaleX(${elapsed / length})` }} /></span>
        </div>
      </div>
    </section>
  );
}
