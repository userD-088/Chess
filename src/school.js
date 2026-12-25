// The chess school: small tasks for beginners on the board, in the order the rules booklet explains the game. Only the
// player moves, white; in the last lessons Black may have made one move before.
import { Game } from './engine/game.js';
import { WHITE, BLACK, PAWN, KING, F_CASTLE, F_EP, mFrom, mTo, toUci, sqFromName } from './engine/chess.js';

// Each lesson: what its tasks ask for (goal), where the booklet explains it (book, the number of the heading, the same in
// every language) and its tasks: the men (as in a FEN: capitals are white), then for goals of several moves the squares
// with stars and the fewest moves it takes. Two goals take several moves: 'stars' (stand on every star once) and 'take'
// (take every black man, which stay where they are); all others one move.
export const LESSONS = [
  { id: 'rook', goal: 'stars', book: ['rules', 4], tasks: [
    ['Re2', 'e7', 1], ['Rb2', 'b6 g6', 2], ['Rd5', 'd2 g2 g7', 3], ['Rc3 Pc5', 'c7 h7', 3], ['Ra1 Rh8 Pa4 Pf8', 'a3 f3 h1 b1', 4]] },
  { id: 'bishop', goal: 'stars', book: ['rules', 4], tasks: [
    ['Bd2', 'g5', 1], ['Bc1', 'a3 f8', 2], ['Bf1', 'a6 c8 h3', 3], ['Bc1 Bf1', 'h6 a6 c8 f8', 4], ['Be4 Pd5', 'h7 b7', 4]] },
  { id: 'queen', goal: 'stars', book: ['rules', 4], tasks: [
    ['Qd1', 'd6 a3', 2], ['Qe4', 'b7 b2 g2', 3], ['Qh1', 'a8 a1 e5 e1', 4], ['Qd4 Pd5 Pe4 Pc3', 'd8 h4 a7', 4], ['Qa1', 'c3 c7 f4 h2 h8', 5]] },
  { id: 'king', goal: 'stars', book: ['rules', 4], tasks: [
    ['Ke2', 'e3 f4', 2], ['Kd4', 'c5 d6 e5', 3], ['Kb2 nd4', 'd3 e4', 3], ['Kf2 rd8 pe4', 'e3 e5 f6', 4]] },
  { id: 'knight', goal: 'stars', book: ['rules', 4], tasks: [
    ['Nb1', 'c3', 1], ['Ng1', 'f3 d4', 2], ['Nd4 Pc3 Pc4 Pc5 Pd3 Pd5 Pe3 Pe4 Pe5', 'e6 g5', 2], ['Na1', 'b3 d4 f5', 3], ['Ne4', 'e5', 3], ['Nb1', 'c3 e4 g5 f7 h8', 5]] },
  { id: 'pawn', goal: 'stars', book: ['rules', 4], tasks: [
    ['Pe2', 'e4', 1], ['Pd2', 'd3 d4', 2], ['Pe4 pd5', 'd5 d6', 2], ['Pb2 pc5 nd6', 'b4 d6', 3], ['Pg5 ph7', 'g8', 3]] },
  { id: 'take', goal: 'take', book: ['rules', 2], tasks: [
    ['Rd2 pd6', '', 1], ['Bc1 pg5 nd8', '', 2], ['Nc3 pd5 pf6 rg8', '', 3], ['Qd4 pd7 ba4 nh4', '', 3], ['Rb1 Bf1 pb7 na6 pf7 bh3', '', 5]] },
  { id: 'best', goal: 'best', book: ['basics', 11], tasks: [
    ['Rd4 Kg1 kg8 pd7 nh4 pa4'], ['Qd1 Kg1 kh8 rd7 na4 pg4 pa5'], ['Bd4 Kg1 kh7 qa7 rh8 pg7'], ['Nd4 Kg1 kh8 rb5 pf5 bc6 pe6'], ['Rd3 Kg1 kg8 qh3 nd7 pg4 bd8']] },
  { id: 'check', goal: 'check', book: ['rules', 10], tasks: [
    ['Ra1 Kg1 ke8'], ['Bf1 Kg1 ke8 pe7 pf7'], ['Nd5 Kg1 kg8 pf7 pg7 ph7'], ['Pd5 Ke1 ke7'], ['Re1 Be4 Kg1 ke8 pf7']] },
  { id: 'safe', goal: 'safe', book: ['rules', 10], tasks: [
    ['Ke1 re8 pd3 pf3'], ['Kg1 Pf2 Pg2 Ph2 Rb4 ra1 kg8'], ['Kh1 Pg2 Ph2 Bd3 rf1 kg8'], ['Kh1 Rg1 Pg2 Ph2 Bd4 nf2 kg8']] },
  { id: 'mate', goal: 'mate', book: ['rules', 11], tasks: [
    ['Ra1 Kg1 kg8 pf7 pg7 ph7'], ['Rb7 Ra1 Kg1 ke8'], ['Qh5 Bc4 Ke1 ke8 qd8 bf8 rh8 pd7 pe5 pf7 pg7 nc6 nf6'], ['Qb7 Kf6 kh8'], ['Ng5 Kg1 kh8 rg8 pg7 ph7'], ['Rh1 Be5 Kc1 kg8 rf8 pf7 pg6']] },
  { id: 'castle', goal: 'castle', book: ['rules', 6], tasks: [
    ['Ke1 Rh1 Pf2 Pg2 Ph2 ke8', 'K'], ['Ke1 Ra1 Pa2 Pb2 Pc2 ke8', 'Q'], ['Ke1 Ra1 Rh1 Pa2 Pb2 Pc2 Ph2 ke8 bc4', 'KQ'], ['Ke1 Ra1 Rh1 Pa2 Pb2 Pf2 Pg2 Ph2 kg8 rd8', 'KQ']] },
  { id: 'ep', goal: 'ep', book: ['rules', 7], tasks: [
    ['Pe5 Ke1 ke8 pd7 pf6', 'd7d5'], ['Pg5 Kg1 kg8 ph7 pf7', 'f7f5'], ['Pb5 Pd5 Kg1 kg8 pa5 pc7 pe5', 'c7c5']] },
  { id: 'promo', goal: 'promo', book: ['rules', 8], tasks: [
    ['Pb7 Kg1 kh7'], ['Pg7 Kc1 kf7 rh8 rg8'], ['Pf7 Kg1 kh7 ph6 pg7 bg8 rh8', '', 'mate']] },
  { id: 'stale', goal: 'mate', book: ['rules', 12], tasks: [
    ['Qe7 Kg6 kh8'], ['Qc5 Kb6 ka8'], ['Rh7 Kb6 ka8'], ['Qg4 Kf3 kh1']] },
];

// "Ra1 Pb2 ke8" as a FEN; White moves first, unless Black has a move to make before (`first`: White or Black).
function placed(men, first, castling) {
  const at = Object.fromEntries(men.split(' ').map((m) => [m.slice(1), m[0]]));
  const rows = [8, 7, 6, 5, 4, 3, 2, 1].map((r) => [...'abcdefgh'].map((f) => at[f + r] ?? '1').join('').replace(/1+/g, (x) => x.length));
  return `${rows.join('/')} ${first} ${castling || '-'} - 0 1`;
}
const VALUE = [0, 1, 3, 3, 5, 9, 99];

// One task being played. A game in which White alone moves (after `before`, a move of Black's), mostly without kings.
export class Task extends Game {
  constructor({ id, goal, tasks }, k) {
    const [men, more = '', own] = tasks[k];
    super(placed(men, goal === 'ep' ? 'b' : 'w', goal === 'castle' && more));
    this.goal = typeof own === 'string' ? own : goal;
    this.stars = goal === 'stars' ? more.split(' ').map(sqFromName) : [];
    this.par = +own || 1;
    this.before = goal === 'ep' ? more : null;
    this.fixed = this.many && id !== 'pawn'; // pawns only stand in the way there
  }

  get many() { return this.goal === 'stars' || this.goal === 'take'; } // a goal of several moves
  detectResult() { return null; } // a task ends with its goal, not as a game does
  legalMoves() { const list = super.legalMoves(); return this.fixed ? list.filter((m) => (this.pos.board[mFrom(m)] & 7) !== PAWN) : list; }

  play(uci) {
    const rec = super.play(uci);
    this.stars = this.stars.filter((sq) => sq !== rec.to);
    if (this.many && !this.solved()) this.pos.makeNull(); // White's turn again
    return rec;
  }

  solved() {
    if (this.goal === 'stars') return !this.stars.length;
    if (this.goal === 'take') return !this.pos.board.some((p) => p & BLACK);
    return this.moves.length > (this.before ? 1 : 0); // a move that misses the goal is not played at all (right())
  }

  // Whether a move does what the task asks for.
  right(uci) {
    if (this.many || this.goal === 'safe') return true;
    const g = new Game(this.pos.fen(), [uci]), [m] = g.moves;
    if (this.goal === 'mate') return g.result?.reason === 'checkmate';
    if (this.goal === 'check') return g.inCheck();
    if (this.goal === 'castle') return !!(m.flags & F_CASTLE);
    if (this.goal === 'ep') return !!(m.flags & F_EP);
    if (this.goal === 'promo') return !!m.promo;
    return this.gain(uci) === Math.max(...this.legalMoves().map((x) => this.gain(toUci(x)))); // 'best'
  }

  // What a capture brings: the piece taken, less the one that takes if it can be taken back.
  gain(uci) {
    const g = new Game(this.pos.fen(), [uci]), [m] = g.moves;
    return VALUE[m.captured & 7] - (g.pos.attacked(m.to, BLACK) ? VALUE[m.piece & 7] : 0);
  }

  // The shortest way to the goal from here, as UCI moves; null when there is none (a pawn that ran past its star).
  solve() {
    if (!this.many) { const m = this.legalMoves().find((x) => this.right(toUci(x))); return m ? [toUci(m)] : null; }
    const pos = this.pos, left = (stars) => (this.goal === 'stars' ? stars.length : pos.board.some((p) => p & BLACK)), seen = new Set();
    const go = (m) => pos.make(m) && (pos.makeNull(), true), back = () => { pos.unmakeNull(); pos.unmake(); };
    for (let level = [{ path: [], stars: this.stars }]; level.length;) {
      const next = [];
      for (const { path, stars } of level) {
        path.forEach(go);
        for (const m of this.legalNow()) {
          go(m);
          const rest = stars.filter((sq) => sq !== mTo(m)), key = `${pos.hashLo} ${pos.hashHi} ${rest}`;
          const won = !left(rest);
          back();
          if (won) { path.forEach(back); return [...path, m].map(toUci); }
          if (!seen.has(key)) { seen.add(key); next.push({ path: [...path, m], stars: rest }); }
        }
        path.forEach(back);
      }
      level = next;
    }
    return null;
  }
  legalNow() { return this.pos.legalMoves().filter((m) => !this.fixed || (this.pos.board[mFrom(m)] & 7) !== PAWN); }
}
