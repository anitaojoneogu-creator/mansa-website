'use client';

import { useState } from 'react';
import { Icon } from './ui';

/** Share buttons that use the address of the page you are on, whichever domain the site runs on. */
export function Share({ title }: { title: string }) {
  const [copied, setCopied] = useState(false);
  const open = (to: (url: string) => string) => () => window.open(to(encodeURIComponent(location.href)), '_blank', 'noopener');
  const copy = async () => {
    await navigator.clipboard.writeText(location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };
  return (
    <div className="share" role="group" aria-label="Share this post">
      <span>{copied ? 'Link copied' : 'Share this post'}</span>
      <button type="button" aria-label="Share on X" onClick={open((url) => `https://x.com/intent/post?text=${encodeURIComponent(title)}&url=${url}`)}><Icon name="x" /></button>
      <button type="button" aria-label="Share on LinkedIn" onClick={open((url) => `https://www.linkedin.com/sharing/share-offsite/?url=${url}`)}><b aria-hidden="true">in</b></button>
      <button type="button" aria-label="Copy link" onClick={copy}><Icon name={copied ? 'check' : 'link'} /></button>
      <span className="sr-only" role="status">{copied && 'Link copied'}</span>
    </div>
  );
}
