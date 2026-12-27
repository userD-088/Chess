// Chess rules on a 0x88 board: move generation, make/unmake, SAN, FEN, game status.
// Used by the game (rules, notation) and by the AI search (same code, so they never disagree).

export const WHITE = 0, BLACK = 8;
export const PAWN = 1, KNIGHT = 2, BISHOP = 3, ROOK = 4, QUEEN = 5, KING = 6;
export const START_FEN = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1';

// move = from | to << 7 | promo << 14 | flags << 17
export const F_CAPTURE = 1, F_EP = 2, F_CASTLE = 4, F_DOUBLE = 8;
export const mFrom = (m) => m & 127;
export const mTo = (m) => (m >> 7) & 127;
export const mPromo = (m) => (m >> 14) & 7;
export const mFlags = (m) => m >> 17;
const mk = (from, to, promo, flags) => from | (to << 7) | (promo << 14) | (flags << 17);

export const sqName = (sq) => 'abcdefgh'[sq & 7] + (8 - (sq >> 4));
export const sqFromName = (s) => (8 - +s[1]) * 16 + (s.charCodeAt(0) - 97);
// 0x88 index <-> 0..63 index (a8 = 0, h1 = 63)
export const to64 = (sq) => (sq >> 4) * 8 + (sq & 7);
export const from64 = (i) => ((i >> 3) << 4) | (i & 7);

const N_DIRS = [-33, -31, -18, -14, 14, 18, 31, 33];
const B_DIRS = [-17, -15, 15, 17];
const R_DIRS = [-16, -1, 1, 16];
const K_DIRS = [-17, -16, -15, -1, 1, 15, 16, 17];
const PIECE_CHARS = ' pnbrqk';

// Castling rights bits: 1 = K, 2 = Q, 4 = k, 8 = q. A castle is encoded as the king taking its own rook (so Chess960
// castles are never ambiguous); the king still ends on the g- or c-file and the rook beside it on the f- or d-file.
export const castleSquares = (m) => {
  const from = mFrom(m), rank = from & 0x70, short = mTo(m) > from;
  return { kt: rank | (short ? 6 : 2), rt: rank | (short ? 5 : 3) };
};

// The squares the piece on sq may be sent to ahead of its side's turn (a premove), whatever stands in the way or on them by
// then: the move is checked against the position only once that turn has come. A king with a castling right may castle,
// onto its rook or its landing square.
export function premoveSquares(pos, sq) {
  const p = pos.board[sq], type = p & 7, black = p & BLACK, out = new Set();
  const step = (dirs) => { for (const d of dirs) if (!((sq + d) & 0x88)) out.add(sq + d); };
  if (type === PAWN) {
    const f = black ? 16 : -16;
    step([f - 1, f, f + 1]);
    if (sq >> 4 === (black ? 1 : 6)) out.add(sq + 2 * f);
  } else if (type === KNIGHT) step(N_DIRS);
  else if (type === KING) {
    step(K_DIRS);
    for (let i = black ? 2 : 0; i < (black ? 4 : 2); i++) {
      if (pos.castling & (1 << i)) out.add(pos.rookSq[i]).add(castleSquares(mk(sq, pos.rookSq[i], 0, 0)).kt);
    }
  } else {
    for (const d of type === BISHOP ? B_DIRS : type === ROOK ? R_DIRS : K_DIRS) for (let t = sq + d; !(t & 0x88); t += d) out.add(t);
  }
  out.delete(sq);
  return [...out];
}

// Zobrist keys as two 32-bit halves (no BigInt: it is slow in hot loops).
let seed = 0x9e3779b9;
const rnd = () => {
  seed ^= seed << 13; seed ^= seed >>> 17; seed ^= seed << 5;
  return seed | 0;
};
const Z_PIECE_LO = new Int32Array(16 * 128), Z_PIECE_HI = new Int32Array(16 * 128);
for (let i = 0; i < Z_PIECE_LO.length; i++) { Z_PIECE_LO[i] = rnd(); Z_PIECE_HI[i] = rnd(); }
const Z_CASTLE_LO = Int32Array.from({ length: 16 }, rnd), Z_CASTLE_HI = Int32Array.from({ length: 16 }, rnd);
const Z_EP_LO = Int32Array.from({ length: 8 }, rnd), Z_EP_HI = Int32Array.from({ length: 8 }, rnd);
const Z_SIDE_LO = rnd(), Z_SIDE_HI = rnd();
const Z_CHECKS_LO = Int32Array.from({ length: 16 }, (_, i) => (i ? rnd() : 0)), Z_CHECKS_HI = Int32Array.from({ length: 16 }, (_, i) => (i ? rnd() : 0));

// Variants with a goal of their own besides checkmate, named by a seventh field of the start position's FEN: 'hill', the
// king on one of the four centre squares wins; '3check', the third check wins. So the variant goes wherever a game's
// start position goes (archive, workers, replays).
export const VARIANTS = ['hill', '3check'];
export const ruleOf = (fen) => VARIANTS.find((v) => fen?.endsWith(' ' + v)); // the one a game with this start position has
export const HILL = [0x33, 0x34, 0x43, 0x44];

export class Position {
  constructor(fen = START_FEN) {
    this.board = new Int8Array(128);
    this.stack = []; // undo info
    this.checkStack = []; // in three-check: the checks given before each move
    this.kings = [-200, -200]; // a side without a king (the chess school): off the board, where nothing can attack it
    this.setFen(fen);
  }

  setFen(fen) {
    const [placement, side, castling, ep, half, full, variant] = fen.trim().split(/\s+/);
    this.variant = VARIANTS.includes(variant) ? variant : '';
    this.checks = 0; // three-check: the checks given by white, plus four times black's
    this.board.fill(0);
    let sq = 0;
    for (const ch of placement) {
      if (ch === '/') sq += 8;
      else if (ch >= '1' && ch <= '8') sq += +ch;
      else {
        const lower = ch.toLowerCase();
        const type = PIECE_CHARS.indexOf(lower);
        if (type < 1) throw new Error('Bad FEN: ' + fen);
        this.board[sq] = type | (ch === lower ? BLACK : WHITE);
        if (type === KING) this.kings[ch === lower ? 1 : 0] = sq;
        sq++;
      }
    }
    this.side = side === 'b' ? BLACK : WHITE;
    this.readCastling(castling || '-');
    this.ep = ep && ep !== '-' ? sqFromName(ep) : -1;
    this.halfmove = +half || 0;
    this.fullmove = +full || 1;
    this.stack.length = this.checkStack.length = 0;
    this.computeHash();
  }

  // KQkq (the outermost rook on that side, as in X-FEN) or Shredder file letters (HAha) for Chess960 rooks.
  // Rights whose king or rook isn't there are dropped. rookSq: the castling rooks' squares [K, Q, k, q].
  readCastling(text) {
    this.castling = 0;
    this.rookSq = [0x77, 0x70, 0x07, 0x00];
    for (const ch of text) {
      const black = ch !== ch.toUpperCase(), rook = (black ? BLACK : WHITE) | ROOK, rank = black ? 0 : 0x70;
      const k = this.kings[black ? 1 : 0], u = ch.toUpperCase();
      if (this.board[k] !== ((black ? BLACK : WHITE) | KING) || (k & 0x70) !== rank) continue;
      let rf = -1;
      if (u === 'K' || u === 'Q') {
        for (let s = k + (u === 'K' ? 1 : -1); !(s & 0x88); s += u === 'K' ? 1 : -1) if (this.board[s] === rook) rf = s;
      } else if (u >= 'A' && u <= 'H') rf = rank | (u.charCodeAt(0) - 65);
      if (rf < 0 || rf === k || this.board[rf] !== rook) continue;
      const i = (black ? 2 : 0) + (rf > k ? 0 : 1);
      this.castling |= 1 << i;
      this.rookSq[i] = rf;
    }
    // a move from or to a king's or castling rook's home square ends those rights
    this.cmask = new Uint8Array(128).fill(15);
    for (let i = 0; i < 4; i++) {
      if (!(this.castling & (1 << i))) continue;
      this.cmask[this.rookSq[i]] &= ~(1 << i);
      this.cmask[this.kings[i >> 1]] &= ~(3 << (i & 2));
    }
  }

  computeHash() {
    let lo = 0, hi = 0;
    for (let sq = 0; sq < 128; sq++) {
      if (sq & 0x88) { sq += 7; continue; }
      const p = this.board[sq];
      if (p) { lo ^= Z_PIECE_LO[p * 128 + sq]; hi ^= Z_PIECE_HI[p * 128 + sq]; }
    }
    lo ^= Z_CASTLE_LO[this.castling]; hi ^= Z_CASTLE_HI[this.castling];
    this.epHashed = this.ep >= 0 && this.epCapturable(this.ep, this.side);
    if (this.epHashed) { lo ^= Z_EP_LO[this.ep & 7]; hi ^= Z_EP_HI[this.ep & 7]; }
    if (this.side === BLACK) { lo ^= Z_SIDE_LO; hi ^= Z_SIDE_HI; }
    this.hashLo = lo ^ Z_CHECKS_LO[this.checks]; this.hashHi = hi ^ Z_CHECKS_HI[this.checks];
  }

  // shortcut: ep square counts for the hash only when an enemy pawn stands beside the pushed pawn (pins ignored); fine for repetition.
  epCapturable(ep, sideToMove) {
    const pawnSq = ep + (sideToMove === WHITE ? 16 : -16), capturer = sideToMove | PAWN;
    return (!((pawnSq - 1) & 0x88) && this.board[pawnSq - 1] === capturer) ||
      (!((pawnSq + 1) & 0x88) && this.board[pawnSq + 1] === capturer);
  }

  fen() {
    let s = '';
    for (let r = 0; r < 8; r++) {
      let empty = 0;
      for (let f = 0; f < 8; f++) {
        const p = this.board[r * 16 + f];
        if (!p) { empty++; continue; }
        if (empty) { s += empty; empty = 0; }
        const c = PIECE_CHARS[p & 7];
        s += p & BLACK ? c : c.toUpperCase();
      }
      if (empty) s += empty;
      if (r < 7) s += '/';
    }
    // KQkq when kings and rooks stand where they do in standard chess, otherwise the rooks' files (Shredder-FEN)
    const rights = [0, 1, 2, 3].filter((i) => this.castling & (1 << i));
    const std = rights.every((i) => (this.rookSq[i] & 7) === (i & 1 ? 0 : 7) && (this.kings[i >> 1] & 7) === 4);
    const cs = rights.map((i) => { const ch = std ? 'KQ'[i & 1] : 'ABCDEFGH'[this.rookSq[i] & 7]; return i < 2 ? ch : ch.toLowerCase(); }).join('') || '-';
    return `${s} ${this.side ? 'b' : 'w'} ${cs} ${this.ep >= 0 ? sqName(this.ep) : '-'} ${this.halfmove} ${this.fullmove}`;
  }

  // Is square attacked by pieces of color `by`?
  attacked(sq, by) {
    const b = this.board;
    // pawns
    if (by === WHITE) {
      let s = sq + 15; if (!(s & 0x88) && b[s] === (WHITE | PAWN)) return true;
      s = sq + 17; if (!(s & 0x88) && b[s] === (WHITE | PAWN)) return true;
    } else {
      let s = sq - 15; if (!(s & 0x88) && b[s] === (BLACK | PAWN)) return true;
      s = sq - 17; if (!(s & 0x88) && b[s] === (BLACK | PAWN)) return true;
    }
    for (let i = 0; i < 8; i++) {
      const s = sq + N_DIRS[i];
      if (!(s & 0x88) && b[s] === (by | KNIGHT)) return true;
    }
    for (let i = 0; i < 8; i++) {
      const s = sq + K_DIRS[i];
      if (!(s & 0x88) && b[s] === (by | KING)) return true;
    }
    for (let i = 0; i < 4; i++) {
      const d = B_DIRS[i];
      for (let s = sq + d; !(s & 0x88); s += d) {
        const p = b[s];
        if (p) { if (p === (by | BISHOP) || p === (by | QUEEN)) return true; break; }
      }
    }
    for (let i = 0; i < 4; i++) {
      const d = R_DIRS[i];
      for (let s = sq + d; !(s & 0x88); s += d) {
        const p = b[s];
        if (p) { if (p === (by | ROOK) || p === (by | QUEEN)) return true; break; }
      }
    }
    return false;
  }

  inCheck(color = this.side) {
    return this.attacked(this.kings[color ? 1 : 0], color ^ BLACK);
  }

  // Pseudo-legal moves appended to `out`. capturesOnly also yields queen promotions.
  genMoves(out, capturesOnly = false) {
    const b = this.board, us = this.side, them = us ^ BLACK;
    for (let from = 0; from < 128; from++) {
      if (from & 0x88) { from += 7; continue; }
      const p = b[from];
      if (!p || (p & BLACK) !== us) continue;
      const type = p & 7;
      if (type === PAWN) {
        const fwd = us === WHITE ? -16 : 16;
        const startRank = us === WHITE ? 6 : 1;
        const promoRank = us === WHITE ? 0 : 7;
        const to = from + fwd;
        if (!(to & 0x88) && !b[to]) {
          if ((to >> 4) === promoRank) {
            out.push(mk(from, to, QUEEN, 0));
            if (!capturesOnly) { out.push(mk(from, to, KNIGHT, 0), mk(from, to, ROOK, 0), mk(from, to, BISHOP, 0)); }
          } else if (!capturesOnly) {
            out.push(mk(from, to, 0, 0));
            const to2 = to + fwd;
            if ((from >> 4) === startRank && !b[to2]) out.push(mk(from, to2, 0, F_DOUBLE));
          }
        }
        for (const d of [fwd - 1, fwd + 1]) {
          const t = from + d;
          if (t & 0x88) continue;
          const q = b[t];
          if (q && (q & BLACK) === them) {
            if ((t >> 4) === promoRank) {
              out.push(mk(from, t, QUEEN, F_CAPTURE));
              if (!capturesOnly) out.push(mk(from, t, KNIGHT, F_CAPTURE), mk(from, t, ROOK, F_CAPTURE), mk(from, t, BISHOP, F_CAPTURE));
            } else out.push(mk(from, t, 0, F_CAPTURE));
          } else if (t === this.ep) out.push(mk(from, t, 0, F_CAPTURE | F_EP));
        }
      } else if (type === KNIGHT || type === KING) {
        const dirs = type === KNIGHT ? N_DIRS : K_DIRS;
        for (let i = 0; i < 8; i++) {
          const t = from + dirs[i];
          if (t & 0x88) continue;
          const q = b[t];
          if (!q) { if (!capturesOnly) out.push(mk(from, t, 0, 0)); }
          else if ((q & BLACK) === them) out.push(mk(from, t, 0, F_CAPTURE));
        }
        if (type === KING && !capturesOnly) this.genCastles(from, out);
      } else {
        const dirs = type === BISHOP ? B_DIRS : type === ROOK ? R_DIRS : K_DIRS;
        for (let i = 0; i < dirs.length; i++) {
          const d = dirs[i];
          for (let t = from + d; !(t & 0x88); t += d) {
            const q = b[t];
            if (!q) { if (!capturesOnly) out.push(mk(from, t, 0, 0)); continue; }
            if ((q & BLACK) === them) out.push(mk(from, t, 0, F_CAPTURE));
            break;
          }
        }
      }
    }
    return out;
  }

  // Castles of the king on `from`: the squares between king, rook and their targets are empty (but for those two) and
  // the king is not in check and crosses no attacked square (the landing square is checked by make()).
  genCastles(from, out) {
    const b = this.board, us = this.side, them = us ^ BLACK;
    for (let i = us ? 2 : 0, end = i + 2; i < end; i++) {
      if (!(this.castling & (1 << i))) continue;
      const rf = this.rookSq[i];
      if (b[rf] !== (us | ROOK)) continue;
      const { kt, rt } = castleSquares(mk(from, rf, 0, 0));
      let ok = true;
      for (let s = Math.min(from, rf, kt, rt), hi = Math.max(from, rf, kt, rt); s <= hi && ok; s++) if (b[s] && s !== from && s !== rf) ok = false;
      for (let s = from, d = Math.sign(kt - from); ok; s += d) { if (this.attacked(s, them)) ok = false; if (s === kt) break; }
      if (ok) out.push(mk(from, rf, 0, F_CASTLE));
    }
  }

  xorPiece(p, sq) {
    this.hashLo ^= Z_PIECE_LO[p * 128 + sq];
    this.hashHi ^= Z_PIECE_HI[p * 128 + sq];
  }

  // Makes a pseudo-legal move. Returns false (and undoes it) if it leaves own king in check.
  make(m) {
    const b = this.board, from = mFrom(m), to = mTo(m), flags = mFlags(m), promo = mPromo(m);
    const p = b[from], us = this.side;
    let captured = flags & F_CASTLE ? 0 : b[to], capSq = to;
    if (flags & F_EP) { capSq = to + (us === WHITE ? 16 : -16); captured = b[capSq]; }
    this.stack.push(m, captured, this.castling, this.ep, this.epHashed, this.halfmove, this.hashLo, this.hashHi);
    if (this.variant === '3check') this.checkStack.push(this.checks);

    if (flags & F_CASTLE) {
      // lift both, then set both: in Chess960 the king and the rook can land on each other's squares
      const { kt, rt } = castleSquares(m), r = b[to];
      b[from] = b[to] = 0;
      this.xorPiece(p, from); this.xorPiece(r, to);
      b[kt] = p; b[rt] = r;
      this.xorPiece(p, kt); this.xorPiece(r, rt);
      this.kings[us ? 1 : 0] = kt;
    } else {
      if (captured) { this.xorPiece(captured, capSq); b[capSq] = 0; }
      this.xorPiece(p, from);
      b[from] = 0;
      const placed = promo ? (us | promo) : p;
      b[to] = placed;
      this.xorPiece(placed, to);
      if ((p & 7) === KING) this.kings[us ? 1 : 0] = to;
    }
    this.hashLo ^= Z_CASTLE_LO[this.castling]; this.hashHi ^= Z_CASTLE_HI[this.castling];
    this.castling &= this.cmask[from] & this.cmask[to];
    this.hashLo ^= Z_CASTLE_LO[this.castling]; this.hashHi ^= Z_CASTLE_HI[this.castling];
    if (this.epHashed) { this.hashLo ^= Z_EP_LO[this.ep & 7]; this.hashHi ^= Z_EP_HI[this.ep & 7]; }
    this.ep = -1; this.epHashed = false;
    if (flags & F_DOUBLE) {
      this.ep = (from + to) >> 1;
      if (this.epCapturable(this.ep, us ^ BLACK)) {
        this.epHashed = true;
        this.hashLo ^= Z_EP_LO[this.ep & 7]; this.hashHi ^= Z_EP_HI[this.ep & 7];
      }
    }
    this.halfmove = (captured || (p & 7) === PAWN) ? 0 : this.halfmove + 1;
    if (us === BLACK) this.fullmove++;
    this.side = us ^ BLACK;
    this.hashLo ^= Z_SIDE_LO; this.hashHi ^= Z_SIDE_HI;

    if (this.attacked(this.kings[us ? 1 : 0], this.side)) { this.unmake(); return false; }
    if (this.variant === '3check' && this.inCheck()) {
      this.hashLo ^= Z_CHECKS_LO[this.checks]; this.hashHi ^= Z_CHECKS_HI[this.checks];
      this.checks += us ? 4 : 1;
      this.hashLo ^= Z_CHECKS_LO[this.checks]; this.hashHi ^= Z_CHECKS_HI[this.checks];
    }
    return true;
  }

  // the checks a side has given (three-check)
  checksBy(color) { return (color ? this.checks >> 2 : this.checks) & 3; }

  // In a variant: whether the side that has just moved has reached its goal, and so won.
  goalReached() {
    if (this.variant === 'hill') return HILL.includes(this.kings[this.side ? 0 : 1]);
    return this.variant === '3check' && this.checksBy(this.side ^ BLACK) === 3;
  }

  unmake() {
    const s = this.stack, b = this.board;
    const hashHi = s.pop(), hashLo = s.pop(), halfmove = s.pop(), epHashed = s.pop(), ep = s.pop(), castling = s.pop(), captured = s.pop(), m = s.pop();
    const from = mFrom(m), to = mTo(m), flags = mFlags(m);
    this.side ^= BLACK;
    const us = this.side;
    if (us === BLACK) this.fullmove--;
    if (flags & F_CASTLE) {
      const { kt, rt } = castleSquares(m), k = b[kt], r = b[rt];
      b[kt] = b[rt] = 0;
      b[from] = k; b[to] = r;
      this.kings[us ? 1 : 0] = from;
    } else {
      const placed = b[to];
      b[from] = mPromo(m) ? (us | PAWN) : placed;
      b[to] = 0;
      if (flags & F_EP) b[to + (us === WHITE ? 16 : -16)] = captured;
      else b[to] = captured;
      if ((placed & 7) === KING) this.kings[us ? 1 : 0] = from;
    }
    this.castling = castling; this.ep = ep; this.epHashed = epHashed; this.halfmove = halfmove;
    this.hashLo = hashLo; this.hashHi = hashHi;
    if (this.variant === '3check') this.checks = this.checkStack.pop();
  }

  // Null move for search (side to move passes).
  makeNull() {
    this.stack.push(0, 0, this.castling, this.ep, this.epHashed, this.halfmove, this.hashLo, this.hashHi);
    if (this.epHashed) { this.hashLo ^= Z_EP_LO[this.ep & 7]; this.hashHi ^= Z_EP_HI[this.ep & 7]; }
    this.ep = -1; this.epHashed = false;
    this.side ^= BLACK;
    this.hashLo ^= Z_SIDE_LO; this.hashHi ^= Z_SIDE_HI;
  }

  unmakeNull() {
    const s = this.stack;
    this.hashHi = s.pop(); this.hashLo = s.pop(); this.halfmove = s.pop(); this.epHashed = s.pop(); this.ep = s.pop(); this.castling = s.pop();
    s.pop(); s.pop();
    this.side ^= BLACK;
  }

  legalMoves() {
    const out = [];
    for (const m of this.genMoves([])) if (this.make(m)) { this.unmake(); out.push(m); }
    return out;
  }

  pieceAt(sq) { return this.board[sq]; }

  // Move from UCI text ("e2e4", "e7e8q", a castle as king takes rook "e1h1" or king to its square "e1g1"); null if illegal.
  moveFromUci(uci) { return findUci(this.legalMoves(), uci); }

  san(m, legal = this.legalMoves()) {
    const from = mFrom(m), to = mTo(m), flags = mFlags(m), p = this.board[from] & 7;
    let s;
    if (flags & F_CASTLE) s = to > from ? 'O-O' : 'O-O-O';
    else {
      s = '';
      if (p === PAWN) {
        if (flags & F_CAPTURE) s = sqName(from)[0] + 'x';
        s += sqName(to);
        if (mPromo(m)) s += '=' + 'PNBRQK'[mPromo(m) - 1];
      } else {
        s = 'PNBRQK'[p - 1];
        const rivals = legal.filter((o) => o !== m && mTo(o) === to && (this.board[mFrom(o)] & 7) === p);
        if (rivals.length) {
          const sameFile = rivals.some((o) => (mFrom(o) & 7) === (from & 7));
          const sameRank = rivals.some((o) => (mFrom(o) >> 4) === (from >> 4));
          if (!sameFile) s += sqName(from)[0];
          else if (!sameRank) s += sqName(from)[1];
          else s += sqName(from);
        }
        if (flags & F_CAPTURE) s += 'x';
        s += sqName(to);
      }
    }
    this.make(m);
    if (this.inCheck()) s += this.legalMoves().length ? '+' : '#';
    this.unmake();
    return s;
  }

  insufficientMaterial() {
    if (this.variant === 'hill') return false; // a bare king can still climb it
    const minors = [];
    for (let sq = 0; sq < 128; sq++) {
      if (sq & 0x88) { sq += 7; continue; }
      const t = this.board[sq] & 7;
      if (!t || t === KING) continue;
      if (t === PAWN || t === ROOK || t === QUEEN) return false;
      minors.push({ t, light: ((sq >> 4) + (sq & 7)) & 1 });
    }
    if (this.variant === '3check') return !minors.length; // a lone minor piece can still give checks
    if (minors.length <= 1) return true;
    // Only bishops, all on the same square colour.
    return minors.every((x) => x.t === BISHOP && x.light === minors[0].light);
  }
}

export const toUci = (m) => sqName(mFrom(m)) + sqName(mTo(m)) + (mPromo(m) ? PIECE_CHARS[mPromo(m)] : '');
// The legal move a UCI text names; a castle also by the king's own target square (older records, standard chess),
// unless a plain king move goes there.
export const findUci = (legal, uci) => legal.find((m) => toUci(m) === uci) ??
  legal.find((m) => mFlags(m) & F_CASTLE && sqName(mFrom(m)) === uci.slice(0, 2) && sqName(castleSquares(m).kt) === uci.slice(2, 4)) ?? null;

// Chess960 start position number n (0…959, 518 is the usual one) as FEN, by Scharnagl's numbering.
export function fen960(n) {
  const row = Array(8).fill(null), free = () => row.map((p, i) => (p ? -1 : i)).filter((i) => i >= 0);
  row[(n % 4) * 2 + 1] = 'b'; n = Math.floor(n / 4);
  row[(n % 4) * 2] = 'b'; n = Math.floor(n / 4);
  row[free()[n % 6]] = 'q'; n = Math.floor(n / 6);
  const [a, b] = [[0, 1], [0, 2], [0, 3], [0, 4], [1, 2], [1, 3], [1, 4], [2, 3], [2, 4], [3, 4]][n], f = free();
  row[f[a]] = row[f[b]] = 'n';
  const [r1, k, r2] = free();
  row[r1] = row[r2] = 'r'; row[k] = 'k';
  const back = row.join('');
  return `${back}/pppppppp/8/8/8/8/PPPPPPPP/${back.toUpperCase()} w KQkq - 0 1`;
}
// Why a FEN cannot start a game (an i18n key), or null when it can.
export function fenProblem(fen) {
  const f = String(fen).trim().split(/\s+/), rows = f[0].split('/');
  if (!/^[wb]$/.test(f[1] || '') || rows.length !== 8 ||
    rows.some((r) => !/^[pnbrqkPNBRQK1-8]+$/.test(r) || [...r].reduce((n, c) => n + (+c || 1), 0) !== 8)) return 'fenBad';
  const p = new Position(f.slice(0, 4).join(' ')), b = [...p.board];
  if (b.filter((x) => x === KING).length !== 1 || b.filter((x) => x === (KING | BLACK)).length !== 1) return 'fenKings';
  if (b.some((x, sq) => (x & 7) === PAWN && (sq >> 4 === 0 || sq >> 4 === 7))) return 'fenPawns';
  if (p.inCheck(p.side ^ BLACK)) return 'fenCheck';
  if (!p.legalMoves().length) return 'fenOver';
  return null;
}
export const pieceColor = (p) => p & BLACK;
export const pieceType = (p) => p & 7;
export const pieceChar = (p) => (p & BLACK ? PIECE_CHARS[p & 7] : PIECE_CHARS[p & 7].toUpperCase());
