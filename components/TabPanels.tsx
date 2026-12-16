'use client';

import { Children, type ReactNode, useState } from 'react';
import { panelProps, Tabs } from './Tabs';

type TabPanelsProps = { name: string; label: string; center?: boolean; items: { id: string; name: string }[]; children: ReactNode };

/** A row of tabs over one panel. Give it one child for each item, in the same order. */
export function TabPanels({ name, label, center, items, children }: TabPanelsProps) {
  const [value, setValue] = useState(items[0].id);
  const at = items.findIndex((i) => i.id === value);
  return (
    <div className="tab-panels" data-center={center}>
      <Tabs className="pill-tabs framed" label={label} name={name} items={items} value={value} onChange={setValue} render={(i) => i.name} />
      <div {...panelProps(name, value)} key={value} className="swap">{Children.toArray(children)[at]}</div>
    </div>
  );
}

type SideTabsProps = { name: string; label: string; items: { id: string; title: string; text: string }[]; children: ReactNode };

/** A picture with a list of titles beside it. Picking a title changes the picture. */
export function SideTabs({ name, label, items, children }: SideTabsProps) {
  const tabs = items.map((i, n) => ({ ...i, id: String(n) }));
  const [value, setValue] = useState('0');
  return (
    <div className="side-tabs">
      <div {...panelProps(name, value)} key={value} className="swap">{Children.toArray(children)[Number(value)]}</div>
      <Tabs className="side-list" vertical label={label} name={name} items={tabs} value={value} onChange={setValue}
        render={(i) => <><strong>{i.title}</strong><span>{i.text}</span></>} />
    </div>
  );
}
