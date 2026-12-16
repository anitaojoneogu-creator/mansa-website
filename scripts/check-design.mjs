// Checks the DESIGN.md rules that can be found by matching code.
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';

const files = ['app', 'components', 'content', 'styles'].flatMap((dir) =>
  readdirSync(dir, { recursive: true }).map((f) => join(dir, f)).filter((f) => /\.(css|tsx?)$/.test(f)));
const problems = [];

for (const file of files) {
  const css = file.endsWith('.css');
  const media = []; // open @media blocks, with the depth they opened at
  let depth = 0, comment = false;
  readFileSync(file, 'utf8').split('\n').forEach((raw, i) => {
    let line = raw;
    if (comment) { if (!line.includes('*/')) return; line = line.slice(line.indexOf('*/') + 2); comment = false; }
    line = line.replace(/\/\*.*?\*\//g, '');
    if (line.includes('/*')) { line = line.slice(0, line.indexOf('/*')); comment = true; }
    const flag = (why) => problems.push(`${file}:${i + 1}  ${why}`);

    if (!file.endsWith('tokens.css') && !/themeColor/.test(line) && /#([0-9a-f]{3,4}|[0-9a-f]{6}|[0-9a-f]{8})\b/i.test(line)) flag('raw hex colour: use a token');
    if (/\d\+ African/.test(line)) flag('typed language count: use LANGUAGE_COUNT from content/site.ts');
    if (!css) return;
    if (/transition(-property)?:\s*all\b/.test(line)) flag('transition: all: name the properties');
    if (/\bease-in\b(?!-)/.test(line)) flag('ease-in: use var(--ease-out)');
    if (/scale\(0\)/.test(line)) flag('scale(0): start from .95 with opacity 0');
    if (/font-size:\s*[\d.]+px/.test(line)) flag('font size in px: use rem');
    if (line.includes('@media')) media.push({ depth, hover: /hover:\s*hover/.test(line) });
    if (line.includes(':hover') && !media.some((m) => m.hover)) flag(':hover outside @media (hover: hover)');
    for (const c of line) {
      if (c === '{') depth++;
      if (c === '}') { depth--; if (media.length && media.at(-1).depth === depth) media.pop(); }
    }
  });
}

if (problems.length) { console.error(problems.join('\n')); process.exit(1); }
console.log(`Design check passed (${files.length} files).`);
