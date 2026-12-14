// Self-check for the chess engine: perft (move generation), SAN, draws, AI sanity. Run: npm test
import assert from 'node:assert/strict';
import { Position, toUci } from '../src/engine/chess.js';
import { Game } from '../src/engine/game.js';
import { Searcher, levelOptions, MATE } from '../src/engine/search.js';
import { winChance, formatEval, judge, moveAccuracy, accuracy, review } from '../src/engine/analysis.js';

function perft(pos, depth) {
  if (depth === 0) return 1;
  let n = 0;
  for (const m of pos.genMoves([])) {
    if (!pos.make(m)) continue;
    n += depth === 1 ? 1 : perft(pos, depth - 1);
    pos.unmake();
  }
  return n;
}

const cases = [
  ['rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1', [20, 400, 8902, 197281, 4865609]],
  ['r3k2r/p1ppqpb1/bn2pnp1/3PN3/1p2P3/2N2Q1p/PPPBBPPP/R3K2R w KQkq - 0 1', [48, 2039, 97862, 4085603]],
  ['8/2p5/3p4/KP5r/1R3p1k/8/4P1P1/8 w - - 0 1', [14, 191, 2812, 43238, 674624]],
  ['r3k2r/Pppp1ppp/1b3nbN/nP6/BBP1P3/q4N2/Pp1P2PP/R2Q1RK1 w kq - 0 1', [6, 264, 9467, 422333]],
  ['rnbq1k1r/pp1Pbppp/2p5/8/2B5/8/PPP1NnPP/RNBQK2R w KQ - 1 8', [44, 1486, 62379, 2103487]],
];
let t = Date.now();
for (const [fen, counts] of cases) {
  const pos = new Position(fen);
  const h = [pos.hashLo, pos.hashHi];
  counts.forEach((c, i) => assert.equal(perft(pos, i + 1), c, `perft ${fen} depth ${i + 1}`));
  assert.deepEqual([pos.hashLo, pos.hashHi], h, 'hash restored after perft');
  assert.equal(pos.fen(), fen, 'fen roundtrip');
}
console.log(`perft ok (${Date.now() - t} ms)`);

// Incremental hash equals from-scratch hash along a random game
{
  const pos = new Position();
  for (let i = 0; i < 300; i++) {
    const legal = pos.legalMoves();
    if (!legal.length) break;
    pos.make(legal[(i * 7919) % legal.length]);
    const { hashLo, hashHi } = pos;
    pos.computeHash();
    assert.deepEqual([pos.hashLo, pos.hashHi], [hashLo, hashHi], 'incremental hash at ply ' + i);
  }
  console.log('hash ok');
}

// SAN, castling, en passant, promotion, disambiguation
{
  const g = new Game();
  for (const u of ['e2e4', 'd7d5', 'e4d5', 'g8f6', 'f1b5', 'c7c6', 'd5c6', 'd8b6', 'c6b7', 'c8d7', 'b7a8q', 'b6b5'])
    g.play(u);
  assert.deepEqual(g.moves.map((m) => m.san),
    ['e4', 'd5', 'exd5', 'Nf6', 'Bb5+', 'c6', 'dxc6', 'Qb6', 'cxb7+', 'Bd7', 'bxa8=Q', 'Qxb5']);
  const c = new Game('r3k2r/8/8/8/8/8/8/R3K2R w KQkq - 0 1');
  assert.equal(c.play('e1g1').san, 'O-O');
  assert.equal(c.play('e8c8').san, 'O-O-O');
  assert.equal(c.pos.fen(), '2kr3r/8/8/8/8/8/8/R4RK1 w - - 2 2');
  const e = new Game('4k3/8/8/3pP3/8/8/8/4K3 w - d6 0 1');
  assert.equal(e.play('e5d6').san, 'exd6');
  assert.equal(e.pos.board[0x33], 0, 'ep pawn removed');
  const d = new Game('4k3/8/8/8/8/8/4K3/R6R w - - 0 1');
  assert.equal(d.pos.san(d.pos.moveFromUci('a1d1')), 'Rad1');
  const r = new Game('4k3/8/8/R7/8/8/8/R3K3 w - - 0 1');
  assert.equal(r.pos.san(r.pos.moveFromUci('a1a3')), 'R1a3');
  console.log('san ok');
}

// Results
{
  const m = new Game();
  for (const u of ['f2f3', 'e7e5', 'g2g4', 'd8h4']) m.play(u);
  assert.deepEqual(m.result, { result: '0-1', reason: 'checkmate' });
  assert.equal(m.moves.at(-1).san, 'Qh4#');
  const s = new Game('7k/5Q2/8/8/8/8/8/K7 w - - 0 1');
  s.play('f7f6'); assert.equal(s.result, null);
  const st = new Game('7k/8/6Q1/8/8/8/8/K7 w - - 0 1');
  st.play('g6f7'); assert.deepEqual(st.result, { result: '1/2-1/2', reason: 'stalemate' });
  const rep = new Game();
  for (const u of ['g1f3', 'g8f6', 'f3g1', 'f6g8', 'g1f3', 'g8f6', 'f3g1']) rep.play(u);
  assert.equal(rep.result, null);
  rep.play('f6g8');
  assert.deepEqual(rep.result, { result: '1/2-1/2', reason: 'repetition' });
  const ins = new Game('4k3/8/8/8/8/8/3p4/4K3 w - - 0 1');
  ins.play('e1d2'); assert.deepEqual(ins.result, { result: '1/2-1/2', reason: 'insufficient' });
  const u = new Game(); u.play('e2e4'); u.undo();
  assert.equal(u.pos.fen(), new Position().fen());
  assert.ok(new Game(undefined, ['e2e4', 'e7e5']).pgn().includes('1. e4 e5 *'));
  console.log('results ok');
}

// AI: finds mate in 1 / wins a hanging queen, every level returns a legal move quickly
{
  const s = new Searcher();
  const mate = new Position('6k1/5ppp/8/8/8/8/8/R5K1 w - - 0 1');
  assert.equal(toUci(s.search(mate, { depth: 4 }).move), 'a1a8');
  const hang = new Position('4k3/8/8/3q4/8/8/8/3RK3 w - - 0 1');
  assert.equal(toUci(s.search(hang, { depth: 3 }).move), 'd1d5');
  const mate2 = new Position('r1bqkb1r/pppp1ppp/2n2n2/4p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR w KQkq - 4 4');
  assert.equal(toUci(s.search(mate2, { timeMs: 500 }).move), 'h5f7');
  for (let lv = 1; lv <= 10; lv++) {
    const pos = new Position('r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq - 2 3');
    t = Date.now();
    const r = s.search(pos, levelOptions(lv, 10));
    assert.ok(pos.legalMoves().includes(r.move), 'legal move level ' + lv);
    console.log(`level ${lv}: ${toUci(r.move)} score ${r.score} depth ${r.depth} nodes ${r.nodes} ${Date.now() - t} ms`);
  }
}
// Game review maths (lichess formulas)
{
  assert.equal(winChance(0), 0);
  assert.ok(Math.abs(winChance(300) + winChance(-300)) < 1e-12 && winChance(300) > 0.5 && winChance(300) < 0.55, 'win chance curve');
  assert.equal(winChance(MATE - 3), winChance(1000), 'a mate counts as ten pawns');
  assert.equal(formatEval(140), '+1.4');
  assert.equal(formatEval(-30), '−0.3');
  assert.equal(formatEval(4), '0.0');
  assert.equal(formatEval(MATE - 5), '#3');
  assert.equal(formatEval(-(MATE - 2)), '#−1');
  assert.equal(formatEval(MATE), '1–0', 'mate on the board');
  assert.equal(judge(0, -20, true), null);
  assert.equal(judge(0, -60, true), 'inaccuracy');
  assert.equal(judge(0, 60, false), 'inaccuracy', 'black loses when white gains');
  assert.equal(judge(0, -150, true), 'mistake');
  assert.equal(judge(300, -400, true), 'blunder');
  assert.equal(judge(300, MATE - 4, true), null, 'finding a mate is no error');
  assert.equal(moveAccuracy(50, 50), 100);
  assert.ok(moveAccuracy(60, 40) < 50 && moveAccuracy(60, 40) > 40, 'a 20 % drop costs about half');
  const calm = Array.from({ length: 41 }, (_, i) => (i % 2 ? 20 : 30));
  const [w, b] = accuracy(calm);
  assert.ok(w > 96 && b > 96, `steady game is accurate (${w} / ${b})`);
  const blunder = [...calm.slice(0, 21), ...Array(20).fill(-900)]; // white's 11th move drops nine pawns
  const [w2, b2] = accuracy(blunder);
  assert.ok(w2 < w - 5 && b2 >= b, `one blunder costs white, not black (${w2} / ${b2})`);
  const r = review([20, 30, -400, -380], ['e2e4', 'e7e5', 'g1f3'], ['e2e4', 'e7e5', 'f2f3']);
  assert.deepEqual(r.judgements, [null, null, null]);
  assert.deepEqual(r.best, [true, true, false]);
  const r2 = review([20, 30, 20, -500], ['e2e4', 'e7e5', 'g1f3'], ['e2e4', 'e7e5', 'g2g4']);
  assert.equal(r2.judgements[2], 'blunder');
  assert.equal(r2.counts[0].blunder, 1);
  const r3 = review([20, 30, 20, -500], ['e2e4', 'e7e5', 'g2g4'], ['e2e4', 'e7e5', 'g2g4']);
  assert.equal(r3.judgements[2], null, "the engine's own move is no error, whatever the next search says");
  assert.equal(r3.acc[0], accuracy([20, 30, 20, 20])[0], 'nor does it cost accuracy');
  console.log('review ok', JSON.stringify({ calm: [w, b], blunder: [w2, b2] }));
}
console.log('ALL TESTS PASSED');
