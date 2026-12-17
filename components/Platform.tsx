import { DEMOS } from '@/content/products';
import { LINKS } from '@/content/site';
import { Picture } from './Screen';
import { ButtonLink, Chip, Eyebrow, Go, Icon, Wave } from './ui';

export function ApiSection() {
  const highlights = [...DEMOS.map((p) => ({ name: p.name, text: p.api, icon: p.icon })), { name: 'One simple API', text: 'One integration for every language and voice.', icon: 'code' as const }];
  return (
    <section className="section" id="api" aria-labelledby="api-title">
      <div className="wrap api">
        <div>
          <Eyebrow>Mansa API</Eyebrow>
          <h2 id="api-title" className="h2-sm">Built for conversations happening now.</h2>
          <p className="under">Bring chat, translation, transcription and speech into your product, so you can build voice agents, live captions and real-time customer experiences.</p>
          <div className="build">
            <h3>Start building</h3>
            <div className="cta-row"><ButtonLink href={LINKS.docs} arrow>Read the API docs</ButtonLink><ButtonLink href={`${LINKS.docs}/quickstart`} variant="outline">View sample apps</ButtonLink></div>
          </div>
          <div className="card partner">
            <div><h3>For enterprise partnerships</h3><p>Mansa for your organization, in your customers’ languages.</p></div>
            <ButtonLink href={LINKS.sales} variant="ghost">Talk to our team</ButtonLink>
          </div>
        </div>
        <div className="card highlights">
          <p className="label">Platform highlights</p>
          <ul>{highlights.map((h) => <li key={h.name}><i className="icon-tile"><Icon name={h.icon} /></i><div><h3>{h.name}</h3><p>{h.text}</p></div></li>)}</ul>
        </div>
      </div>
    </section>
  );
}

export function EveryWay() {
  return (
    <section className="section alt" aria-labelledby="ways-title">
      <div className="wrap">
        <div className="center-head">
          <h2 id="ways-title" className="h2-sm">Every way to work in African languages</h2>
          <p className="under">Mansa Chat, Mansa Interpret, Mansa Translate, Mansa Transcribe, Mansa TTS and Mansa Voice Agents, on one platform.</p>
        </div>
        <ul className="ways" data-play="">
          {DEMOS.map((p) => <li key={p.id}><Go href={p.href}><i><Icon name={p.icon} /></i><h3>{p.name}</h3><p>{p.step}</p></Go></li>)}
        </ul>
      </div>
    </section>
  );
}

export function FinalCta() {
  return (
    <section className="photo-cta final" aria-labelledby="final-title" data-play="">
      <Picture name="photo-meadow" sizes="100vw" />
      <div className="wrap"><div className="head" data-center="true">
        <Chip>Mansa</Chip>
        <h2 id="final-title" className="h2-lg">Start building for Africa’s languages</h2>
        <p className="lead">Bring AI to your organization in the languages your customers actually speak.</p>
        <div className="cta-row"><ButtonLink href={LINKS.docs} variant="light" size="lg" arrow>Build with Mansa</ButtonLink><ButtonLink href="#contact" variant="quiet" size="lg">Talk to our team</ButtonLink></div>
        <p className="sign"><Wave bars={14} live />Built for how Africa speaks</p>
      </div></div>
    </section>
  );
}
