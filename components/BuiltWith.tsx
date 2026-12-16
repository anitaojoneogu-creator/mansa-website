'use client';

import { useState } from 'react';
import { appTitle, PRODUCTS } from '@/content/products';
import { LANGUAGE_COUNT, LINKS } from '@/content/site';
import { Play } from './Play';
import { Screen, secondsOf } from './Screen';
import { panelProps, Tabs } from './Tabs';
import { ButtonLink, Eyebrow, Icon } from './ui';

export function Hills() {
  return (
    <svg className="hills" viewBox="0 0 780 608" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      <circle className="sun" cx="620" cy="120" r="60" />
      <ellipse className="near" cx="190" cy="760" rx="500" ry="350" />
      <ellipse className="far" cx="650" cy="740" rx="350" ry="300" />
    </svg>
  );
}

export function BuiltWith() {
  const [id, setId] = useState('ai');
  const product = PRODUCTS.find((p) => p.id === id)!;
  const screen = { title: appTitle(product), badge: product.badge, live: product.live, blocks: product.phone ?? product.screen };
  return (
    <section className="section" id="products" aria-labelledby="products-title">
      <div className="wrap">
        <div className="bar-head">
          <div><Eyebrow>Mansa products · African Languages Lab</Eyebrow><h2 id="products-title" className="h2-lg">Built with Mansa</h2></div>
          <p className="aside">One model family, seven ways to work across African languages.</p>
        </div>
        <div className="built">
          <Tabs label="Mansa products" name="built" className="icon-list" items={PRODUCTS} value={id} onChange={setId} vertical
            render={(p) => <><i className="icon-tile"><Icon name={p.icon} /></i><span><strong>{p.short}</strong><small>{p.line}</small></span></>} />
          <div className="stage" {...panelProps('built', id)}>
            <Hills />
            <p className="stat"><b>{LANGUAGE_COUNT}</b>African languages and accents</p>
            <div className="phone">
              <Play key={id} seconds={secondsOf(screen)} loop><Screen {...screen} /></Play>
            </div>
            <div className="stage-cta"><ButtonLink href={LINKS.app}>{product.cta}</ButtonLink><ButtonLink href={product.href} variant="light">Learn more</ButtonLink></div>
          </div>
        </div>
        <div className="api-bar"><p><span className="label">Start building</span>Build for how Africa actually speaks.</p><ButtonLink href="/enterprise/api">Explore the API</ButtonLink></div>
      </div>
    </section>
  );
}
