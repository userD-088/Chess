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

// Castling rights bits: 1 = K, 2 = Q, 4 = k, 8 = q. Mask applied on any move touching a square.
const CASTLE_MASK = new Uint8Array(128).fill(15);
CASTLE_MASK[0x74] = 15 & ~3; // e1
CASTLE_MASK[0x77] = 15 & ~1; // h1
CASTLE_MASK[0x70] = 15 & ~2; // a1
CASTLE_MASK[0x04] = 15 & ~12; // e8
CASTLE_MASK[0x07] = 15 & ~4; // h8
CASTLE_MASK[0x00] = 15 & ~8; // a8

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

export class Position {
  constructor(fen = START_FEN) {
    this.board = new Int8Array(128);
    this.stack = []; // undo info
    this.kings = [0, 0];
    this.setFen(fen);
  }

  setFen(fen) {
    const [placement, side, castling, ep, half, full] = fen.trim().split(/\s+/);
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
    this.castling = (castling.includes('K') ? 1 : 0) | (castling.includes('Q') ? 2 : 0) |
      (castling.includes('k') ? 4 : 0) | (castling.includes('q') ? 8 : 0);
    this.ep = ep && ep !== '-' ? sqFromName(ep) : -1;
    this.halfmove = +half || 0;
    this.fullmove = +full || 1;
    this.stack.length = 0;
    this.computeHash();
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
    this.hashLo = lo; this.hashHi = hi;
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
    const c = this.castling;
    const cs = (c & 1 ? 'K' : '') + (c & 2 ? 'Q' : '') + (c & 4 ? 'k' : '') + (c & 8 ? 'q' : '') || '-';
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

  genCastles(from, out) {
    const b = this.board, us = this.side, them = us ^ BLACK;
    if (us === WHITE && from === 0x74) {
      if (this.castling & 1 && !b[0x75] && !b[0x76] && b[0x77] === (WHITE | ROOK) &&
        !this.attacked(0x74, them) && !this.attacked(0x75, them) && !this.attacked(0x76, them)) out.push(mk(0x74, 0x76, 0, F_CASTLE));
      if (this.castling & 2 && !b[0x73] && !b[0x72] && !b[0x71] && b[0x70] === (WHITE | ROOK) &&
        !this.attacked(0x74, them) && !this.attacked(0x73, them) && !this.attacked(0x72, them)) out.push(mk(0x74, 0x72, 0, F_CASTLE));
    } else if (us === BLACK && from === 0x04) {
      if (this.castling & 4 && !b[0x05] && !b[0x06] && b[0x07] === (BLACK | ROOK) &&
        !this.attacked(0x04, them) && !this.attacked(0x05, them) && !this.attacked(0x06, them)) out.push(mk(0x04, 0x06, 0, F_CASTLE));
      if (this.castling & 8 && !b[0x03] && !b[0x02] && !b[0x01] && b[0x00] === (BLACK | ROOK) &&
        !this.attacked(0x04, them) && !this.attacked(0x03, them) && !this.attacked(0x02, them)) out.push(mk(0x04, 0x02, 0, F_CASTLE));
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
    let captured = b[to], capSq = to;
    if (flags & F_EP) { capSq = to + (us === WHITE ? 16 : -16); captured = b[capSq]; }
    this.stack.push(m, captured, this.castling, this.ep, this.epHashed, this.halfmove, this.hashLo, this.hashHi);

    if (captured) { this.xorPiece(captured, capSq); b[capSq] = 0; }
    this.xorPiece(p, from);
    b[from] = 0;
    const placed = promo ? (us | promo) : p;
    b[to] = placed;
    this.xorPiece(placed, to);
    if ((p & 7) === KING) {
      this.kings[us ? 1 : 0] = to;
      if (flags & F_CASTLE) {
        const [rf, rt] = to === from + 2 ? [from + 3, from + 1] : [from - 4, from - 1];
        const r = b[rf];
        b[rf] = 0; this.xorPiece(r, rf);
        b[rt] = r; this.xorPiece(r, rt);
      }
    }
    this.hashLo ^= Z_CASTLE_LO[this.castling]; this.hashHi ^= Z_CASTLE_HI[this.castling];
    this.castling &= CASTLE_MASK[from] & CASTLE_MASK[to];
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
    return true;
  }

  unmake() {
    const s = this.stack, b = this.board;
    const hashHi = s.pop(), hashLo = s.pop(), halfmove = s.pop(), epHashed = s.pop(), ep = s.pop(), castling = s.pop(), captured = s.pop(), m = s.pop();
    const from = mFrom(m), to = mTo(m), flags = mFlags(m);
    this.side ^= BLACK;
    const us = this.side;
    if (us === BLACK) this.fullmove--;
    const placed = b[to];
    b[from] = mPromo(m) ? (us | PAWN) : placed;
    b[to] = 0;
    if (flags & F_EP) b[to + (us === WHITE ? 16 : -16)] = captured;
    else b[to] = captured;
    if ((placed & 7) === KING) {
      this.kings[us ? 1 : 0] = from;
      if (flags & F_CASTLE) {
        const [rf, rt] = to === from + 2 ? [from + 3, from + 1] : [from - 4, from - 1];
        b[rf] = b[rt]; b[rt] = 0;
      }
    }
    this.castling = castling; this.ep = ep; this.epHashed = epHashed; this.halfmove = halfmove;
    this.hashLo = hashLo; this.hashHi = hashHi;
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

  // Move from UCI text ("e2e4", "e7e8q"); null if illegal.
  moveFromUci(uci) {
    const from = sqFromName(uci.slice(0, 2)), to = sqFromName(uci.slice(2, 4));
    const promo = uci[4] ? PIECE_CHARS.indexOf(uci[4]) : 0;
    return this.legalMoves().find((m) => mFrom(m) === from && mTo(m) === to && mPromo(m) === promo) ?? null;
  }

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
    const minors = [];
    for (let sq = 0; sq < 128; sq++) {
      if (sq & 0x88) { sq += 7; continue; }
      const t = this.board[sq] & 7;
      if (!t || t === KING) continue;
      if (t === PAWN || t === ROOK || t === QUEEN) return false;
      minors.push({ t, light: ((sq >> 4) + (sq & 7)) & 1 });
    }
    if (minors.length <= 1) return true;
    // Only bishops, all on the same square colour.
    return minors.every((x) => x.t === BISHOP && x.light === minors[0].light);
  }
}

export const toUci = (m) => sqName(mFrom(m)) + sqName(mTo(m)) + (mPromo(m) ? PIECE_CHARS[mPromo(m)] : '');
export const pieceColor = (p) => p & BLACK;
export const pieceType = (p) => p & 7;
export const pieceChar = (p) => (p & BLACK ? PIECE_CHARS[p & 7] : PIECE_CHARS[p & 7].toUpperCase());
