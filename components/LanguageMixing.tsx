import { FIGURES } from '@/content/unverified';
import { LANGUAGE_COUNT } from '@/content/site';
import { Chip, Eyebrow, Go, Icon, Words } from './ui';

const LANGUAGES = ['Yoruba', 'Hausa', 'Igbo', 'Swahili', 'Twi', 'Zulu', 'Amharic', 'Pidgin'];
const SWITCH = [['Yoruba', 'Greeting'], ['English', 'Question'], ['Pidgin', 'Reply']];
const STREAM = [[300, 210], [250, 160], [280, 190], [220, 130]]; // line widths in the drawing, out of 340

// These light up word by word as they are scrolled into view.
const USUAL = 'People often mix languages in one breath: a Kano trader switches between Hausa and English, a Nairobi patient uses Swahili and English, a Lagos colleague blends Yoruba and Pidgin.';
const MANSA = 'Most AI treats this as an error. Mansa understands it, because the African Languages Lab built it for how the continent actually speaks.';

export function LanguageMixing() {
  return (
    <section className="section mixing" aria-labelledby="mixing-title">
      <div className="wrap">
        <div className="split-head">
          <div>
            <Eyebrow>Language mixing</Eyebrow>
            <h2 id="mixing-title" className="h2-lg">Language mixing across {LANGUAGE_COUNT} African languages and accents</h2>
          </div>
          <p className="lead strong">
            <Words>{USUAL}</Words>{' '}
            <span><Words from={USUAL.split(' ').length}>{MANSA}</Words></span>
          </p>
        </div>

        <div className="bento">
          <article className="card b-languages" data-play="">
            <Eyebrow>01 · Languages</Eyebrow>
            <h3>{LANGUAGE_COUNT} African languages and accents</h3>
            <p>Chat, translate and transcribe across the languages people use every day, with more added as the research grows.</p>
            <ul className="tags">{LANGUAGES.map((l, i) => <li key={l} className={i ? 'tag' : 'tag on'}>{l}</li>)}</ul>
            <p className="giant" aria-hidden="true">{LANGUAGE_COUNT}</p>
            <p className="label">Languages and accents today</p>
          </article>

          <article className="card b-switch" data-play="">
            <Eyebrow>02 · Language mixing</Eyebrow>
            <h3>Follows the switch</h3>
            <p>One conversation, many languages, no reset.</p>
            <ul className="rows">{SWITCH.map(([language, part]) => <li key={language}><strong>{language}</strong><span className="label warm">{part}</span></li>)}</ul>
          </article>

          <article className="card b-speech">
            <Eyebrow>03 · Speech</Eyebrow>
            <h3>Speaks back, out loud</h3>
            <p>Mansa TTS and Mansa Interpret reply in the listener’s own language.</p>
            <Go className="mini" href="/products/text-to-speech"><i className="disc"><Icon name="speaker" /></i><span><span className="label">Text to speech</span><strong>African voice generation</strong></span><Icon name="arrow" /></Go>
          </article>

          <article className="card b-quality" data-play="">
            <div>
              <Eyebrow>04 · Recognition quality</Eyebrow>
              <h3>Better speech recognition</h3>
              <p>Refined for real-world African speech, in busy markets, clinics and call centers.</p>
            </div>
            <div className="stream" aria-hidden="true">
              <p><span className="label">Speech recognition stream</span><Chip>Example</Chip></p>
              <ul>{STREAM.map(([a, b], i) => <li key={i}><i style={{ width: `${a / 3.4}%` }} /><i style={{ width: `${b / 3.4}%` }} /></li>)}</ul>
              <span className="label warm">Improved</span>
            </div>
          </article>

          <article className="b-research" data-play="">
            <div>
              <Eyebrow>05 · Research</Eyebrow>
              <h3>Trained for Africa</h3>
              <p>Built with billions of African language tokens collected through ethical, community-driven research.</p>
            </div>
            <dl>{FIGURES.map((f) => <div key={f.label}><dt>{f.label}</dt><dd>{f.value}</dd></div>)}</dl>
          </article>
        </div>
      </div>
    </section>
  );
}
