'use client';

import { useState } from 'react';
import { type Benchmark, BENCHMARKS, MODELS } from '@/content/unverified';
import { panelProps, Tabs } from './Tabs';
import { ButtonLink, Eyebrow } from './ui';

const TOP = 50; // top of the axis, percent
const TICKS = [50, 40, 30, 20, 10, 0];

function Chart({ rows, title, brief }: { rows: NonNullable<Benchmark['rows']>; title: string; brief?: boolean }) {
  const average = rows.reduce((sum, r) => sum + r.scores[0], 0) / rows.length;
  const best = rows.reduce((a, b) => (b.scores[0] < a.scores[0] ? b : a));
  return (
    <>
      <ul className="legend">{MODELS.map((m, i) => <li key={m} data-model={i}>{m}</li>)}</ul>
      {/* The table below carries the same numbers for screen readers. */}
      <div className="chart" aria-hidden="true">
        <div className="axis">{TICKS.map((t) => <span key={t} style={{ bottom: `${(t / TOP) * 100}%` }}>{t}%</span>)}</div>
        {rows.map((row, n) => (
          <div className="group" key={row.language} style={{ '--n': n } as React.CSSProperties}>
            <div className="bars">{row.scores.map((score, i) => <i key={i} data-model={i} style={{ height: `${(score / TOP) * 100}%` }}>{i === 0 && <b>{score}</b>}</i>)}</div>
            <span>{row.language}</span>
            <div className="tip"><strong>{row.language}</strong>{MODELS.map((m, i) => <p key={m} data-model={i}>{m}<b>{row.scores[i].toFixed(1)}%</b></p>)}</div>
          </div>
        ))}
      </div>
      {!brief && <>
      <dl className="summary">
        <div><dt className="label">Average</dt><dd>{average.toFixed(1)}% WER</dd></div>
        <div><dt className="label">Best language</dt><dd>{best.language}</dd></div>
        <div><dt className="label">Languages tested</dt><dd>{rows.length}</dd></div>
      </dl>
      <details className="numbers">
        <summary>Show every number</summary>
        <div className="scroll" tabIndex={0} role="region" aria-label="Results table">
          <table>
            <caption>{title}: word error rate in percent, lower is better</caption>
            <thead><tr><th scope="col">Language</th>{MODELS.map((m) => <th scope="col" key={m}>{m}</th>)}</tr></thead>
            <tbody>{rows.map((r) => <tr key={r.language}><th scope="row">{r.language}</th>{r.scores.map((s, i) => <td key={i}>{s.toFixed(1)}</td>)}</tr>)}</tbody>
          </table>
        </div>
      </details>
      </>}
    </>
  );
}

/** On the homepage: one chart and a way to the leaderboard, which has every number in a table. The chart is hidden from screen readers, so a sentence says what it shows. */
function Brief() {
  const test = BENCHMARKS.find((b) => b.rows)!;
  const rows = test.rows!;
  const wins = rows.filter((r) => r.scores[0] === Math.min(...r.scores)).length;
  return (
    <section className="section alt" aria-labelledby="bench-title">
      <div className="wrap">
        <div className="bar-head">
          <div><Eyebrow>Benchmarks</Eyebrow><h2 id="bench-title" className="h2-sm">Tested against the realities of African speech.</h2></div>
          <ButtonLink href="/resources/leaderboard" variant="outline" arrow>See more</ButtonLink>
        </div>
        <div className="card panel brief" data-play="">
          <h3>{test.title}</h3>
          <p className="sr-only">{MODELS[0]} has the lowest word error rate in {wins} of the {rows.length} languages tested: {rows.map((r) => r.language).join(', ')}.</p>
          <Chart rows={rows} title={test.title} brief />
          <p className="metric">{test.metric}</p>
        </div>
      </div>
    </section>
  );
}

/** `here` is for the Leaderboard page, which shows every test. The homepage shows a brief version. */
export function Benchmarks({ here }: { here?: boolean }) {
  const [id, setId] = useState('mixing');
  if (!here) return <Brief />;
  const test = BENCHMARKS.find((b) => b.id === id)!;
  return (
    <section className="section alt" aria-labelledby="bench-title">
      <div className="wrap">
        <Eyebrow>Benchmarks</Eyebrow>
        <h2 id="bench-title" className="h2-sm">Tested against the realities of African speech.</h2>
        <div className="bench">
          <div>
            <Tabs label="Benchmarks" name="bench" className="number-list" items={BENCHMARKS} value={id} onChange={setId} vertical
              render={(b) => <><strong>{b.name}</strong><small>{b.about}</small></>} />
            <p className="metric">{test.metric}</p>
          </div>
          <div className="card panel" data-play="" {...panelProps('bench', id)}>
            <h3>{test.title}</h3>
            {test.rows ? <Chart key={id} rows={test.rows} title={test.title} /> : (
              <div className="empty"><p>Results for this test aren’t published yet.</p>{!here && <ButtonLink href="/resources/leaderboard" variant="outline">See the leaderboard</ButtonLink>}</div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
