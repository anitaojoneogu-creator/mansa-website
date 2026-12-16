import { usePathname } from 'next/navigation';

/** The address of the page, without a slash at the end. GitHub Pages adds one. */
export const usePath = () => usePathname().replace(/(.)\/$/, '$1');
