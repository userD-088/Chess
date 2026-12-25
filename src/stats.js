// The numbers behind the statistics desk: the player's finished games against the computer (thrown-away and imported
// games left out), as a rating over time, a cross table by level, trophies, a calendar, an opening book, a monthly
// report card, the balance of white against black and certificates for milestones.
import { WHITE, BLACK, VARIANTS } from './engine/chess.js';
import { LEVEL_ELO } from './engine/search.js';

export const outcome = (e) => (e.result === '1/2-1/2' ? 'd' : (e.result === '1-0') === (e.human === WHITE) ? 'w' : 'l');
const POINTS = { w: 1, d: 0.5, l: 0 };
const tally = (list) => { const t = { n: list.length, w: 0, d: 0, l: 0 }; for (const e of list) t[outcome(e)]++; return t; };
const groups = (list, key) => {
  const m = new Map();
  for (const e of list) { const k = key(e); if (k != null) m.set(k, [...(m.get(k) || []), e]); }
  return [...m];
};
export const dayKey = (ms) => { const d = new Date(ms); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };

// A rating that follows the results (Elo against the computer's strength): it starts at the first opponent's, moves
// fast for the first 20 games (K 40) and steadier after (K 20). A new best from the fifth game on earns a stamp.
export function ratingCurve(games) {
  let r = null, top = -Infinity;
  return games.map((e, i) => {
    const opp = LEVEL_ELO[e.level];
    r ??= opp;
    r += (i < 20 ? 40 : 20) * (POINTS[outcome(e)] - 1 / (1 + 10 ** ((opp - r) / 400)));
    const peak = i >= 4 && r > top;
    top = Math.max(top, r);
    return { entry: e, elo: Math.round(r), peak };
  });
}

// School grades from the report's ratings (see review in engine/analysis.js): 1 is the best. Book moves count as 1.
const GRADE = { book: 1, best: 1, excellent: 2, good: 3, inaccuracy: 4, mistake: 5, blunder: 6 };
const mean = (xs) => (xs.length ? xs.reduce((a, b) => a + b, 0) / xs.length : null);
export const AREAS = ['opening', 'middlegame', 'endgame', 'tactics', 'strategy'];

// A report card per month with analysed games, newest first: { month: 'YYYY-MM', n, grades: { area: 1 to 6 or null } }.
// side(e) gives the review of the player's side: { report, counts } (or null).
function reportCards(games, side) {
  return groups(games, (e) => (side(e) ? dayKey(e.created).slice(0, 7) : null)).map(([month, list]) => {
    const marks = Object.fromEntries(AREAS.map((a) => [a, []]));
    for (const e of list) {
      const r = side(e).report, add = (a, k) => k in GRADE && marks[a].push(GRADE[k]);
      r.parts.forEach((k, i) => add(AREAS[i], k));
      add('tactics', r.tactics.rating);
      add('strategy', r.strategy);
    }
    return { month, n: list.length, grades: Object.fromEntries(AREAS.map((a) => [a, mean(marks[a])])) };
  }).sort((a, b) => b.month.localeCompare(a.month));
}

// The milestones a certificate is given for, each with the game it was reached in (or null): in the order they are
// usually reached.
function milestones(games, side, rating) {
  const won = games.filter((e) => outcome(e) === 'w');
  const firstWin = (elo) => won.find((e) => LEVEL_ELO[e.level] >= elo) ?? null;
  const streak = (n) => { let run = 0; return games.find((e) => (run = outcome(e) === 'w' ? run + 1 : 0) === n); };
  const reached = (elo) => rating.find((x) => x.elo >= elo)?.entry;
  const reviewed = games.filter(side), acc = (p) => reviewed.find((e) => side(e).acc >= p);
  // a game on seven days in a row: the first one of the seventh day
  let days = 0, prev = null;
  const week = games.find((e) => { const d = Date.parse(dayKey(e.created)) / 864e5; if (d !== prev) { days = d === prev + 1 ? days + 1 : 1; prev = d; } return days === 7; });
  return [
    ['first', games[0]], ['firstWin', won[0]], ['games10', games[9]], ['clean', reviewed.find((e) => !side(e).counts.blunder)],
    ['win1000', firstWin(1000)], ['mini', won.find((e) => e.moves.length <= 40)], ['acc90', acc(90)], ['games50', games[49]],
    ['streak5', streak(5)], ['week', week], ['rating1200', reached(1200)], ['brilliant', reviewed.find((e) => side(e).counts.brilliant)],
    ['win960', won.find((e) => e.setup?.start === '960')], ['win1600', firstWin(1600)], ['rating1500', reached(1500)], ['games100', games[99]],
    ['acc95', acc(95)], ['win2000', firstWin(2000)], ['streak10', streak(10)], ['rating1800', reached(1800)], ['win2200', firstWin(2200)],
    ['games250', games[249]], ['win2600', firstWin(2600)],
  ].map(([key, e]) => ({ key, entry: e ?? null }));
}

// opening(entry): its opening as { eco, name } or null · side(entry): the review of the player's side
// ({ report, counts, acc }) for an analysed game, else null · books: [{ id, title, read: when read through, or null }],
// a certificate for each (its entry { created, book })
export function gameStats(entries, opening = () => null, side = () => null, books = []) {
  // a position played out from a book is practice, and a variant with a goal of its own another game: they count for no
  // rating and win no trophy
  const games = entries.filter((e) => e.mode === 'ai' && e.result && !e.trashed && !e.setup?.book && !VARIANTS.includes(e.setup?.start)).sort((a, b) => a.created - b.created);
  const rating = ratingCurve(games);
  const colors = [WHITE, BLACK].map((color) => {
    const x = tally(games.filter((e) => e.human === color));
    return { color, ...x, score: x.n ? (x.w + x.d / 2) / x.n : null };
  });
  const days = {};
  for (const e of games) (days[dayKey(e.created)] ??= []).push(e);
  // the trophy shelves: which strengths have been beaten with which colour, Chess960 on a shelf of its own
  const shelf = (list) => Object.fromEntries(LEVEL_ELO.slice(1).map((_, i) => {
    const won = list.filter((e) => e.level === i + 1 && outcome(e) === 'w');
    return [i + 1, { white: won.some((e) => e.human === WHITE), black: won.some((e) => e.human === BLACK) }];
  }));
  const is960 = (e) => e.setup?.start === '960';
  const ms = [...milestones(games, side, rating), ...books.map((b) => ({ key: 'read', book: b.title, entry: b.read ? { created: b.read, book: b.id } : null }))];
  return {
    total: tally(games),
    pvp: entries.filter((e) => (e.mode === 'pvp' || e.mode === 'online') && e.result && !e.trashed).length, // against people
    rating,
    // the cross table: every game against a level in the order played
    levels: groups(games, (e) => e.level).sort((a, b) => a[0] - b[0]).map(([level, list]) => ({ level, ...tally(list), games: list.map(outcome) })),
    trophies: { classic: shelf(games.filter((e) => !is960(e))), c960: shelf(games.filter(is960)) }, // { level: { white, black } }
    colors,
    days, // { 'YYYY-MM-DD': [entry, …] }
    openings: groups(games, (e) => opening(e)?.name.split(':')[0]).map(([name, list]) => ({ name, eco: opening(list[0]).eco, ...tally(list) }))
      .sort((a, b) => b.n - a.n || a.name.localeCompare(b.name)).slice(0, 10),
    reports: reportCards(games, side),
    milestones: ms,
    cert: ms.filter((m) => m.entry).sort((a, b) => b.entry.created - a.entry.created)[0] ?? null, // the newest certificate
    unanalysed: games.filter((e) => !e.analysis?.acc && e.moves.length).length, // a game without moves has nothing to analyse
  };
}
