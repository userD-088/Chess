// Opening names: the ECO code and name of a game's opening, by the deepest position of the game that has one. The
// table (public/openings.json, about 3,600 positions) loads once, on demand; until then no names are shown.
import { Position, START_FEN, findUci } from './engine/chess.js';

let table = null, loading = null;
const MAX_PLY = 40; // the table's longest line is shorter

export function loadOpenings() {
  return (loading ??= fetch('./openings.json').then((r) => r.json()).then((t) => { table = t; }, () => { table = {}; }));
}

// Positions match by board, side to move and castling rights (FEN's first three fields).
export function openingOf(startFen, ucis, positions = table) {
  if (!positions || startFen !== START_FEN) return null;
  const pos = new Position(START_FEN);
  let best = null;
  for (let i = 0; i < Math.min(ucis.length, MAX_PLY); i++) {
    const m = findUci(pos.legalMoves(), ucis[i]);
    if (!m) break;
    pos.make(m);
    best = positions[pos.fen().split(' ', 3).join(' ')] ?? best;
  }
  return best && { eco: best[0], name: best[1] };
}
