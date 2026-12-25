// Game review the way lichess and chess.com do it: engine scores → winning chances → a class for every move (brilliant
// … blunder), accuracy, a rating per part of the game and a rough playing strength.
// Scores here are search scores from white's point of view (centipawns; mates as ±(MATE − plies to mate)).
import { MATE } from './search.js';
import { Position, START_FEN, findUci, mFrom, mTo, mFlags, mPromo, F_EP, F_CAPTURE, WHITE, BLACK, PAWN, KNIGHT, BISHOP, QUEEN, KING } from './chess.js';

const MATE_CP = 1000; // a mate counts as a ten-pawn edge, as on lichess
export const isMate = (s) => Math.abs(s) > MATE - 500;
const cp = (s) => (isMate(s) ? Math.sign(s) * MATE_CP : Math.max(-MATE_CP, Math.min(MATE_CP, s)));

// −1 … 1 for white
export const winChance = (s) => 2 / (1 + Math.exp(-0.00368208 * cp(s))) - 1;
// 0 … 100 for white
export const winPercent = (s) => 50 + 50 * winChance(s);

// "+1.4", "−0.3", "#3" (white mates in 3), "#−2", "1-0" (mate on the board)
export function formatEval(s) {
  if (Math.abs(s) === MATE) return s > 0 ? '1-0' : '0-1';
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

// The classes of moves from best to worst, as the big sites have them; the last four are the errors.
export const CLASSES = ['brilliant', 'great', 'best', 'excellent', 'good', 'book', 'inaccuracy', 'mistake', 'miss', 'blunder'];
export const ERRORS = ['inaccuracy', 'mistake', 'miss', 'blunder'];

// A move on its own: the engine's choice is best, a loss under 2 percentage points of winning chances excellent, under
// 5 good, beyond that one of judge()'s errors.
export function grade(before, after, whiteMoved, isBest) {
  if (isBest) return 'best';
  return judge(before, after, whiteMoved) || ((winPercent(before) - winPercent(after)) * (whiteMoved ? 1 : -1) < 2 ? 'excellent' : 'good');
}

// ---------- sacrifices and phases, from the position itself ----------
const VAL = [0, 1, 3, 3, 5, 9, 0]; // pawns
const takes = (pos, m) => (mFlags(m) & F_EP ? 1 : VAL[pos.board[mTo(m)] & 7]) + (mPromo(m) ? VAL[mPromo(m)] - 1 : 0);

// The most material the side to move wins by captures if it may stop any time (so never less than 0).
function captureGain(pos, alpha, beta, depth) {
  if (beta <= 0 || !depth) return 0;
  alpha = Math.max(alpha, 0);
  let best = 0;
  for (const [won, m] of pos.genMoves([], true).map((m) => [takes(pos, m), m]).sort((a, b) => b[0] - a[0])) {
    if (won <= alpha || !pos.make(m)) continue; // the answer can only take back, so `won` bounds what this capture is worth
    const v = won - captureGain(pos, won - beta, won - alpha, depth - 1);
    pos.unmake();
    if (v > best) { best = v; alpha = Math.max(alpha, v); if (v >= beta) break; }
  }
  return best;
}

// What a move leaves the mover in material once the other side has taken all it profitably can: −3 = a piece given.
// shortcut: captures only, six plies deep, blind to pins and mates; enough to tell a sacrifice, not to judge one.
export function materialAfter(pos, m) {
  const won = takes(pos, m);
  pos.make(m);
  const lost = captureGain(pos, 0, 99, 6);
  pos.unmake();
  return won - lost;
}

// The squares of the pieces of `color` (pawns and the king aside) that the other side wins material by taking: not
// defended, or not enough. With `color` to move, as if it passed (nothing while it is in check). pos is left as it was.
// shortcut: as blind to pins and mates as captureGain; enough for a warning at the board.
export function hangingSquares(pos, color) {
  const pass = pos.side === color;
  if (pass && pos.inCheck()) return [];
  if (pass) pos.makeNull();
  const out = new Set();
  for (const m of pos.legalMoves()) {
    const p = pos.board[mTo(m)];
    if (mFlags(m) & F_CAPTURE && p && (p & BLACK) === color && (p & 7) >= KNIGHT && (p & 7) <= QUEEN && !out.has(mTo(m)) && materialAfter(pos, m) > 0) out.add(mTo(m));
  }
  if (pass) pos.unmakeNull();
  return [...out];
}

// The square a move forks from: the piece it moves then attacks two enemy pieces or more, each the king, worth more
// than itself or undefended (pawns aside), or -1.
function forkSq(pos, m) {
  const them = pos.side ^ BLACK, to = mTo(m);
  if (!pos.make(m)) return -1;
  const own = (pos.board[to] & 7) === KING ? 99 : VAL[pos.board[to] & 7];
  pos.makeNull(); // the mover again: what its piece could take next
  let n = 0;
  for (const c of pos.genMoves([], true)) {
    const t = pos.board[mTo(c)] & 7;
    if (mFrom(c) === to && t !== PAWN && (t === KING || VAL[t] > own || !pos.attacked(mTo(c), them))) n++;
  }
  pos.unmakeNull();
  pos.unmake();
  return n >= 2 ? to : -1;
}

// What a mistake was about, for the coach to name and a book to explain: a mate or a fork the better move had, what the
// move played let the other side do (a mate, a fork, a piece taken), or a piece it could have taken.
// pos: before the move (left as it was); before/after: the scores around it. { key, sq, piece } or null
export function motifOf(pos, played, best, reply, before, after) {
  const white = pos.side === WHITE, mine = (s) => isMate(s) && s > 0 === white, theirs = (s) => isMate(s) && s > 0 !== white;
  if (mine(before) && !mine(after)) return { key: 'mate' };
  if (theirs(after) && !theirs(before)) return { key: 'mated' };
  const bm = best && best !== played ? findUci(pos.legalMoves(), best) : null, pm = findUci(pos.legalMoves(), played);
  if (bm && forkSq(pos, bm) >= 0) return { key: 'fork', sq: mTo(bm) };
  let r = null;
  if (pm && pos.make(pm)) {
    const rm = reply && findUci(pos.legalMoves(), reply);
    if (rm && forkSq(pos, rm) >= 0) r = { key: 'forked', sq: mTo(rm) };
    else if (rm && mFlags(rm) & F_CAPTURE && materialAfter(pos, rm) >= 2) r = { key: 'hung', sq: mTo(rm), piece: pos.board[mTo(rm)] & 7 };
    pos.unmake();
  }
  if (r) return r;
  if (bm && mFlags(bm) & F_CAPTURE && materialAfter(pos, bm) >= 2) return { key: 'loose', sq: mTo(bm), piece: pos.board[mTo(bm)] & 7 };
  return null;
}

// The part of the game a position belongs to, as lichess divides it: 2 endgame with at most six queens, rooks and minor
// pieces left, 1 middlegame with at most ten or a back rank down to under four pieces, 0 the opening before that.
export function phaseOf(pos) {
  let pieces = 0, backW = 0, backB = 0;
  for (let sq = 0; sq < 128; sq++) {
    if (sq & 0x88) { sq += 7; continue; }
    const p = pos.board[sq], t = p & 7;
    if (!p) continue;
    if (t !== PAWN && t !== KING) pieces++;
    if (sq >> 4 === 7 && !(p & BLACK)) backW++;
    if (sq >> 4 === 0 && p & BLACK) backB++;
  }
  return pieces <= 6 ? 2 : pieces <= 10 || backW < 4 || backB < 4 ? 1 : 0;
}

// The kind of ending on the board, for the endgame book to explain (a key of the texts' motifs), or null. By the material
// but the kings; a lone pawn and a rook and pawn against a rook also by where the kings stand.
const LETTER = ' PNBRQ';
export function endingOf(pos) {
  const own = [[], []], king = [];
  for (let sq = 0; sq < 128; sq++) {
    if (sq & 0x88) { sq += 7; continue; }
    const p = pos.board[sq], s = p & BLACK ? 1 : 0;
    if ((p & 7) === KING) king[s] = sq; else if (p) own[s].push([p & 7, sq]);
  }
  const worth = (s) => own[s].reduce((n, [t]) => n + VAL[t], 0);
  const a = worth(1) > worth(0) ? 1 : 0, b = 1 - a; // a: the side with more
  const sig = (s) => own[s].filter(([t]) => t !== PAWN).map(([t]) => LETTER[t]).sort((x, y) => LETTER.indexOf(y) - LETTER.indexOf(x)).join('');
  const pawns = (s) => own[s].filter(([t]) => t === PAWN).map(([, sq]) => sq);
  const A = sig(a), B = sig(b), pa = pawns(a), pb = pawns(b);
  const colour = (sq) => ((sq >> 4) + (sq & 7)) & 1, bishops = own.flat().filter(([t]) => t === BISHOP).map(([, sq]) => colour(sq));
  const rank = (sq) => (a ? 7 - (sq >> 4) : sq >> 4); // rows the pawn of side a still has to go
  const dist = (x, y) => Math.max(Math.abs((x >> 4) - (y >> 4)), Math.abs((x & 7) - (y & 7)));
  // the defending king on or beside the pawn's file, ahead of it
  const ahead = (sq) => Math.abs((king[b] & 7) - (sq & 7)) <= 1 && (a ? king[b] >> 4 > sq >> 4 : king[b] >> 4 < sq >> 4);
  if (!A && !B) {
    if (pa.length + pb.length > 1) return 'pawns';
    if (!pa.length) return null;
    const sq = pa[0], file = sq & 7, goal = (a ? 0x70 : 0) | file;
    if (file === 0 || file === 7) return 'edgePawn';
    // the rule of the square: the king catches the pawn if it can stand beside the queening square when the pawn gets there
    const steps = Math.min(rank(sq), 5), tempo = pos.side === (b ? BLACK : WHITE) ? 1 : 0; // a pawn at home steps two
    return dist(king[b], goal) - tempo > steps ? 'square' : 'opposition';
  }
  if (!B && !pb.length) {
    if (A === 'Q') return 'queenMate';
    if (A === 'R') return 'rookMate';
    if (A === 'B' && pa.length && pa.every((sq) => (sq & 7) === (pa[0] & 7) && (sq & 7) % 7 === 0)) // all on one rook's file
      return colour((a ? 0x70 : 0) | (pa[0] & 7)) !== bishops[0] ? 'wrongBishop' : null;
    if (pa.length) return null;
    if (A === 'BB') return bishops[0] !== bishops[1] ? 'twoBishops' : 'insufficient';
    return { BN: 'bishopKnight', NN: 'twoKnights', B: 'insufficient', N: 'insufficient' }[A] ?? null;
  }
  if (!B) return { Q: 'queenPawn', R: 'rookPawn' }[A] ?? null;
  if (A === 'R' && B === 'R' && pa.length === 1 && !pb.length) return ahead(pa[0]) ? 'philidor' : rank(pa[0]) === 1 ? 'lucena' : 'cutOff';
  if (A === B && /^R+$/.test(A)) return pa.length - pb.length === 1 ? 'rookUp' : 'rooks';
  if (A === 'B' && B === 'B') return bishops[0] !== bishops[1] ? 'oppositeBishops' : 'minor';
  const pair = `${A}-${B}`;
  return { 'Q-R': 'queenRook', 'R-B': 'rookBishop', 'R-N': 'rookKnight', 'B-N': 'bishopVsKnight', 'N-B': 'bishopVsKnight', 'N-N': 'knights', 'Q-Q': 'queens' }[pair]
    ?? (/^[BN]+-[BN]+$/.test(pair) ? 'minor' : null);
}

// ---------- the review ----------
const zero = () => Object.fromEntries(CLASSES.map((c) => [c, 0]));
const mean = (xs) => (xs.length ? xs.reduce((a, b) => a + b, 0) / xs.length : null);
// a part of the game, rated like a move by the mean accuracy of the side's moves in it
export const rate = (acc) => (acc == null ? null : acc >= 95 ? 'best' : acc >= 85 ? 'excellent' : acc >= 70 ? 'good' : acc >= 55 ? 'inaccuracy' : acc >= 40 ? 'mistake' : 'blunder');

// Everything the review shows, from the scores of positions 0..n and the engine's best move in each; book: how many of
// the first moves are known theory; alts: the next best moves of each position, [[uci, score], …], where they are known
// (none: there was only one move): they tell whether a move was the only good one. Per move i: classes[i], judgements[i] (the plain error, as judge() has it, for
// training), best[i] (the engine's own move). Per side, [white, black]: counts of each class, acc, and the report:
// parts [opening, middlegame, endgame] and strategy (quiet moves) rated, tactics { used, chances, rating }: a chance
// being the move after the other side's mistake or blunder.
export function review(evals, bestMoves, ucis, startFen = START_FEN, book = 0, alts = []) {
  const wf = startFen.split(' ')[1] !== 'b', pos = new Position(startFen);
  const classes = [], judgements = [], best = [], counts = [zero(), zero()];
  const parts = [[[], [], []], [[], [], []]], quiet = [[], []], chances = [[0, 0], [0, 0]], bookOnly = [true, true];
  let phase = 0;
  for (let i = 0; i < ucis.length; i++) {
    const m = findUci(pos.legalMoves(), ucis[i]);
    if (!m) break;
    const white = (i % 2 === 0) === wf, side = white ? 0 : 1, isBest = bestMoves[i] === ucis[i];
    const mine = (s) => (white ? winPercent(s) : 100 - winPercent(s));
    const j = isBest ? null : judge(evals[i], evals[i + 1], white); // the engine's own move is never its error
    const chance = judgements[i - 1] === 'mistake' || judgements[i - 1] === 'blunder';
    const forced = alts[i]?.length === 0, second = isBest ? alts[i]?.[0]?.[1] : null; // what the best other move was worth
    let c = i < book ? 'book' : grade(evals[i], evals[i + 1], white, isBest);
    if (chance && (c === 'inaccuracy' || c === 'mistake')) c = 'miss'; // the other side's error not punished
    else if (!forced && (c === 'best' || c === 'excellent') && mine(second ?? evals[i]) < 92 && mine(evals[i + 1]) >= 50 && materialAfter(pos, m) <= -2) c = 'brilliant';
    else if (!forced && c === 'best' && (chance && mine(evals[i + 1]) - mine(evals[i - 1]) >= 10 // and it was punished
      || second != null && Math.abs(evals[i + 1]) < MATE && mine(evals[i + 1]) >= 40 && mine(evals[i + 1]) - mine(second) >= 20 && materialAfter(pos, m) <= 0)) c = 'great'; // or the only good move, neither the mate itself nor a mere capture
    phase = Math.max(phase, phaseOf(pos));
    const acc = isBest ? 100 : moveAccuracy(mine(evals[i]), mine(evals[i + 1]));
    parts[side][phase].push(acc);
    if (phase === 0 && c !== 'book') bookOnly[side] = false;
    const capture = !!takes(pos, m);
    pos.make(m);
    if (chance) { chances[side][1]++; if (!ERRORS.includes(c)) chances[side][0]++; } else if (c !== 'book' && !capture && !pos.inCheck()) quiet[side].push(acc);
    classes.push(c); judgements.push(j); best.push(isBest);
    counts[side][c]++;
  }
  const report = [0, 1].map((s) => ({
    parts: parts[s].map((xs, k) => (k === 0 && xs.length && bookOnly[s] ? 'book' : rate(mean(xs)))),
    strategy: rate(mean(quiet[s])),
    tactics: { used: chances[s][0], chances: chances[s][1], rating: chances[s][1] ? rate((100 * chances[s][0]) / chances[s][1]) : null },
  }));
  return { classes, judgements, best, counts, report, acc: accuracy(evals.slice(0, classes.length + 1), wf, best) };
}

// A rough playing strength from a game's accuracy, on the scale of the computer's levels: fitted to games of the levels
// against their neighbours, 36 reviewed by Stockfish, 68 by our own engine (own: the variants), which finds fewer faults;
// so whoever plays as accurately as a level is put at its strength. None for fewer than ten moves.
// shortcut: one curve, blind to the opponent and the length of the game; fair over several games at best. Upgrade:
// rate the moves' losses against the opponent's known strength.
const ELO_AT = [[0, 100], [45, 200], [54, 400], [60, 600], [69, 800], [77.5, 1000], [80.5, 1200], [82.5, 1400], [84, 1600], [86, 1800], [87.5, 2000], [90.5, 2200], [95, 2400], [100, 2600]];
const ELO_OWN = [[0, 100], [45, 200], [60, 400], [72, 600], [77, 800], [83, 1000], [88, 1200], [93.5, 1400], [97, 1600], [99, 1800], [99.7, 2000], [100, 2200]];
export function eloFor(acc, moves = Infinity, own = false) {
  if (acc == null || moves < 10) return null;
  const at = own ? ELO_OWN : ELO_AT, k = Math.max(1, at.findIndex(([a]) => a >= acc)), [a0, e0] = at[k - 1], [a1, e1] = at[k];
  return Math.round((e0 + ((e1 - e0) * (Math.min(100, acc) - a0)) / (a1 - a0)) / 50) * 50;
}
