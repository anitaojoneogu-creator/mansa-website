import type { CSSProperties } from 'react';
import { AGENT } from '@/content/pages/products';
import { SCREENS } from '@/content/screens';
import { LINKS } from '@/content/site';
import { AgentStage } from './AgentStage';
import { PlayWindow } from './AppWindow';
import { Play } from './Play';
import { Picture, Scene, Screen, secondsOf } from './Screen';
import { Actions, ItemBody } from './Sections';
import { TabPanels } from './TabPanels';
import { ButtonLink, Icon, Mark, TextLink } from './ui';

// The Mansa Agent page. The words are in content/pages/products.ts, the styles and scrolling in styles/agent.css.

const place = (i: number) => ({ '--i': i }) as CSSProperties;

/** The app rises out of the landscape, doing three kinds of work. */
export function AgentHero() {
  return (
    <section className="agent-hero" data-tone="dark">
      <Picture name="photo-savanna" sizes="100vw" first />
      <div className="wrap head" data-center="true">
        <h1>Mansa Agent <span>{AGENT.line}</span></h1>
        <p className="lead">{AGENT.about[0]}</p>
        <ButtonLink href={LINKS.app} variant="light" size="lg">Try Mansa Agent</ButtonLink>
      </div>
      <div className="wrap agent-window">
        <TabPanels name="agent" label="Choose an example" center items={AGENT.demos.map(({ screen, name }) => ({ id: screen, name }))}>
          {AGENT.demos.map(({ screen }, i) => <PlayWindow key={screen} data={SCREENS[screen]} at={1} recents={AGENT.tasks} first={!i} />)}
        </TabPanels>
      </div>
    </section>
  );
}

const ROW = [0, 1, 2, 3, 4].map((i) => 40 + i * 110); // where each tile's line starts

/** What the agent can do circles the headline. Then the tools line up and connect to it. */
export function AgentOrbit() {
  return (
    <section className="orbit">
      <div className="orbit-pin wrap">
        <i className="orbit-ring" /><i className="orbit-ring" />
        <div className="orbit-head"><h2>Mansa Agent unifies</h2><p className="lead">{AGENT.about[1]}</p></div>
        <ul className="orbit-words">{AGENT.unifies.map((word, i) => <li key={word} style={place(i)}>{word}</li>)}</ul>
        <div className="orbit-join">
          <ul className="orbit-tools" aria-label="Tools it connects to">{AGENT.tools.map((t, i) => <li key={t.name} data-tint={t.tint} style={place(i)}><i><Icon name={t.icon} /></i><span>{t.name}</span></li>)}</ul>
          <svg viewBox="0 0 520 120" aria-hidden="true">{ROW.map((x) => <path key={x} pathLength={1} d={`M${x} 0C${x} 64 260 40 260 120`} />)}</svg>
          <i className="agent-mark"><Mark /></i>
        </div>
        <div className="orbit-end"><h3>{AGENT.connect.title}</h3><p>{AGENT.connect.text}</p><TextLink href={AGENT.connect.action.href}>{AGENT.connect.action.label}</TextLink></div>
      </div>
    </section>
  );
}

/** Three things it does, either side of a line that fills in as you read down. */
export function AgentRail() {
  return (
    <section className="section rail">
      <div className="wrap">
        <div className="head" data-center="true"><p className="mono">Features</p><h2>What Mansa Agent does for you</h2></div>
        <ol>{AGENT.does.map((item) => <li key={item.title}><div className="rail-text"><ItemBody item={item} /></div><i className="rail-dot" /><Scene {...item.media!} /></li>)}</ol>
      </div>
    </section>
  );
}

export function AgentSteps() {
  return (
    <AgentStage steps={AGENT.steps.map(({ title, text }) => ({ title, text }))}>
      {AGENT.steps.map((s) => <PlayWindow key={s.screen} data={SCREENS[s.screen]} at={1} />)}
    </AgentStage>
  );
}

/** Finished work in three columns that move at different speeds. */
export function AgentWall() {
  const columns = [0, 1, 2].map((c) => AGENT.made.filter((_, i) => i % 3 === c));
  return (
    <section className="section agent-wall" data-tone="dark">
      <div className="wrap head"><h2>Made with Mansa Agent</h2><p className="lead">Examples of finished work. Each one starts with a single message.</p></div>
      <div className="wall-columns">
        {columns.map((cards, c) => (
          <ul key={c}>
            {cards.map(({ screen, title, team }) => (
              <li key={screen} data-made="">
                <div inert><Play seconds={secondsOf(SCREENS[screen], true)}><Screen {...SCREENS[screen]} quick /></Play></div>
                <h3>{title}</h3><p>{team}</p>
              </li>
            ))}
          </ul>
        ))}
      </div>
    </section>
  );
}

export function AgentEnd() {
  return (
    <section className="agent-end" data-tone="dark">
      <Picture name="photo-meadow" sizes="100vw" />
      <div className="wrap head" data-center="true">
        <i className="agent-orb" aria-hidden="true"><Mark /></i>
        <h2>{AGENT.about[2]}</h2>
        <p className="lead">{AGENT.end.text}</p>
        <Actions items={AGENT.end.actions} on="dark" />
      </div>
    </section>
  );
}
