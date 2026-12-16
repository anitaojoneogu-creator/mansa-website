'use client';

import { useState } from 'react';
import { RANKED_ON, RANKINGS } from '@/content/unverified';
import { panelProps, Tabs } from './Tabs';

/** The overall ranking on the Leaderboard. Tests without published numbers say so. */
export function Ranking() {
  const [id, setId] = useState(RANKINGS[0].id);
  const test = RANKINGS.find((r) => r.id === id)!;
  const top = Math.max(...(test.rows ?? []).map((r) => r.score));
  return (
    <section className="section sec" data-tone="paper" id="results">
      <div className="wrap">
        <h2 className="ranking-title">Overall ranking</h2>
        <div className="ranking-bar">
          <Tabs label="Test" name="ranking" className="pill-tabs framed" items={RANKINGS} value={id} onChange={setId} render={(r) => r.name} />
          <p>{test.metric}</p>
        </div>
        <div {...panelProps('ranking', id)}>
          {test.rows ? (
            <div className="ranking" tabIndex={0} role="region" aria-label="Ranking table">
              <table>
                <caption className="sr-only">{test.name}: {test.metric}</caption>
                <thead><tr><th scope="col">#</th><th scope="col">Model</th><th scope="col">Provider</th><th scope="col">Score</th><th scope="col">Languages</th><td /></tr></thead>
                <tbody>
                  {test.rows.map((r, i) => (
                    <tr key={r.model} data-ours={r.ours}>
                      <td>{i + 1}</td>
                      <th scope="row"><i aria-hidden="true">{r.model[0]}</i>{r.model}</th>
                      <td>{r.provider}</td>
                      <td>{r.score.toFixed(1)}</td>
                      <td>{r.languages}</td>
                      <td><span className="ranking-track" aria-hidden="true"><i style={{ width: `${(r.score / top) * 100}%` }} /></span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : <p className="ranking-empty">Results for this test aren’t published yet.</p>}
        </div>
        <p className="small-print">Higher is better for chrF++ and COMET. Lower is better for word error rate. Last run {RANKED_ON}.</p>
      </div>
    </section>
  );
}
