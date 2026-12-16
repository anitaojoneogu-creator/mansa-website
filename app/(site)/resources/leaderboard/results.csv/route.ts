import { BENCHMARKS, MODELS, RANKED_ON, RANKINGS } from '@/content/unverified';

export const dynamic = 'force-static';

/** Every number on the leaderboard, as a spreadsheet. Built from the same content as the page. */
export function GET() {
  const lines = [['Test', 'Metric', 'Language', 'Model', 'Score', 'Last run']];
  for (const t of RANKINGS) for (const r of t.rows ?? []) lines.push([t.name, 'chrF++', 'All', r.model, String(r.score), RANKED_ON]);
  for (const b of BENCHMARKS) for (const r of b.rows ?? []) r.scores.forEach((s, i) => lines.push([b.title, 'Word error rate, percent', r.language, MODELS[i], String(s), RANKED_ON]));
  return new Response(lines.map((l) => l.map((c) => `"${c}"`).join(',')).join('\r\n'), { headers: { 'content-type': 'text/csv; charset=utf-8', 'content-disposition': 'attachment; filename="mansa-leaderboard.csv"' } });
}
