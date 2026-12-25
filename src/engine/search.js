// AI: alpha-beta search (PVS, transposition table, null move, LMR, quiescence) + simple tapered evaluation.
import {
  Position, WHITE, BLACK, PAWN, BISHOP, QUEEN, KING,
  F_CAPTURE, HILL, mFrom, mTo, mPromo, mFlags, to64,
} from './chess.js';

const VAL = [0, 100, 320, 330, 500, 900, 0];
const MATE = 30000, INF = 32000;

// Piece-square tables (a8 = index 0, from white's view). Classic "simplified evaluation function" values.
const PST = [null,
  [0, 0, 0, 0, 0, 0, 0, 0, 50, 50, 50, 50, 50, 50, 50, 50, 10, 10, 20, 30, 30, 20, 10, 10, 5, 5, 10, 25, 25, 10, 5, 5,
    0, 0, 0, 20, 20, 0, 0, 0, 5, -5, -10, 0, 0, -10, -5, 5, 5, 10, 10, -20, -20, 10, 10, 5, 0, 0, 0, 0, 0, 0, 0, 0],
  [-50, -40, -30, -30, -30, -30, -40, -50, -40, -20, 0, 0, 0, 0, -20, -40, -30, 0, 10, 15, 15, 10, 0, -30, -30, 5, 15, 20, 20, 15, 5, -30,
    -30, 0, 15, 20, 20, 15, 0, -30, -30, 5, 10, 15, 15, 10, 5, -30, -40, -20, 0, 5, 5, 0, -20, -40, -50, -40, -30, -30, -30, -30, -40, -50],
  [-20, -10, -10, -10, -10, -10, -10, -20, -10, 0, 0, 0, 0, 0, 0, -10, -10, 0, 5, 10, 10, 5, 0, -10, -10, 5, 5, 10, 10, 5, 5, -10,
    -10, 0, 10, 10, 10, 10, 0, -10, -10, 10, 10, 10, 10, 10, 10, -10, -10, 5, 0, 0, 0, 0, 5, -10, -20, -10, -10, -10, -10, -10, -10, -20],
  [0, 0, 0, 0, 0, 0, 0, 0, 5, 10, 10, 10, 10, 10, 10, 5, -5, 0, 0, 0, 0, 0, 0, -5, -5, 0, 0, 0, 0, 0, 0, -5,
    -5, 0, 0, 0, 0, 0, 0, -5, -5, 0, 0, 0, 0, 0, 0, -5, -5, 0, 0, 0, 0, 0, 0, -5, 0, 0, 0, 5, 5, 0, 0, 0],
  [-20, -10, -10, -5, -5, -10, -10, -20, -10, 0, 0, 0, 0, 0, 0, -10, -10, 0, 5, 5, 5, 5, 0, -10, -5, 0, 5, 5, 5, 5, 0, -5,
    0, 0, 5, 5, 5, 5, 0, -5, -10, 5, 5, 5, 5, 5, 0, -10, -10, 0, 5, 0, 0, 0, 0, -10, -20, -10, -10, -5, -5, -10, -10, -20],
  [-30, -40, -40, -50, -50, -40, -40, -30, -30, -40, -40, -50, -50, -40, -40, -30, -30, -40, -40, -50, -50, -40, -40, -30, -30, -40, -40, -50, -50, -40, -40, -30,
    -20, -30, -30, -40, -40, -30, -30, -20, -10, -20, -20, -20, -20, -20, -20, -10, 20, 20, 0, 0, 0, 0, 20, 20, 20, 30, 10, 0, 0, 10, 30, 20],
];
const KING_EG = [-50, -40, -30, -20, -20, -30, -40, -50, -30, -20, -10, 0, 0, -10, -20, -30, -30, -10, 20, 30, 30, 20, -10, -30, -30, -10, 30, 40, 40, 30, -10, -30,
  -30, -10, 30, 40, 40, 30, -10, -30, -30, -10, 20, 30, 30, 20, -10, -30, -30, -30, 0, 0, 0, 0, -30, -30, -50, -30, -30, -30, -30, -30, -30, -50];
const PASSED = [0, 10, 20, 35, 60, 100]; // by ranks advanced from the start rank
const PHASE = [0, 0, 1, 1, 2, 4, 0];

// The computer's playing styles: weights on top of the evaluation, for its own side (`me`) only. The attacker wants its
// pieces near the other king; the defender its king's pawn shield, and the other side's pieces far from it; the
// endgame player wants pieces traded and its passed pawns forward. (centipawns; a queen counts twice for tropism)
export const STYLES = {
  attacker: { tropism: 6, fear: 0, shield: 0, trade: 0, passed: 1 },
  defender: { tropism: 0, fear: 6, shield: 20, trade: 0, passed: 1 },
  endgame: { tropism: 0, fear: 0, shield: 0, trade: 14, passed: 2 },
};
const dist = (a, b) => Math.max(Math.abs((a & 7) - (b & 7)), Math.abs((a >> 4) - (b >> 4)));

// Static evaluation from the side to move's point of view; style: one of STYLES, for the side `me`.
export function evaluate(pos, style = null, me = WHITE) {
  const b = pos.board;
  let mg = 0, eg = 0, phase = 0, wb = 0, bb = 0;
  const pawnFiles = [new Int8Array(8), new Int8Array(8)];
  const pawns = [], pieces = style ? [] : null; // pieces: the knights to queens, [sq, piece, ...], for a style
  let wk = 0, bk = 0, wks = 0, bks = 0;
  for (let sq = 0; sq < 128; sq++) {
    if (sq & 0x88) { sq += 7; continue; }
    const p = b[sq];
    if (!p) continue;
    const t = p & 7, black = p & BLACK, i = black ? to64(sq) ^ 56 : to64(sq);
    phase += PHASE[t];
    if (t === KING) { if (black) { bk = i; bks = sq; } else { wk = i; wks = sq; } continue; }
    const v = VAL[t] + PST[t][i];
    if (black) { mg -= v; eg -= v; } else { mg += v; eg += v; }
    if (t === BISHOP) { if (black) bb++; else wb++; }
    if (t === PAWN) { pawnFiles[black ? 1 : 0][sq & 7]++; pawns.push(sq, black); } else if (pieces) pieces.push(sq, p);
  }
  mg += PST[KING][wk] - PST[KING][bk];
  eg += KING_EG[wk] - KING_EG[bk];
  if (wb >= 2) { mg += 30; eg += 40; }
  if (bb >= 2) { mg -= 30; eg -= 40; }
  for (let k = 0; k < pawns.length; k += 2) {
    const sq = pawns[k], black = pawns[k + 1], f = sq & 7, r = sq >> 4;
    const own = pawnFiles[black ? 1 : 0], opp = pawnFiles[black ? 0 : 1];
    let s = 0, e = 0;
    if (own[f] > 1) { s -= 8; e -= 15; }
    if ((f === 0 || !own[f - 1]) && (f === 7 || !own[f + 1])) { s -= 10; e -= 12; }
    // passed: no enemy pawn ahead on same or adjacent file
    let passed = true;
    for (let df = -1; df <= 1 && passed; df++) {
      const ff = f + df;
      if (ff < 0 || ff > 7 || !opp[ff]) continue;
      for (let rr = black ? r + 1 : r - 1; rr >= 0 && rr < 8; rr += black ? 1 : -1) {
        if (b[rr * 16 + ff] === ((black ? WHITE : BLACK) | PAWN)) { passed = false; break; }
      }
    }
    if (passed) { const adv = black ? r - 1 : 6 - r, k = style && black === me ? style.passed : 1; s += (PASSED[adv] >> 1) * k; e += PASSED[adv] * k; }
    if (black) { mg -= s; eg -= e; } else { mg += s; eg += e; }
  }
  if (style) {
    const mine = me === WHITE ? wks : bks, theirs = me === WHITE ? bks : wks, up = me === WHITE ? -16 : 16;
    let m = 0;
    for (let k = 0; k < pieces.length; k += 2) {
      const q = (pieces[k + 1] & 7) === QUEEN ? 2 : 1;
      if ((pieces[k + 1] & BLACK) === me) m += style.tropism * q * (7 - dist(pieces[k], theirs));
      else m -= style.fear * q * (7 - dist(pieces[k], mine));
    }
    for (let df = -1; df <= 1; df++) for (let dr = 1; dr <= 2; dr++) { const s = mine + df + up * dr; if (!(s & 0x88) && b[s] === (me | PAWN)) m += style.shield; }
    const traded = style.trade * (14 - pieces.length / 2); // of the fourteen knights to queens at the start
    mg += me === WHITE ? m + traded : -m - traded;
    eg += me === WHITE ? traded : -traded;
  }
  if (phase > 24) phase = 24;
  if (pos.variant) { const v = goalScore(pos); mg += v; eg += v; }
  const score = ((mg * phase + eg * (24 - phase)) / 24) | 0;
  return pos.side === WHITE ? score : -score;
}

// How far each side is on the way to a variant's own goal, for white: the king's steps to the hill, or the checks given.
const STEPS = [0, 130, 45, 0], CHECKS = [0, 110, 320, 0];
const toHill = (k) => Math.min(...HILL.map((h) => dist(k, h)));
function goalScore(pos) {
  if (pos.variant === '3check') return CHECKS[pos.checksBy(WHITE)] - CHECKS[pos.checksBy(BLACK)];
  return STEPS[toHill(pos.kings[0])] - STEPS[toHill(pos.kings[1])];
}

const TT_BITS = 20, TT_SIZE = 1 << TT_BITS, TT_MASK = TT_SIZE - 1;
const EXACT = 1, LOWER = 2, UPPER = 3;

export class Searcher {
  constructor() {
    this.ttKey = new Int32Array(TT_SIZE);
    this.ttMove = new Int32Array(TT_SIZE);
    this.ttScore = new Int16Array(TT_SIZE);
    this.ttDepth = new Int8Array(TT_SIZE);
    this.ttFlag = new Int8Array(TT_SIZE);
    this.history = new Int32Array(16 * 128);
    this.killers = new Int32Array(128 * 2);
  }

  // gameHashes: [lo, hi, lo, hi, ...] of the positions before the current one (for repetition draws).
  search(pos, { depth = 64, timeMs = 1e9, temperature = 0, gameHashes = [], style = null } = {}) {
    this.pos = pos;
    this.style = STYLES[style] ?? null;
    this.me = pos.side;
    // the scores kept from another style, for the other side's style or under a variant's rules would mislead this search
    const key = pos.variant + (this.style ? `${style}:${pos.side}` : '');
    if (key !== (this.styleKey ?? '')) { this.ttKey.fill(0); this.styleKey = key; }
    this.nodes = 0;
    this.stop = false;
    const start = performance.now();
    this.deadline = start + timeMs;
    this.path = gameHashes.concat([pos.hashLo, pos.hashHi]);
    this.history.fill(0);
    this.killers.fill(0);
    const legal = pos.legalMoves();
    if (!legal.length) return { move: 0, score: pos.inCheck() ? -MATE : 0, depth: 0 };
    let root = legal.map((m) => ({ m, score: 0 }));
    let best = root[0], reached = 0;
    for (let d = 1; d <= depth; d++) {
      const scored = temperature > 0 ? this.rootAll(root, d) : this.rootPVS(root, d);
      if (this.stop) break;
      root = scored.sort((a, b) => b.score - a.score);
      best = root[0];
      reached = d;
      if (Math.abs(best.score) > MATE - 100) break; // mate found
      if (performance.now() - start > timeMs / 2) break; // next iteration would not finish
    }
    if (temperature > 0) best = pickSoft(root, temperature);
    return { move: best.m, score: best.score, depth: reached, nodes: this.nodes };
  }

  // Every root move gets an exact score (needed to choose "human-like" weaker moves).
  rootAll(root, d) {
    const pos = this.pos, out = [];
    for (const r of root) {
      pos.make(r.m);
      this.path.push(pos.hashLo, pos.hashHi);
      const score = -this.negamax(d - 1, -INF, INF, 1, true);
      this.path.length -= 2;
      pos.unmake();
      if (this.stop) return out;
      out.push({ m: r.m, score });
    }
    return out;
  }

  rootPVS(root, d) {
    const pos = this.pos, out = [];
    let alpha = -INF;
    for (let i = 0; i < root.length; i++) {
      const m = root[i].m;
      pos.make(m);
      this.path.push(pos.hashLo, pos.hashHi);
      let score;
      if (i === 0) score = -this.negamax(d - 1, -INF, -alpha, 1, true);
      else {
        score = -this.negamax(d - 1, -alpha - 1, -alpha, 1, true);
        if (score > alpha && !this.stop) score = -this.negamax(d - 1, -INF, -alpha, 1, true);
      }
      this.path.length -= 2;
      pos.unmake();
      if (this.stop) return out;
      if (score > alpha) alpha = score;
      out.push({ m, score: i === 0 || score >= alpha ? score : -INF + i });
    }
    return out;
  }

  isRepetition() {
    const p = this.path, lo = this.pos.hashLo, hi = this.pos.hashHi;
    const limit = Math.max(0, p.length - 2 - this.pos.halfmove * 2);
    for (let i = p.length - 6; i >= limit; i -= 4) if (p[i] === lo && p[i + 1] === hi) return true;
    return false;
  }

  checkTime() {
    if ((++this.nodes & 1023) === 0 && performance.now() > this.deadline) this.stop = true;
    return this.stop;
  }

  negamax(depth, alpha, beta, ply, allowNull) {
    const pos = this.pos;
    if (this.checkTime()) return 0;
    if (pos.variant && pos.goalReached()) return -MATE + ply;
    if (pos.halfmove >= 100 || this.isRepetition() || pos.insufficientMaterial()) return 0;
    const inCheck = pos.inCheck();
    if (inCheck) depth++;
    if (depth <= 0) return this.quiesce(alpha, beta, ply);

    const idx = pos.hashLo & TT_MASK;
    let ttMove = 0;
    if (this.ttKey[idx] === pos.hashHi) {
      ttMove = this.ttMove[idx];
      if (this.ttDepth[idx] >= depth && beta - alpha === 1) {
        let s = this.ttScore[idx];
        if (s > MATE - 200) s -= ply; else if (s < -MATE + 200) s += ply;
        const f = this.ttFlag[idx];
        if (f === EXACT || (f === LOWER && s >= beta) || (f === UPPER && s <= alpha)) return s;
      }
    }

    // Null move pruning
    if (allowNull && !inCheck && depth >= 3 && beta - alpha === 1 && this.hasPieces() && evaluate(pos, this.style, this.me) >= beta) {
      pos.makeNull();
      this.path.push(pos.hashLo, pos.hashHi);
      const s = -this.negamax(depth - 3, -beta, -beta + 1, ply + 1, false);
      this.path.length -= 2;
      pos.unmakeNull();
      if (this.stop) return 0;
      if (s >= beta) return beta;
    }

    const moves = this.ordered(pos.genMoves([]), ttMove, ply);
    let bestScore = -INF, bestMove = 0, legal = 0;
    const alphaOrig = alpha;
    for (let i = 0; i < moves.length; i++) {
      const m = moves[i];
      if (!pos.make(m)) continue;
      legal++;
      this.path.push(pos.hashLo, pos.hashHi);
      const quiet = !(mFlags(m) & F_CAPTURE) && !mPromo(m);
      let score;
      if (legal === 1) score = -this.negamax(depth - 1, -beta, -alpha, ply + 1, true);
      else {
        // Late move reduction for quiet moves
        let r = (quiet && depth >= 3 && legal > 4 && !inCheck && !pos.inCheck()) ? 1 + (legal > 12 ? 1 : 0) : 0;
        score = -this.negamax(depth - 1 - r, -alpha - 1, -alpha, ply + 1, true);
        if (score > alpha && r) score = -this.negamax(depth - 1, -alpha - 1, -alpha, ply + 1, true);
        if (score > alpha && score < beta) score = -this.negamax(depth - 1, -beta, -alpha, ply + 1, true);
      }
      this.path.length -= 2;
      pos.unmake();
      if (this.stop) return 0;
      if (score > bestScore) { bestScore = score; bestMove = m; }
      if (score > alpha) alpha = score;
      if (alpha >= beta) {
        if (quiet) {
          const k = ply * 2;
          if (this.killers[k] !== m) { this.killers[k + 1] = this.killers[k]; this.killers[k] = m; }
          this.history[pos.board[mFrom(m)] * 128 + mTo(m)] += depth * depth;
        }
        break;
      }
    }
    if (!legal) return inCheck ? -MATE + ply : 0;

    let store = bestScore;
    if (store > MATE - 200) store += ply; else if (store < -MATE + 200) store -= ply;
    this.ttKey[idx] = pos.hashHi;
    this.ttMove[idx] = bestMove;
    this.ttScore[idx] = store;
    this.ttDepth[idx] = depth;
    this.ttFlag[idx] = bestScore >= beta ? LOWER : bestScore > alphaOrig ? EXACT : UPPER;
    return bestScore;
  }

  quiesce(alpha, beta, ply) {
    const pos = this.pos;
    if (this.checkTime()) return 0;
    if (pos.variant && pos.goalReached()) return -MATE + ply;
    const stand = evaluate(pos, this.style, this.me);
    if (stand >= beta) return stand;
    if (stand > alpha) alpha = stand;
    if (ply > 60) return stand;
    const moves = this.ordered(pos.genMoves([], true), 0, ply);
    for (let i = 0; i < moves.length; i++) {
      const m = moves[i];
      if (!pos.make(m)) continue;
      const score = -this.quiesce(-beta, -alpha, ply + 1);
      pos.unmake();
      if (this.stop) return 0;
      if (score >= beta) return score;
      if (score > alpha) alpha = score;
    }
    return alpha;
  }

  hasPieces() {
    const b = this.pos.board, us = this.pos.side;
    for (let sq = 0; sq < 128; sq++) {
      if (sq & 0x88) { sq += 7; continue; }
      const p = b[sq];
      if (p && (p & BLACK) === us && (p & 7) !== PAWN && (p & 7) !== KING) return true;
    }
    return false;
  }

  ordered(moves, ttMove, ply) {
    const b = this.pos.board, k1 = this.killers[ply * 2], k2 = this.killers[ply * 2 + 1];
    const scores = new Int32Array(moves.length);
    for (let i = 0; i < moves.length; i++) {
      const m = moves[i];
      let s;
      if (m === ttMove) s = 1 << 30;
      else if (mFlags(m) & F_CAPTURE) s = (1 << 28) + VAL[b[mTo(m)] & 7 || PAWN] * 16 - VAL[b[mFrom(m)] & 7];
      else if (mPromo(m)) s = (1 << 27) + mPromo(m);
      else if (m === k1) s = 1 << 26;
      else if (m === k2) s = (1 << 26) - 1;
      else s = this.history[b[mFrom(m)] * 128 + mTo(m)];
      scores[i] = s;
    }
    // insertion sort: lists are short
    for (let i = 1; i < moves.length; i++) {
      const m = moves[i], s = scores[i];
      let j = i - 1;
      while (j >= 0 && scores[j] < s) { moves[j + 1] = moves[j]; scores[j + 1] = scores[j]; j--; }
      moves[j + 1] = m; scores[j + 1] = s;
    }
    return moves;
  }
}

function pickSoft(root, temperature) {
  const best = root[0].score;
  const w = root.map((r) => Math.exp((r.score - best) / temperature));
  let x = Math.random() * w.reduce((a, b) => a + b, 0);
  for (let i = 0; i < root.length; i++) if ((x -= w[i]) <= 0) return root[i];
  return root[0];
}

// Difficulty 1..10: low levels search shallow and pick "softly"; high levels think longer and play the best move.
// The levels as playing strength, for the player to choose by.
// shortcut: estimates from games against the levels next to each other, not a calibrated rating; upgrade by playing
// the levels against an engine of known strength.
export const LEVEL_ELO = [null, 400, 600, 800, 1000, 1200, 1400, 1600, 1800, 2000, 2200, 2400, 2600];
export const LEVELS = [
  null,
  { depth: 1, temperature: 220 },
  { depth: 1, temperature: 120 },
  { depth: 2, temperature: 80 },
  { depth: 2, temperature: 45 },
  { depth: 3, temperature: 30 },
  { depth: 4, temperature: 12 },
  { depth: 5, timeMs: 400 },
  { depth: 64, timeMs: 900 },
  { depth: 64, timeMs: 2000 },
  { depth: 64, timeMs: 4500 },
  { depth: 64, timeMs: 8000 }, // for experts: the same engine, longer thought
  { depth: 64, timeMs: 14000 },
];

export function levelOptions(level, fullmove) {
  const o = { ...LEVELS[level] };
  // A little variety in the opening for the strong levels.
  if (!o.temperature && fullmove <= 3) return { depth: 4, temperature: 10 };
  if (!o.timeMs) o.timeMs = 3000;
  return o;
}

export { Position, MATE };
