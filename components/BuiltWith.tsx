'use client';

import { useState } from 'react';
import { appTitle, PRODUCTS } from '@/content/products';
import { LANGUAGE_COUNT, LINKS } from '@/content/site';
import type { Photo } from '@/content/types';
import { Play } from './Play';
import { Picture, Screen, secondsOf } from './Screen';
import { panelProps, Tabs } from './Tabs';
import { ButtonLink, Eyebrow, Icon } from './ui';

/** The place each product is shown in. */
const PLACES: Record<string, Photo> = { ai: 'baobab', agent: 'lantern', interpret: 'market', translate: 'hills', transcribe: 'dusk', speech: 'evening', voice: 'orb' };

export function BuiltWith() {
  const [id, setId] = useState('ai');
  const product = PRODUCTS.find((p) => p.id === id)!;
  const screen = { title: appTitle(product), badge: product.badge, live: product.live, blocks: product.phone ?? product.screen };
  return (
    <section className="section" data-tone="dark" id="products" aria-labelledby="products-title">
      <div className="wrap">
        <div className="bar-head">
          <div><Eyebrow>Mansa products · African Languages Lab</Eyebrow><h2 id="products-title" className="h2-lg">Built with Mansa</h2></div>
          <p className="aside">One model family, seven ways to work across African languages.</p>
        </div>
        <div className="built">
          <Tabs label="Mansa products" name="built" className="icon-list" items={PRODUCTS} value={id} onChange={setId} vertical
            render={(p) => <><i className="icon-tile"><Icon name={p.icon} /></i><span><strong>{p.short}</strong><small>{p.line}</small></span></>} />
          <div className="stage" {...panelProps('built', id)}>
            <Picture key={id} name={`photo-${PLACES[id]}`} sizes="(max-width: 68rem) 100vw, 50rem" />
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
