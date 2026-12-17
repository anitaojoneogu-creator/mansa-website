'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import { CONVERSATIONS, FILM } from '@/content/film';
import { DEMOS } from '@/content/products';
import { LANGUAGE_COUNT, LINKS } from '@/content/site';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { FilmButton, saving } from './Film';
import { Picture } from './Screen';
import { panelProps, Tabs } from './Tabs';
import { ButtonLink, Chip, Icon, Phrase, Wave, Words } from './ui';

const FACTS = ['Language signal', 'Speech event', 'Model behavior', 'Next action'];
/** A second of the full film, counted from FILM.start with the skipped part left out, which is how the conversations are timed. */
const LENGTH = FILM.end - FILM.start - (FILM.skip[1] - FILM.skip[0]);
const cutTime = (t: number) => Math.max(0, t - FILM.start - (t >= FILM.skip[1] ? FILM.skip[1] - FILM.skip[0] : 0));

/** The film plays on the left. Under "Mansa Interpret", the right side follows it: who speaks, what they said and what Mansa answers. */
export function Hero() {
  const calm = useReducedMotion();
  const film = useRef<HTMLVideoElement>(null);
  const [id, setId] = useState('interpret');
  const [time, setTime] = useState<number>(); // seconds into the film. Empty until it has played: then the first conversation shows complete
  const [wanted, setWanted] = useState<boolean>(); // what someone chose with the pause button
  const [watching, setWatching] = useState(false); // the whole film is open
  const [running, setRunning] = useState(false);
  const playing = wanted ?? !calm;

  // Keep the film inside the conversations: start at FILM.start, jump the skipped part, and go round again at FILM.end.
  useEffect(() => {
    const video = film.current!;
    const [gapFrom, gapTo] = FILM.skip;
    let frame = 0;
    const keep = () => {
      const t = video.currentTime;
      if (t < FILM.start - 0.25 || t >= FILM.end) video.currentTime = FILM.start;
      else if (t >= gapFrom && t < gapTo) video.currentTime = gapTo;
      if (!('requestVideoFrameCallback' in video)) return;
      if (frame) video.cancelVideoFrameCallback(frame); // one watcher, even if the film loads twice
      frame = video.requestVideoFrameCallback(keep);
    };
    const fallback = () => { if (!('requestVideoFrameCallback' in video)) keep(); }; // older browsers check four times a second
    video.addEventListener('loadedmetadata', keep);
    video.addEventListener('timeupdate', fallback);
    return () => { video.removeEventListener('loadedmetadata', keep); video.removeEventListener('timeupdate', fallback); if (frame) video.cancelVideoFrameCallback(frame); };
  }, []);

  useEffect(() => {
    const video = film.current!;
    if (wanted === undefined && saving()) return setWanted(false);
    if (!playing || watching) return;
    const watcher = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) video.play().catch(() => setWanted(false)); // the browser may refuse; the still stays
      else video.pause();
    }, { threshold: 0.15 });
    watcher.observe(video);
    return () => { watcher.disconnect(); video.pause(); };
  }, [playing, watching, wanted]);

  const now = time ?? Infinity;
  const talk = time === undefined ? CONVERSATIONS[0] : CONVERSATIONS.filter((c) => time >= c.from).at(-1)!;
  const { name, demo } = DEMOS.find((p) => p.id === id)!;
  const live = id === 'interpret';
  const at = live ? talk.from : 0; // a new conversation starts its lines afresh
  const { status, signal, facts, rows } = live
    ? { status: now < talk.reply ? `Listening to ${talk.languages[0]}` : `Speaking ${talk.languages[1]}`, signal: talk.languages, facts: talk.facts, rows: [...talk.said.map((line, i) => ({ ...line, from: talk.from + 0.6 + i * 1.5 })), { ...talk.heard, from: talk.reply + 0.4 }] }
    : { ...demo!, rows: demo!.rows.map((line) => ({ ...line, from: 0 })) };
  const label = playing ? 'Pause' : 'Play';
  const toggle = () => {
    setWanted(!playing);
    if (!playing) film.current!.parentElement!.scrollIntoView({ block: 'nearest' }); // on a phone the button is below the film
  };

  return (
    <section className="hero" data-running={running} aria-labelledby="hero-title">
      <div className="hero-back"><Picture name="photo-dusk" sizes="100vw" first /></div>
      <div className="wrap hero-copy">
        <Chip>Mansa speaks African</Chip>
        <h1 id="hero-title"><Words>The AI built for Africa.</Words></h1>
        <p className="lead">Mansa understands conversations the way people really talk: across {LANGUAGE_COUNT} African languages and accents, and the language mixing that happens in every sentence.</p>
        <div className="cta-row">
          <ButtonLink href={LINKS.app} variant="light" size="lg" arrow>Try Mansa</ButtonLink>
          <ButtonLink href="#products" size="lg" variant="quiet">See it in action</ButtonLink>
        </div>
        <div className="signal">
          <Wave bars={44} live={running} />
          <p><span className="label">Current signal</span><span className="pair" key={signal.join()}><span className="tag">{signal[0]}</span><Icon name="swap" /><span className="tag on">{signal[1]}</span></span></p>
          <Wave bars={44} live={running} />
        </div>
      </div>

      <div className="wrap">
        <div className="demo">
          <div className="demo-top">
            <div className="demo-name"><i className="dot" /><p><strong>{name}</strong><span>{status}</span></p></div>
            <Tabs label="Choose a product" name="demo" className="pill-tabs" items={DEMOS} value={id} onChange={setId} render={(p) => p.short} />
            <span className="live"><Chip>Example</Chip></span>
          </div>
          <div className="demo-body">
            <div className="photo">
              <Image src={FILM.still} alt="" fill sizes="(max-width: 68rem) 100vw, 620px" quality={90} preload />
              <video ref={film} width={1920} height={1080} muted playsInline preload="none" tabIndex={-1} aria-hidden="true" data-on={time !== undefined || undefined}
                onPlaying={() => setRunning(true)} onPause={() => setRunning(false)} onTimeUpdate={(e) => setTime(cutTime(e.currentTarget.currentTime))}>
                {FILM.cut.map((source) => <source key={source.src} {...source} />)}
              </video>
              <FilmButton onOpen={setWatching} />
              <div className="photo-foot">
                <p className="note"><span className="label">{talk.languages.join(' to ')}</span><strong>{talk.people}</strong></p>
                <button type="button" className="round" aria-label={`${label} the film`} onClick={toggle}><Icon name={playing ? 'pause' : 'play'} /></button>
              </div>
            </div>
            <div className="readout" {...panelProps('demo', id)}>
              <dl className="facts">
                {FACTS.map((fact, i) => <div key={fact}><dt className="label">{fact}</dt><dd>{facts[i]}</dd></div>)}
              </dl>
              <div className="cell wave-cell"><Wave bars={68} progress={time === undefined ? 0.4 : time / LENGTH} live={running} /></div>
              <div className="cell transcript">
                <p className="transcript-top"><span className="label">Transcript</span><span className="label warm">Detected</span></p>
                <ul>
                  {rows.map((row, i) => <li key={id + at + i} data-off={row.from > now || undefined}><span className="label">{row.who}</span><span><Phrase lang={row.lang}>{row.text}</Phrase></span></li>)}
                </ul>
              </div>
              <div className="cta-row">
                <button type="button" className="btn btn-primary btn-md" onClick={toggle}>{label} demo</button>
                <ButtonLink href={LINKS.app} variant="outline">Talk to Mansa</ButtonLink>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
