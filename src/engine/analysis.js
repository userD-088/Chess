// Game review the way lichess does it: engine scores → winning chances → move judgements and accuracy.
// Scores here are search scores from white's point of view (centipawns; mates as ±(MATE − plies to mate)).
import { MATE } from './search.js';

const MATE_CP = 1000; // a mate counts as a ten-pawn edge, as on lichess
export const isMate = (s) => Math.abs(s) > MATE - 500;
const cp = (s) => (isMate(s) ? Math.sign(s) * MATE_CP : Math.max(-MATE_CP, Math.min(MATE_CP, s)));

// −1 … 1 for white
export const winChance = (s) => 2 / (1 + Math.exp(-0.00368208 * cp(s))) - 1;
// 0 … 100 for white
export const winPercent = (s) => 50 + 50 * winChance(s);

// "+1.4", "−0.3", "#3" (white mates in 3), "#−2", "1–0" (mate on the board)
export function formatEval(s) {
  if (Math.abs(s) === MATE) return s > 0 ? '1–0' : '0–1';
  if (isMate(s)) return (s > 0 ? '#' : '#−') + Math.ceil((MATE - Math.abs(s)) / 2);
  const v = (Math.abs(s) / 100).toFixed(1);
  return v === '0.0' ? '0.0' : (s > 0 ? '+' : '−') + v;
}

// The score in words: { key, side, n } for the texts (evEqual, evSlight … evWinning, evMate; whiteWins on the board).
export function evalWords(s) {
  if (s == null) return null;
  const side = s > 0 ? 'white' : 'black', c = Math.abs(s);
  if (c === MATE) return { key: s > 0 ? 'whiteWins' : 'blackWins' };
  if (isMate(s)) return { key: 'evMate', side, n: Math.ceil((MATE - c) / 2) };
  return c < 30 ? { key: 'evEqual' } : { key: c < 100 ? 'evSlight' : c < 250 ? 'evBetter' : c < 600 ? 'evClear' : 'evWinning', side };
}

// The move from position i to i + 1 by the side that was to move: 'blunder' | 'mistake' | 'inaccuracy' | null
export function judge(before, after, whiteMoved) {
  const loss = (winChance(before) - winChance(after)) * (whiteMoved ? 1 : -1);
  return loss >= 0.3 ? 'blunder' : loss >= 0.2 ? 'mistake' : loss >= 0.1 ? 'inaccuracy' : null;
}

// One move's accuracy from the mover's win percentages before and after it (lichess's fitted curve, +1 for noise).
export function moveAccuracy(before, after) {
  if (after >= before) return 100;
  const raw = 103.1668100711649 * Math.exp(-0.04354415386753951 * (before - after)) - 3.166924740191411;
  return Math.max(0, Math.min(100, raw + 1));
}

const stddev = (xs) => { const m = xs.reduce((a, b) => a + b, 0) / xs.length; return Math.sqrt(xs.reduce((a, b) => a + (b - m) ** 2, 0) / xs.length); };

// Game accuracy per side, [white, black] (null for a side without moves): the mean of a volatility-weighted mean
// and the harmonic mean of the move accuracies, so that calm positions and single blunders both count.
// isBest[i]: move i was the engine's own choice, so a dip after it is search noise, not the player's loss.
export function accuracy(evals, whiteFirst = true, isBest = []) {
  const wp = evals.map(winPercent), moves = wp.length - 1;
  if (moves < 1) return [null, null];
  const k = Math.min(Math.max(2, Math.min(8, Math.floor(moves / 10))), wp.length);
  const windows = [...Array(k - 2).fill(wp.slice(0, k)), ...Array.from({ length: wp.length - k + 1 }, (_, i) => wp.slice(i, i + k))];
  const sums = [[0, 0, 0, 0], [0, 0, 0, 0]]; // Σ acc·w, Σ w, Σ 1/acc, n
  for (let i = 0; i < moves; i++) {
    const white = (i % 2 === 0) === whiteFirst;
    const acc = isBest[i] ? 100 : white ? moveAccuracy(wp[i], wp[i + 1]) : moveAccuracy(100 - wp[i], 100 - wp[i + 1]);
    const w = Math.max(0.5, Math.min(12, stddev(windows[i])));
    const s = sums[white ? 0 : 1];
    s[0] += acc * w; s[1] += w; s[2] += 1 / Math.max(1, acc); s[3]++;
  }
  return sums.map(([aw, w, inv, n]) => (n ? Math.round(((aw / w + n / inv) / 2) * 10) / 10 : null));
}

// Everything the review shows, from the evals of positions 0..n and the engine's best move in each.
// → { judgements[i] for move i, best[i] boolean, counts: [white, black] of { blunder, mistake, inaccuracy }, acc }
export function review(evals, bestMoves, ucis, whiteFirst = true) {
  const judgements = [], best = [], counts = [{ blunder: 0, mistake: 0, inaccuracy: 0 }, { blunder: 0, mistake: 0, inaccuracy: 0 }];
  for (let i = 0; i < ucis.length; i++) {
    const white = (i % 2 === 0) === whiteFirst, isBest = bestMoves[i] === ucis[i];
    const j = isBest ? null : judge(evals[i], evals[i + 1], white); // the engine's own move is never its error
    judgements.push(j);
    best.push(isBest);
    if (j) counts[white ? 0 : 1][j]++;
  }
  return { judgements, best, counts, acc: accuracy(evals, whiteFirst, best) };
}
