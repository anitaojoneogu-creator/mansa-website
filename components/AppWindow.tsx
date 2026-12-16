import type { ReactNode } from 'react';
import { PRODUCTS } from '@/content/products';
import type { ScreenData } from '@/content/types';
import { Play } from './Play';
import { Blocks, secondsOf } from './Screen';
import { Icon, type IconName, Mark } from './ui';

export const PRODUCT_MENU = PRODUCTS.map((p): [IconName, string] => [p.icon, p.short]);

type WindowProps = { name?: string; menu?: [icon: IconName, label: string][]; at?: number; title: string; badge?: string; recents?: string[]; children: ReactNode };

/** The Mansa app on a computer: the same screens, with the side menu open. A picture: nothing in it can be pressed. */
export function AppWindow({ name = 'mansa', menu = PRODUCT_MENU, at = 0, title, badge, recents, children }: WindowProps) {
  return (
    <div className="app-window">
      <div className="app-side">
        <b><i><Mark /></i>{name}</b>
        {menu.map(([icon, label], i) => <span key={label} data-on={i === at || undefined}><Icon name={icon} />{label}</span>)}
        {recents && <><small>Recents</small>{recents.map((r) => <span key={r}>{r}</span>)}</>}
      </div>
      <div className="app-main">
        <div className="app-top"><i className="app-round"><Icon name="menu" /></i><strong>{title}</strong>{badge ? <span className="badge">{badge}</span> : <i className="app-round"><Icon name="pen" /></i>}</div>
        {children}
      </div>
    </div>
  );
}

/** The same window, with one of the product screens playing in it. */
export function PlayWindow({ data, first, ...rest }: Omit<WindowProps, 'children' | 'title'> & { data: ScreenData; first?: boolean }) {
  return <Play seconds={secondsOf(data)} loop first={first}><AppWindow title={data.title} {...rest}><Blocks title={data.title} blocks={data.blocks} /></AppWindow></Play>;
}
