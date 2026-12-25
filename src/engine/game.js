// A game record on top of Position: move list with SAN, undo, result detection, PGN.
import {
  Position, START_FEN, WHITE, KING, F_CAPTURE, F_EP, F_CASTLE,
  mFrom, mTo, mPromo, mFlags, toUci, findUci, castleSquares, sqName,
} from './chess.js';

export class Game {
  constructor(startFen = START_FEN, ucis = []) {
    this.startFen = startFen;
    this.pos = new Position(startFen);
    this.moves = []; // { uci, san, from, to, flags, promo, captured, capSq, rook: [from, to] | null } (to: where the piece lands)
    this.hashes = [this.pos.hashLo, this.pos.hashHi]; // every position so far, current last
    this.result = null; // { result: '1-0' | '0-1' | '1/2-1/2', reason }
    for (const u of ucis) this.play(u);
  }

  get turn() { return this.pos.side; }

  legalMoves() {
    if (this._legalHash !== this.pos.hashLo || this._legalLen !== this.moves.length) {
      this._legal = this.pos.legalMoves();
      this._legalHash = this.pos.hashLo;
      this._legalLen = this.moves.length;
    }
    return this._legal;
  }

  // Legal moves of the piece on square `from` (0x88), as move ints.
  movesFrom(from) { return this.legalMoves().filter((m) => mFrom(m) === from); }

  play(uci) {
    const m = findUci(this.legalMoves(), uci);
    if (!m) throw new Error('Illegal move ' + uci + ' in ' + this.pos.fen());
    const from = mFrom(m), to = mTo(m), flags = mFlags(m), castle = flags & F_CASTLE ? castleSquares(m) : null;
    const san = this.pos.san(m, this.legalMoves());
    const capSq = flags & F_EP ? to + (this.pos.side === WHITE ? 16 : -16) : to;
    const rec = {
      uci: toUci(m), san, from, to: castle ? castle.kt : to, flags, promo: mPromo(m),
      piece: this.pos.board[from],
      captured: flags & F_CAPTURE ? this.pos.board[capSq] : 0,
      capSq,
      rook: castle ? [to, castle.rt] : null,
    };
    this.pos.make(m);
    this.moves.push(rec);
    this.hashes.push(this.pos.hashLo, this.pos.hashHi);
    this.result = this.detectResult();
    return rec;
  }

  undo() {
    if (!this.moves.length) return null;
    this.pos.unmake();
    this.hashes.length -= 2;
    this.result = null;
    return this.moves.pop();
  }

  repetitions() {
    const h = this.hashes, lo = this.pos.hashLo, hi = this.pos.hashHi;
    let n = 0;
    for (let i = 0; i < h.length; i += 2) if (h[i] === lo && h[i + 1] === hi) n++;
    return n;
  }

  detectResult() {
    const pos = this.pos;
    if (pos.goalReached()) return { result: pos.side === WHITE ? '0-1' : '1-0', reason: pos.variant === 'hill' ? 'hill' : 'threeCheck' };
    if (!this.legalMoves().length) {
      if (pos.inCheck()) return { result: pos.side === WHITE ? '0-1' : '1-0', reason: 'checkmate' };
      return { result: '1/2-1/2', reason: 'stalemate' };
    }
    if (pos.insufficientMaterial()) return { result: '1/2-1/2', reason: 'insufficient' };
    if (pos.halfmove >= 100) return { result: '1/2-1/2', reason: 'fifty' };
    if (this.repetitions() >= 3) return { result: '1/2-1/2', reason: 'repetition' };
    return null;
  }

  // Game ended outside the board (resignation, time, agreement).
  finish(result, reason) { this.result = { result, reason }; }

  inCheck() { return this.pos.inCheck(); }
  kingSquare(color) { return this.pos.kings[color ? 1 : 0]; }
  hasMatingMaterial(color) {
    // used for "flag fall vs. lone king" draws
    if (this.pos.variant === 'hill') return true;
    const b = this.pos.board;
    for (let sq = 0; sq < 128; sq++) {
      if (sq & 0x88) { sq += 7; continue; }
      const p = b[sq];
      if (p && (p & 8) === color && (p & 7) !== KING) return true;
    }
    return false;
  }

  ucis() { return this.moves.map((m) => m.uci); }

  pgn(tags = {}) {
    const result = this.result ? this.result.result : '*';
    const head = { Event: 'Marble Chess', Site: 'Local', ...tags, Result: result };
    const fen = this.startFen.split(' ').slice(0, 6).join(' '); // the variant is the caller's tag
    if (fen !== START_FEN) { head.SetUp = '1'; head.FEN = fen; }
    let out = Object.entries(head).map(([k, v]) => `[${k} "${String(v).replace(/"/g, "'")}"]`).join('\n') + '\n\n';
    const start = new Position(this.startFen);
    let n = start.fullmove, black = start.side !== WHITE, line = '';
    this.moves.forEach((m, i) => {
      if (!black) line += `${n}. `;
      else if (i === 0) line += `${n}... `;
      line += m.san + ' ';
      if (black) n++;
      black = !black;
    });
    return out + (line + result).replace(/(.{1,78})(\s|$)/g, '$1\n').trim() + '\n';
  }
}

export { sqName };
