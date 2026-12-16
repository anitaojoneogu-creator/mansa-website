'use client';

import { useState } from 'react';
import { Icon } from './ui';

/** Copies `text`. With `icon`, only the icon shows and the label is for screen readers. */
export function CopyButton({ text, label, icon }: { text: string; label: string; icon?: boolean }) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    await navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };
  return (
    <button type="button" className={icon ? 'copy-icon' : 'btn btn-ghost btn-sm'} aria-label={icon ? label : undefined} onClick={copy}>
      {icon ? <Icon name={copied ? 'check' : 'copy'} /> : copied ? 'Copied' : label}
      <span className="sr-only" role="status">{copied && icon && 'Copied'}</span>
    </button>
  );
}
