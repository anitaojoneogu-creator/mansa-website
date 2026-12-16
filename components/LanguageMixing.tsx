import type { ReactNode } from 'react';
import type { Photo } from '@/content/types';
import { FIGURES } from '@/content/unverified';
import { LANGUAGE_COUNT } from '@/content/site';
import { Picture } from './Screen';
import { Chip, Eyebrow, Go, Icon, Words } from './ui';

const LANGUAGES = ['Yoruba', 'Hausa', 'Igbo', 'Swahili', 'Twi', 'Zulu', 'Amharic', 'Pidgin'];
const SWITCH = [['Yoruba', 'Greeting'], ['English', 'Question'], ['Pidgin', 'Reply']];
const STREAM = [[300, 210], [250, 160], [280, 190], [220, 130]]; // line widths in the drawing, out of 340

// These light up word by word as they are scrolled into view.
const USUAL = 'People often mix languages in one breath: a Kano trader switches between Hausa and English, a Nairobi patient uses Swahili and English, a Lagos colleague blends Yoruba and Pidgin.';
const MANSA = 'Most AI treats this as an error. Mansa understands it, because the African Languages Lab built it for how the continent actually speaks.';

/** One idea on a photo: something from the product above, the words below. */
function Tile({ name, photo, label, title, text, children }: { name: string; photo: Photo; label: string; title: string; text: string; children: ReactNode }) {
  return (
    <article className={`photo-tile ${name}`} data-play="">
      <Picture name={`photo-${photo}`} sizes="(max-width: 48rem) 100vw, 40rem" />
      <div className="tile-show">{children}</div>
      <div className="tile-words"><Eyebrow>{label}</Eyebrow><h3>{title}</h3><p>{text}</p></div>
    </article>
  );
}

export function LanguageMixing() {
  return (
    <section className="section" aria-labelledby="mixing-title">
      <div className="wrap">
        <div className="statement">
          <Eyebrow>Language mixing</Eyebrow>
          <h2 id="mixing-title" className="h2-lg">Language mixing across {LANGUAGE_COUNT} African languages and accents</h2>
          <p className="lead strong"><Words>{USUAL}</Words>{' '}<Words from={USUAL.split(' ').length}>{MANSA}</Words></p>
        </div>

        <div className="photo-tiles">
          <Tile name="b-languages" photo="hills" label="Languages" title={`${LANGUAGE_COUNT} African languages and accents`} text="Chat, translate and transcribe across the languages people use every day, with more added as the research grows.">
            <ul className="tags">{LANGUAGES.map((l, i) => <li key={l} className={i ? 'tag' : 'tag on'}>{l}</li>)}</ul>
          </Tile>
          <Tile name="b-switch" photo="market" label="Language mixing" title="Follows the switch" text="One conversation, many languages, no reset.">
            <ul className="rows float-panel">{SWITCH.map(([language, part]) => <li key={language}><strong>{language}</strong><span className="label warm">{part}</span></li>)}</ul>
          </Tile>
          <Tile name="b-speech" photo="baobab" label="Speech" title="Speaks back, out loud" text="Text to Speech and Interpret reply in the listener’s own language.">
            <Go className="mini float-panel" href="/products/text-to-speech"><i className="disc"><Icon name="speaker" /></i><span><span className="label">Text to speech</span><strong>African voice generation</strong></span><Icon name="arrow" /></Go>
          </Tile>
          <Tile name="b-quality" photo="orb" label="Recognition quality" title="Better speech recognition" text="Refined for real-world African speech, in busy markets, clinics and call centers.">
            <div className="stream float-panel" aria-hidden="true">
              <p><span className="label">Speech recognition stream</span><Chip>Example</Chip></p>
              <ul>{STREAM.map(([a, b], i) => <li key={i}><i style={{ width: `${a / 3.4}%` }} /><i style={{ width: `${b / 3.4}%` }} /></li>)}</ul>
              <span className="label warm">Improved</span>
            </div>
          </Tile>
        </div>

        <div className="b-research" data-play="">
          <div>
            <Eyebrow>Research</Eyebrow>
            <h3>Trained for Africa</h3>
            <p>Built with billions of African language tokens collected through ethical, community-driven research.</p>
          </div>
          <dl>{FIGURES.map((f) => <div key={f.label}><dt>{f.label}</dt><dd>{f.value}</dd></div>)}</dl>
        </div>
      </div>
    </section>
  );
}
