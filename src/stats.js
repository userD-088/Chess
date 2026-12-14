// The numbers on the statistics page: the player's finished games against the computer (thrown-away and imported
// games left out), by level, by colour and by opening, and the accuracy of every analysed one.
import { WHITE, BLACK } from './engine/chess.js';

const outcome = (e) => (e.result === '1/2-1/2' ? 'd' : (e.result === '1-0') === (e.human === WHITE) ? 'w' : 'l');
const tally = (list) => { const t = { n: list.length, w: 0, d: 0, l: 0 }; for (const e of list) t[outcome(e)]++; return t; };
const groups = (list, key) => {
  const m = new Map();
  for (const e of list) { const k = key(e); if (k != null) m.set(k, [...(m.get(k) || []), e]); }
  return [...m];
};

// opening(entry): its opening as { eco, name } or null
export function gameStats(entries, opening = () => null) {
  const games = entries.filter((e) => e.mode === 'ai' && e.result && !e.trashed).sort((a, b) => a.created - b.created);
  const analysed = games.filter((e) => e.analysis?.acc);
  return {
    total: tally(games),
    pvp: entries.filter((e) => e.mode === 'pvp' && e.result && !e.trashed).length,
    best: Math.max(0, ...games.filter((e) => outcome(e) === 'w').map((e) => e.level)) || null, // strongest level beaten
    levels: groups(games, (e) => e.level).sort((a, b) => a[0] - b[0]).map(([level, list]) => ({ level, ...tally(list) })),
    colors: [WHITE, BLACK].map((color) => ({ color, ...tally(games.filter((e) => e.human === color)) })).filter((c) => c.n),
    openings: groups(games, (e) => opening(e)?.name.split(':')[0]).map(([name, list]) => ({ name, ...tally(list) }))
      .sort((a, b) => b.n - a.n || a.name.localeCompare(b.name)).slice(0, 6),
    // the player's accuracy in each analysed game, oldest first
    acc: analysed.flatMap((e) => { const v = e.analysis.acc[e.human === WHITE ? 0 : 1]; return v == null ? [] : [{ entry: e, value: v, outcome: outcome(e) }]; }),
    unanalysed: games.filter((e) => !e.analysis?.acc && e.moves.length).length, // a game without moves has nothing to analyse
  };
}

// The mean of each value and the k - 1 before it (fewer at the start).
export const trailing = (values, k) => values.map((_, i) => { const s = values.slice(Math.max(0, i - k + 1), i + 1); return s.reduce((a, b) => a + b, 0) / s.length; });
