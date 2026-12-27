// Self-check for the chess engine: perft (move generation), SAN, draws, AI sanity. Run: npm test
import assert from 'node:assert/strict';
import { Position, toUci, fen960, fenProblem, START_FEN, WHITE, BLACK, premoveSquares, sqName, sqFromName, ruleOf } from '../src/engine/chess.js';
import { Game } from '../src/engine/game.js';
import { Searcher, levelOptions, evaluate, STYLES, MATE } from '../src/engine/search.js';
import { winChance, formatEval, judge, moveAccuracy, accuracy, review, grade, materialAfter, hangingSquares, motifOf, phaseOf, endingOf, eloFor } from '../src/engine/analysis.js';
import { openingOf } from '../src/openings.js';
import { parsePgn, sanMove, typedMove } from '../src/pgn.js';
import { moveWords, PHRASES, VOICES } from '../src/voice.js';
import { LANGS } from '../src/i18n.js';
import { gameStats, ratingCurve } from '../src/stats.js';
import { parseTactics, dailyPuzzle, nextPuzzle, ratePuzzle } from '../src/tactics.js';
import { puzzles, difficulty, resultSign, logTries } from '../src/training.js';
import { parse, diagram, playedGame, citedLine, boardPos } from '../src/book/markup.js';
import { GAMES } from '../src/book/games.js';
import { newCode, showCode, readCode, cleanName, cleanChat, keysOf, seal, unseal, nostrEvent, parseMessage, config, CODE_LENGTH, ecdhPair, sessionOf, relayLink, Link, diagnose, netReport, patienceOf,
  parseCall, keepsWord, codeBetween, genuine, openGames, offerGame, takeGame, PROTOCOL } from '../src/online.js';
import { schnorr } from '@noble/secp256k1';
import bookDe from '../src/book/de.js';
import bookEn from '../src/book/en.js';
import bookFr from '../src/book/fr.js';
import bookEs from '../src/book/es.js';
import bookIt from '../src/book/it.js';
import bookPt from '../src/book/pt.js';
import bookPl from '../src/book/pl.js';
import bookTr from '../src/book/tr.js';
import bookRu from '../src/book/ru.js';
import bookNl from '../src/book/nl.js';
import { BOOKS } from '../src/book/shelf.js';
import { readFileSync } from 'node:fs';
import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { Stockfish, readInfo } from '../src/stockfish.js';
import { LESSONS, Task } from '../src/school.js';
import { AMBIENCES } from '../src/sound.js';
import { lattice } from '../src/three/designs.js';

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
  // Chess960 (Shredder-FEN castling)
  ['bqnb1rkr/pp3ppp/3ppn2/2p5/5P2/P2P4/NPP1P1PP/BQ1BNRKR w HFhf - 2 9', [21, 528, 12189, 326672]],
  ['2nnrbkr/p1qppppp/8/1ppb4/6PP/3PP3/PPP2P2/BQNNRBKR w HEhe - 1 9', [21, 807, 18002, 667366]],
  ['b1q1rrkb/pppppppp/3nn3/8/P7/1PPP4/4PPPP/BQNNRKRB w GEe - 3 9', [20, 479, 10471, 273318]],
  ['qbbnnrkr/2pp2pp/p7/1p2pp2/8/P3PP2/1PPP1KPP/QBBNNR1R w hf - 0 9', [22, 593, 13440, 382958]],
  ['1nbbnrkr/p1p1ppp1/3p4/1p3P1p/3Pq2P/8/PPP1P1P1/QNBBNRKR w HFhf - 0 9', [28, 1120, 31058, 1171749]],
  ['qnbnr1kr/ppp1b1pp/4p3/3p1p2/8/2NPP3/PPP1BPPP/QNB1R1KR w HEhe - 1 9', [29, 899, 26578, 824055]],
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

// Premoves: every square the piece's way of moving reaches, through and onto any piece; castling while the right lasts
{
  const pre = (fen, sq) => premoveSquares(new Position(fen), sqFromName(sq)).map(sqName).sort().join(' ');
  assert.equal(pre(START_FEN, 'e2'), 'd3 e3 e4 f3');
  assert.equal(pre(START_FEN, 'b1'), 'a3 c3 d2');
  assert.equal(pre(START_FEN, 'a1'), 'a2 a3 a4 a5 a6 a7 a8 b1 c1 d1 e1 f1 g1 h1');
  assert.equal(pre(START_FEN, 'e1'), 'a1 c1 d1 d2 e2 f1 f2 g1 h1');
  assert.equal(pre('4k2r/8/8/8/8/8/8/R3K3 b k - 0 1', 'e8'), 'd7 d8 e7 f7 f8 g8 h8');
  assert.equal(pre('4k3/8/8/8/8/8/p7/4K3 b - - 0 1', 'a2'), 'a1 b1');
  assert.equal(pre('4k3/8/8/8/8/8/8/1B2K3 w - - 0 1', 'b1'), 'a2 c2 d3 e4 f5 g6 h7');
  console.log('premoves ok');
}

// Chess960: start positions, castling onto the rook's square, king and rook swapping, legacy king-target castles
{
  assert.equal(fen960(518), START_FEN);
  assert.equal(fen960(0).split(' ')[0], 'bbqnnrkr/pppppppp/8/8/8/8/PPPPPPPP/BBQNNRKR');
  const seen = new Set();
  for (let n = 0; n < 960; n++) {
    const f = fen960(n), row = f.split('/')[0];
    seen.add(row);
    const k = row.indexOf('k'), r = [row.indexOf('r'), row.lastIndexOf('r')], b = [row.indexOf('b'), row.lastIndexOf('b')];
    assert.ok(r[0] < k && k < r[1] && (b[0] + b[1]) % 2 === 1, 'valid 960 row ' + row);
    assert.equal(new Position(f).legalMoves().length >= 18, true);
  }
  assert.equal(seen.size, 960, 'all 960 rows differ');
  // king f1, rook g1: short castling swaps them
  const g = new Game('rk5r/8/8/8/8/8/8/R4KR1 w GAha - 0 1');
  const short = g.legalMoves().find((m) => toUci(m) === 'f1g1');
  assert.ok(short, 'castle as king takes rook');
  const rec = g.play('f1g1');
  assert.deepEqual([rec.san, rec.to, rec.rook], ['O-O', 0x76, [0x76, 0x75]]);
  assert.equal(g.pos.fen(), 'rk5r/8/8/8/8/8/8/R4RK1 b ha - 1 1');
  // black king b8, rook a8: long castling takes the king to c8 and the rook to d8
  const rec2 = g.play('b8a8');
  assert.deepEqual([rec2.san, rec2.to, rec2.rook], ['O-O-O', 0x02, [0x00, 0x03]]);
  assert.equal(g.pos.fen(), '2kr3r/8/8/8/8/8/8/R4RK1 w - - 2 2');
  g.undo(); g.undo();
  assert.equal(g.pos.fen(), 'rk5r/8/8/8/8/8/8/R4KR1 w GAha - 0 1', 'undo restores both castles');
  assert.ok(!new Game('rk4r1/8/8/8/8/8/8/R4KR1 w GA - 0 1').legalMoves().some((m) => toUci(m) === 'f1g1'), 'no castling onto an attacked square');
  // a king already on its castling square: only the rook moves
  const c = new Game('4k3/8/8/8/8/8/8/R1K5 w A - 0 1');
  const r3 = c.play('c1a1');
  assert.deepEqual([r3.san, r3.to, r3.rook], ['O-O-O', 0x72, [0x70, 0x73]]);
  // standard records still play: e1g1 is the short castle
  const old = new Game(START_FEN, ['e2e4', 'e7e5', 'g1f3', 'b8c6', 'f1c4', 'f8c5', 'e1g1']);
  assert.deepEqual([old.moves.at(-1).san, old.moves.at(-1).uci], ['O-O', 'e1h1']);
  // castling through an attacked square is refused, onto a square shielded only by the castling rook too
  assert.ok(!new Game('1k2r3/8/8/8/8/8/8/1K1R4 w D - 0 1').legalMoves().some((m) => toUci(m) === 'b1d1'), 'the king may not cross e1');
  assert.ok(!new Game('4k3/8/8/8/8/8/8/rR1K4 w B - 0 1').legalMoves().some((m) => toUci(m) === 'd1b1'), 'nor land where only its rook shielded it');
  assert.ok(new Game('4k3/8/8/8/8/8/8/1R1K4 w B - 0 1').legalMoves().some((m) => toUci(m) === 'd1b1'), 'without the attacker it may');
  console.log('chess960 ok');
}

// a position from the editor must be playable
{
  const bad = {
    'nonsense': 'fenBad', '8/8/8/8/8/8/8/8': 'fenBad', '9/8/8/8/8/8/8/K6k w - - 0 1': 'fenBad', 'k7/8/8/8/8/8/8/K7 x - - 0 1': 'fenBad',
    'k7/8/8/8/8/8/8/7 w - - 0 1': 'fenBad', '8/8/8/8/8/8/8/K7 w - - 0 1': 'fenKings', 'kk6/8/8/8/8/8/8/K7 w - - 0 1': 'fenKings',
    'k6P/8/8/8/8/8/8/K7 w - - 0 1': 'fenPawns', 'k7/8/8/8/8/8/8/K6p b - - 0 1': 'fenPawns',
    '4k3/4Q3/8/8/8/8/8/4K3 w - - 0 1': 'fenCheck', '4k3/4Q3/4K3/8/8/8/8/8 b - - 0 1': 'fenOver', 'k7/2Q5/1K6/8/8/8/8/8 b - - 0 1': 'fenOver',
  };
  for (const [fen, why] of Object.entries(bad)) assert.equal(fenProblem(fen), why, fen);
  for (const fen of [START_FEN, fen960(0), '4k3/8/8/8/8/8/8/4K3 b - - 0 1', '4k3/4Q3/8/8/8/8/8/4K3 b - - 0 1', '4k3/8/8/8/8/8/8/4K3 w'])
    assert.equal(fenProblem(fen), null, fen);
  console.log('fen check ok');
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

// Variants, named by a seventh field of the start FEN: king of the hill and three-check
{
  const hill = new Game(START_FEN + ' hill', ['e2e4', 'a7a6', 'e1e2', 'a6a5', 'e2e3', 'a5a4']);
  assert.equal(hill.result, null);
  hill.play('e3d4');
  assert.deepEqual(hill.result, { result: '1-0', reason: 'hill' });
  hill.undo();
  assert.equal(hill.result, null);
  const three = new Game('4k3/8/8/8/8/8/8/R3K3 w - - 0 1 3check', ['a1a8', 'e8e7', 'a8a7', 'e7e6']);
  assert.deepEqual([three.pos.checksBy(WHITE), three.pos.checksBy(BLACK), three.result], [2, 0, null]);
  assert.ok(['a7a6', 'a7e7'].includes(toUci(new Searcher().search(three.pos, { depth: 2 }).move)), 'the computer gives the third check');
  three.play('a7a6');
  assert.deepEqual(three.result, { result: '1-0', reason: 'threeCheck' });
  const { hashLo, hashHi } = three.pos;
  three.pos.computeHash();
  assert.deepEqual([three.pos.hashLo, three.pos.hashHi], [hashLo, hashHi], 'the checks are part of the hash');
  three.undo();
  assert.equal(three.pos.checksBy(WHITE), 2);
  const climb = new Searcher().search(new Position('r3k3/8/8/8/8/4K3/8/8 w - - 0 1 hill'), { depth: 2 });
  assert.ok(['e3d4', 'e3e4'].includes(toUci(climb.move)) && climb.score > MATE - 100, 'and climbs the hill');
  const bare = (fen) => new Position(fen).insufficientMaterial();
  assert.deepEqual([bare('4k3/8/8/8/8/8/8/4K3 w - - 0 1 hill'), bare('4k3/8/8/8/8/8/8/4KN2 w - - 0 1 3check'), bare('4k3/8/8/8/8/8/8/4K3 w - - 0 1 3check')], [false, false, true]);
  assert.ok(!hill.pgn({ Variant: 'King of the Hill' }).includes('[FEN'), 'the usual start, with the variant as a tag');
  for (const [tag, field] of [['King of the Hill', 'hill'], ['Three-check', '3check']]) assert.equal(parsePgn(`[Variant "${tag}"]\n\n1. e4 e5 *`).games[0].fen, `${START_FEN} ${field}`);
  assert.deepEqual(['', ' hill', ' 3check', ' atomic'].map((x) => ruleOf(fen960(17) + x)), [undefined, 'hill', '3check', undefined], 'an extra rule goes with any start position');
  // online the variant goes with the start position, and nothing else does
  const setUp = (fen, start) => parseMessage(JSON.stringify({ t: 'game', fen, start, base: 0, inc: 0, you: 'w' }));
  assert.ok(setUp(START_FEN + ' hill', 'hill') && setUp(START_FEN, 'standard') && !setUp(START_FEN + ' atomic', 'custom'));
  console.log('variants ok');
}

// Blindfold chess: moves as the player types them, and as the voice says them
{
  const de = 'K D T L S'.split(' '), ru = 'Кр Ф Л С К'.split(' '), fr = 'R D T F C'.split(' '), typed = (fen, text, letters) => { const m = typedMove(new Position(fen), text, letters); return m && toUci(m); };
  for (const [text, uci] of [['Sf3', 'g1f3'], ['sf3', 'g1f3'], ['Nf3', 'g1f3'], ['g1f3', 'g1f3'], ['g1-f3', 'g1f3'], ['e4', 'e2e4'], ['Lc4', null], ['Quatsch', null], ['', null]]) assert.equal(typed(START_FEN, text, de), uci, text);
  assert.equal(typed(START_FEN, 'Кf3', ru), 'g1f3');
  const castle = 'r3k2r/8/8/8/8/8/8/R3K2R w KQkq - 0 1';
  assert.deepEqual(['0-0', 'o-o-o', 'Крf1', 'Кf1'].map((x) => typed(castle, x, ru)), ['e1h1', 'e1a1', 'e1f1', null], 'the king is Кр, the knight К');
  assert.equal(typed(castle, 'Rd1', fr), 'e1d1', 'in French R is the king, never the rook');
  const pawn = '3r3k/2P5/8/8/8/8/1B6/7K w - - 0 1';
  assert.deepEqual(['cxd8D', 'c8=S', 'c8D', 'c7c8', 'bxc3'].map((x) => typed(pawn, x, de)), ['c7d8q', 'c7c8n', 'c7c8q', 'c7c8q', null]);
  assert.deepEqual([moveWords('Nbxd2+', 'b1d2'), moveWords('exd8=Q#', 'e7d8q'), moveWords('O-O-O+', 'e1a1'), moveWords('e4', 'e2e4')], [['N', 'b1', 'xd2', '+'], ['e7', 'xd8', '=Q', '#'], ['O-O-O', '+'], ['e4']]);
  const files = JSON.parse(readFileSync(new URL('../public/voices/index.json', import.meta.url)));
  for (const l of LANGS) for (const v of VOICES) {
    const clips = files[`${l.code}-${v}`];
    assert.equal(clips?.length, PHRASES.length, `voice ${l.code}-${v}`);
    assert.ok(clips.every(([, seconds]) => seconds < 1.6), `voice ${l.code}-${v} babbles on`);
  }
  console.log('blindfold ok');
}

// Tactics puzzles: every one of the collection can be played, the rating and the choice of puzzles
{
  const list = parseTactics(readFileSync(new URL('../public/puzzles.csv', import.meta.url), 'utf8'));
  assert.ok(list.length > 4000 && new Set(list.map((p) => p.id)).size === list.length);
  for (const p of list) {
    assert.ok(p.rating >= 400 && p.rating < 2900 && p.ucis.length % 2 === 0, p.id); // the last move is the player's
    try { new Game(p.fen, p.ucis); } catch (e) { assert.fail(`puzzle ${p.id}: ${e.message}`); }
  }
  assert.ok(ratePuzzle(1200, 0, 1200, true) === 1240 && ratePuzzle(1200, 100, 1200, false) === 1190 && ratePuzzle(1200, 100, 2400, true) === 1220);
  assert.equal(dailyPuzzle(list, '2026-12-25'), dailyPuzzle(list, '2026-12-25'));
  assert.equal(new Set(Array.from({ length: 365 }, (_, i) => dailyPuzzle(list, new Date(Date.UTC(2027, 0, 1 + i)).toISOString().slice(0, 10)).id)).size, 365, 'another one every day of a year');
  const near = nextPuzzle(list, 1500, [list[0].id]);
  assert.ok(Math.abs(near.rating - 1500) < 60 && nextPuzzle([list[0]], 1500, [list[0].id]) === list[0]);
  console.log(`tactics ok ${list.length}`);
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
  // the expert levels (2400, 2600) think longer; every style still finds the mate
  assert.ok(levelOptions(12, 10).timeMs > levelOptions(11, 10).timeMs && levelOptions(11, 10).timeMs > levelOptions(10, 10).timeMs);
  for (const style of Object.keys(STYLES)) assert.equal(toUci(new Searcher().search(mate, { depth: 4, style }).move), 'a1a8', style);
  // the attacker likes its knight near the other king, the defender its pawns before its own, the endgame player trades
  const ev = (fen, style) => evaluate(new Position(fen), STYLES[style], WHITE) - evaluate(new Position(fen));
  // (with queens on: king safety and tropism count in the middlegame only)
  assert.ok(ev('3q2k1/5ppp/8/6N1/8/8/5PPP/3Q2K1 w - - 0 1', 'attacker') > ev('3q2k1/5ppp/8/8/8/8/N4PPP/3Q2K1 w - - 0 1', 'attacker'), 'tropism');
  assert.ok(ev('3q2k1/5ppp/8/8/8/8/5PPP/3Q2K1 w - - 0 1', 'defender') > ev('3q2k1/5ppp/8/8/8/8/PPP5/3Q2K1 w - - 0 1', 'defender'), 'pawn shield');
  assert.ok(ev('6k1/5ppp/8/8/8/8/5PPP/6K1 w - - 0 1', 'endgame') > ev('3q2k1/5ppp/8/8/8/8/5PPP/3Q2K1 w - - 0 1', 'endgame'), 'queens traded');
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
  assert.equal(formatEval(MATE), '1-0', 'mate on the board');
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
// move classes: brilliant … blunder, sacrifices, phases, the report and the strength guess
{
  assert.equal(grade(0, 0, true, true), 'best');
  assert.equal(grade(0, -5, true, false), 'excellent');
  assert.equal(grade(0, -40, true, false), 'good');
  assert.equal(grade(0, -60, true, false), 'inaccuracy');
  const sac = (fen, uci) => { const p = new Position(fen); return materialAfter(p, p.moveFromUci(uci)); };
  assert.equal(sac('4k3/8/8/3p4/8/8/8/R3K3 w - - 0 1', 'a1c1'), 0, 'a safe move gives nothing');
  assert.equal(sac('4k3/8/8/3p4/8/8/8/R3K3 w - - 0 1', 'a1a4'), 0);
  assert.equal(sac('4k3/8/8/3p4/8/8/8/2R1K3 w - - 0 1', 'c1c4'), -5, 'the rook put where a pawn takes it');
  assert.equal(sac('4k3/8/8/3p4/8/8/8/3RK3 w - - 0 1', 'd1d5'), 1, 'a free pawn');
  assert.equal(sac('4k3/8/4p3/3p4/8/8/8/3RK3 w - - 0 1', 'd1d5'), -4, 'a rook for a defended pawn');
  // the assist's warning: pieces the other side wins material by taking (the side to move's too, as if it passed)
  const hang = (fen, color) => { const p = new Position(fen), out = hangingSquares(p, color).map(sqName).sort(); assert.equal(p.fen(), fen, 'left as it was'); return out.join(); };
  assert.equal(hang('4k3/8/8/3n4/8/8/8/3QK3 w - - 0 1', BLACK), 'd5', 'an undefended knight');
  assert.equal(hang('4k3/8/4p3/3n4/8/8/8/3QK3 w - - 0 1', BLACK), '', 'defended against the queen');
  assert.equal(hang('4k3/8/4p3/3n4/4P3/8/8/4K3 w - - 0 1', BLACK), 'd5', 'defended, but a pawn takes it');
  assert.equal(hang('4k3/8/8/3q4/8/8/7K/3R4 w - - 0 1', WHITE), 'd1', 'the side to move: what the other could take');
  assert.equal(hang('4k3/8/8/3q4/8/8/7K/3R4 w - - 0 1', BLACK), 'd5', 'and the queen the rook may take');
  assert.equal(hang('4k3/8/8/8/8/8/3q4/3RK3 w - - 0 1', WHITE), '', 'in check: nothing');
  assert.equal(hang(START_FEN, WHITE) + hang(START_FEN, BLACK), '');
  // what a mistake was about: (position, played, best, the answer to it, score before, after)
  const mo = (fen, ...rest) => motifOf(new Position(fen), ...rest)?.key;
  assert.equal(mo('r3k3/8/8/3N4/4p3/8/8/4K3 w - - 0 1', 'd5e3', 'd5c7', null, 500, 0), 'fork', 'Nc7+ forks king and rook');
  assert.equal(mo('4k3/8/8/2p5/8/8/3Q4/4K3 w - - 0 1', 'd2d4', 'd2d1', 'c5d4', 0, -900), 'hung', 'the queen put where a pawn takes it');
  assert.equal(mo('6k1/5ppp/8/8/8/8/8/4R1K1 w - - 0 1', 'e1e2', 'e1e8', null, MATE - 1, 0), 'mate', 'the back-rank mate missed');
  assert.equal(mo('4k3/8/8/4n3/8/8/8/4QK2 w - - 0 1', 'e1d1', 'e1e5', null, 400, 0), 'loose', 'a free knight not taken');
  assert.equal(mo('4k3/8/8/8/1n6/8/7P/R3K3 w Q - 0 1', 'h2h3', 'a1a4', 'b4c2', 0, -400), 'forked', 'Nc2+ allowed');
  assert.equal(mo('4k3/8/8/3p4/8/8/8/R3K3 w - - 0 1', 'a1b1', 'a1a8', null, 30, 0), undefined, 'nothing to name');
  assert.equal(phaseOf(new Position(START_FEN)), 0);
  assert.equal(phaseOf(new Position('4k3/8/8/3p4/8/8/8/R3K3 w - - 0 1')), 2);
  // the kind of ending, for the endgame book: by the material, a lone pawn and rook + pawn against rook by the kings too
  const ending = (fen) => endingOf(new Position(fen));
  assert.equal(ending(START_FEN), null);
  assert.equal(ending('8/8/8/8/8/k7/4P3/4K3 w - - 0 1'), 'opposition'); // the king inside the pawn's square
  assert.equal(ending('7k/8/8/8/8/8/P7/K7 b - - 0 1'), 'edgePawn');
  assert.equal(ending('7k/8/8/8/2P5/8/8/K7 w - - 0 1'), 'square'); // c4-c8 against the king on h8: a step too far
  assert.equal(ending('7k/8/8/8/2P5/8/8/K7 b - - 0 1'), 'opposition'); // with black to move it gets there
  assert.equal(ending('7k/8/8/8/3P4/8/8/K7 w - - 0 1'), 'opposition'); // d4: it takes on d8
  assert.equal(ending('8/4kp2/8/8/8/8/4KPP1/8 w - - 0 1'), 'pawns');
  assert.equal(ending('8/8/8/4k3/8/8/8/4K2Q w - - 0 1'), 'queenMate');
  assert.equal(ending('8/8/8/4k3/8/8/8/R3K3 b - - 0 1'), 'rookMate');
  assert.equal(ending('8/8/8/4k3/8/8/8/2B1KB2 w - - 0 1'), 'twoBishops');
  assert.equal(ending('8/8/8/4k3/8/8/8/3BKB2 w - - 0 1'), 'insufficient'); // both bishops on light squares
  assert.equal(ending('8/8/8/4k3/8/8/8/2N1KB2 w - - 0 1'), 'bishopKnight');
  assert.equal(ending('8/8/8/4k3/8/8/8/1N2K1N1 w - - 0 1'), 'twoKnights');
  assert.equal(ending('7k/8/8/8/8/8/P7/K1B5 w - - 0 1'), 'wrongBishop'); // a8 is light, the bishop on c1 dark
  assert.equal(ending('7k/8/8/8/8/8/P7/K4B2 w - - 0 1'), null); // the right bishop wins
  assert.equal(ending('8/8/8/4k3/3p4/8/8/4K2Q w - - 0 1'), 'queenPawn');
  assert.equal(ending('8/8/8/4k3/3p4/8/8/R3K3 w - - 0 1'), 'rookPawn');
  assert.equal(ending('8/8/8/3qk3/8/8/8/R3K3 w - - 0 1'), 'queenRook');
  assert.equal(ending('8/8/8/3bk3/8/8/8/R3K3 w - - 0 1'), 'rookBishop');
  assert.equal(ending('8/8/8/3nk3/8/8/8/R3K3 w - - 0 1'), 'rookKnight');
  assert.equal(ending('3k4/7r/8/3PK3/8/8/8/R7 w - - 0 1'), 'philidor'); // the defending king in front of the pawn
  assert.equal(ending('8/8/5k2/8/3P4/3K4/r7/4R3 w - - 0 1'), 'cutOff'); // black's king cut off on the f-file
  assert.equal(ending('1K1k4/1P6/8/8/8/8/r7/2R5 w - - 0 1'), 'lucena');
  assert.equal(ending('1K6/1P1k4/8/8/8/8/r7/2R5 w - - 0 1'), 'lucena');
  assert.equal(ending('8/5pk1/6p1/8/8/6P1/5PK1/r6R w - - 0 1'), 'rooks');
  assert.equal(ending('8/5pk1/8/8/8/6P1/5PK1/r6R w - - 0 1'), 'rookUp');
  assert.equal(ending('8/5pk1/4b3/8/8/2B5/5PK1/8 w - - 0 1'), 'oppositeBishops'); // e6 light, c3 dark
  assert.equal(ending('8/5pk1/3b4/8/8/2B5/5PK1/8 w - - 0 1'), 'minor'); // d6 and c3 both dark
  assert.equal(ending('8/5pk1/3n4/8/8/2B5/5PK1/8 w - - 0 1'), 'bishopVsKnight');
  assert.equal(ending('8/5pk1/3n4/8/8/2N5/5PK1/8 w - - 0 1'), 'knights');
  assert.equal(ending('8/5pk1/3q4/8/8/2Q5/5PK1/8 w - - 0 1'), 'queens');
  // white's fifth move after black's blunder (f6??): punished (great), not punished (miss), or with a sacrifice (brilliant)
  const line = ['e2e4', 'e7e5', 'g1f3', 'f7f6'], evals = (last) => [20, 30, 20, 20, 600, last];
  const best = (fifth) => ['e2e4', 'e7e5', 'g1f3', 'd7d6', fifth];
  const great = review(evals(600), best('d2d4'), [...line, 'd2d4']);
  assert.deepEqual(great.classes, ['best', 'best', 'best', 'blunder', 'great']);
  assert.deepEqual(great.report[0].tactics, { used: 1, chances: 1, rating: 'best' });
  assert.equal(review(evals(400), best('b1c3'), [...line, 'd2d4']).classes[4], 'miss');
  assert.equal(review(evals(600), best('f3e5'), [...line, 'f3e5']).classes[4], 'brilliant', 'Nxe5, the knight for a pawn');
  // with the next best moves known: the only good move is great, a forced one is not, and a sacrifice that mates is
  // brilliant although the position was won, as long as it was won by this move alone
  const fifth = (from, to, move, alts) => review([20, 30, 20, 20, from, to], best(move), [...line, move], START_FEN, 4, [, , , , alts]).classes[4];
  assert.equal(fifth(30, 30, 'b1c3', [['d2d4', -300]]), 'great');
  assert.equal(fifth(30, 30, 'b1c3', [['d2d4', 10]]), 'best');
  assert.equal(fifth(30, 30, 'b1c3', []), 'best');
  assert.equal(fifth(MATE - 5, MATE - 4, 'f3e5', [['d2d4', 200]]), 'brilliant');
  assert.equal(fifth(MATE - 5, MATE - 4, 'f3e5', [['d2d4', 900]]), 'great');
  const opening = review(evals(600), best('d2d4'), [...line, 'd2d4'], START_FEN, 3);
  assert.deepEqual(opening.classes.slice(0, 4), ['book', 'book', 'book', 'blunder']);
  assert.equal(opening.counts[0].book, 2);
  assert.equal(review(evals(600), best('d2d4'), [...line, 'd2d4'], START_FEN, 5).report[0].parts[0], 'book', "white's opening all theory");
  assert.ok(eloFor(50) < eloFor(80) && eloFor(80) < eloFor(95) && eloFor(0) >= 100 && eloFor(100) <= 3000, 'strength rises with accuracy');
  // the levels' own accuracy in games against each other gives back their strength
  assert.deepEqual([58, 75.5, 84, 88, 91].map((a) => eloFor(a)), [600, 1000, 1400, 1800, 2200], 'calibrated on the levels');
  assert.deepEqual([60, 72, 83, 93.5, 99].map((a) => eloFor(a, 40, true)), [400, 600, 1000, 1400, 1800], 'our own engine finds fewer faults');
  assert.equal(eloFor(90, 9), null, 'too short a game for a guess');
  console.log('classes ok', JSON.stringify({ elo: [50, 80, 95].map((a) => eloFor(a)) }));
}
// the chess school: every task can be solved, and in just as many moves as it names
{
  for (const l of LESSONS) l.tasks.forEach((_, k) => {
    const task = new Task(l, k);
    if (task.before) task.play(task.before);
    assert.equal(task.solve()?.length, task.par, `${l.id} ${k + 1}`);
  });
  console.log('school ok', LESSONS.reduce((n, l) => n + l.tasks.length, 0));
}

// what repeats has no seam: the noise the table tops are made of, and the loops of rain and fire
{
  const noise = lattice(7);
  for (const p of [4, 32]) for (let y = 0; y < p; y += 0.37) assert.ok(Math.abs(noise(0, y, p) - noise(p, y, p)) + Math.abs(noise(y, 0, p) - noise(y, p, p)) < 1e-6, `table noise ${p} ${y}`);
  for (const [name, make] of Object.entries(AMBIENCES)) {
    const n = 48000 * 6, d = make(n, 48000), step = (i) => Math.abs(d[i] - d[(i + 1) % n]);
    assert.ok(d.length === n && d.every((v) => Math.abs(v) < 1), `${name}: finite and never clipped`);
    let usual = 0;
    for (let i = 0; i < n; i++) usual += step(i) / n;
    assert.ok(step(n - 1) < 12 * usual, `${name}: from its end back to its start like anywhere else`);
  }
  console.log('seams ok');
}

// Stockfish: its lines understood, and the shipped engine itself (public/stockfish) answering through the game's own side
{
  assert.deepEqual(readInfo('info depth 12 seldepth 20 multipv 2 score cp -31 nodes 9 nps 9 pv d7d5 e4d5'), { k: 2, uci: 'd7d5', score: -31 });
  assert.deepEqual(readInfo('info depth 12 multipv 1 score cp 130 lowerbound nodes 9 pv e2e4'), { k: 1, uci: 'e2e4', score: 130 }, 'a guess');
  assert.equal(readInfo('info depth 9 multipv 1 score mate 2 pv a1a8').score, MATE - 3, 'mate in 2 moves is 3 plies away');
  assert.equal(readInfo('info depth 9 multipv 1 score mate -2 pv a1a8').score, -(MATE - 4));
  assert.deepEqual(readInfo('info depth 0 score mate 0'), { k: 1, uci: null, score: -MATE }, 'mated');
  globalThis.Worker = class {
    constructor(file) {
      const sf = this.sf = spawn(process.execPath, [fileURLToPath(new URL(`../public/${file}`, import.meta.url))]);
      let text = '';
      sf.stdout.on('data', (d) => { const lines = (text + d).split(/\r?\n/); text = lines.pop(); for (const data of lines) this.onmessage({ data }); });
    }
    postMessage(c) { this.sf.stdin.write(c + '\n'); }
    terminate() { this.sf.kill(); }
  };
  // black, a knight up, walks into a corridor mate: the position before that, the mate to be found, and on the board
  const got = [], sf = new Stockfish(), job = { startFen: '6k1/5ppp/8/7n/8/8/r4PPP/1R4K1 b - - 0 1', ucis: ['a2a3', 'b1b8'], plies: [0, 1, 2], nodes: 30000, timeMs: 5000 };
  await new Promise((done) => {
    sf.onmessage = ({ data }) => (data.done ? done() : got.push(data));
    sf.postMessage(job);
  });
  // castling comes as king takes rook, as the game writes it
  const castle = await new Promise((done) => { sf.onmessage = ({ data }) => data.ply === 0 && done(data); sf.postMessage({ ...job, startFen: '4k3/8/8/8/8/8/7r/R3K3 w Q - 0 1', ucis: [], plies: [0], nodes: 30000 }); });
  // stopped halfway through a depth: its last lines count, every move once and the best first
  const cut = await new Promise((done) => {
    Object.assign(sf, { job: { ...job, plies: [1] }, next() {}, onmessage: ({ data }) => done(data) });
    for (const l of ['1 score cp 50 pv a1a2', '2 score cp 40 pv b1b2', '3 score cp -181 pv c1c2', '1 score cp 60 pv b1b2', '2 score cp -200 upperbound pv a1a2', '3 score cp -181 pv c1c2']) sf.hear(`info depth 9 multipv ${l}`);
    sf.hear('bestmove b1b2');
  });
  assert.deepEqual([cut.best, cut.score, cut.alts], ['b1b2', 60, [['c1c2', -181], ['a1a2', -200]]]);
  sf.terminate();
  delete globalThis.Worker;
  assert.deepEqual(got.map((x) => x.ply), [0, 1, 2]);
  assert.equal(got[0].alts.length, 2, 'three moves in all');
  assert.ok(got[0].score < -100, "black's advantage counts below zero");
  assert.deepEqual([got[1].best, got[1].score], ['b1b8', MATE - 1]);
  assert.deepEqual([got[2].best, got[2].score, got[2].alts], [null, MATE, []]);
  assert.ok([castle.best, ...castle.alts.map((x) => x[0])].every((u) => new Game('4k3/8/8/8/8/8/7r/R3K3 w Q - 0 1').play(u)), 'moves the game understands');
  console.log('stockfish ok', JSON.stringify(got[0]));
}

// opening names: the deepest named position wins, transpositions count, other starts get none
{
  const table = JSON.parse(readFileSync(new URL('../public/openings.json', import.meta.url), 'utf8'));
  const name = (ucis, fen = START_FEN) => openingOf(fen, ucis, table)?.name ?? null;
  assert.equal(name([]), null);
  assert.equal(name(['e2e4']), "King's Pawn Game");
  assert.equal(name(['e2e4', 'e7e5', 'g1f3', 'b8c6', 'f1c4']), 'Italian Game');
  assert.equal(name(['e2e4', 'c7c5', 'g1f3', 'd7d6', 'd2d4', 'c5d4', 'f3d4', 'g8f6', 'b1c3', 'a7a6']), 'Sicilian Defense: Najdorf Variation');
  // a deeper name wins; a move out of the book keeps the last one
  const adams = ['e2e4', 'c7c5', 'g1f3', 'd7d6', 'd2d4', 'c5d4', 'f3d4', 'g8f6', 'b1c3', 'a7a6', 'h2h3'];
  assert.equal(name(adams), 'Sicilian Defense: Najdorf Variation, Adams Attack');
  assert.equal(name([...adams, 'h7h5']), 'Sicilian Defense: Najdorf Variation, Adams Attack');
  // the Nimzo-Indian reached by another move order
  const nimzo = name(['d2d4', 'g8f6', 'c2c4', 'e7e6', 'b1c3', 'f8b4']);
  assert.ok(nimzo.startsWith('Nimzo-Indian Defense'), nimzo);
  assert.equal(name(['c2c4', 'e7e6', 'b1c3', 'g8f6', 'd2d4', 'f8b4']), nimzo);
  assert.equal(name(['e2e4', 'e7e5'], '4k3/8/8/8/8/8/8/4K3 w - - 0 1'), null);
  assert.equal(name(['e2e5']), null, 'an illegal move ends the search');
  assert.equal(openingOf(START_FEN, ['e2e4'], null), null, 'no names before the table has loaded');
  console.log('openings ok', Object.keys(table).length);
}
// PGN import: tags with escapes, comments, variations, NAGs, 0-0-0, promotion without "=", e.p., errors, the game cap
{
  const opera = `[Event "Paris \\"Opera\\""]
[White "Morphy, Paul"]
[Black "Duke Karl / Count Isouard"]
[Date "1858.??.??"]
[Result "1-0"]

{The Opera Game} 1. e4 e5 2. Nf3 d6 3. d4 Bg4 $2 (3... exd4 4. Qxd4 (4. Nxd4) Nc6) 4. dxe5 Bxf3 5. Qxf3 dxe5
6. Bc4 Nf6 7. Qb3 Qe7 8. Nc3 c6 9. Bg5 b5?! 10. Nxb5! cxb5 11. Bxb5+ Nbd7 12. 0-0-0 Rd8 13. Rxd7 Rxd7 ; a comment
14. Rd1 Qe6 15. Bxd7+ Nxd7 16. Qb8+!! Nxb8 17. Rd8# 1-0

[FEN "4k3/1P6/8/8/3pP3/8/8/4K3 b - e3 0 40"]
40... dxe3 e.p. 41. b8Q+ Kd7 42. Qb7+ *
[Variant "Crazyhouse"] 1. e4 e5 *
[FEN "8/8/8/8/8/8/8/8 w - - 0 1"] 1. e4 *
1. e4 e5 2. Nf3 Nc6 3. Bb5 Qxx 1-0
[FEN "3k4/8/8/8/8/8/4K3/R6R w - - 0 1"] 1. Rd1 *
[FEN "3k4/8/8/8/8/8/4K3/R6R w - - 0 1"] 1. Rhd1 Ke7 2. R1d2 *
1. e4 e5 1-0 1. d4 d5 0-1
[Result "0-1"] 1. f3 e5 2. g4 Qh4#`;
  const { games, more } = parsePgn(opera);
  assert.equal(games.length, 10);
  assert.equal(more, false);
  const [g1, g2, g3, g4, g5, g6, g7, g9, g10, g8] = games;
  assert.equal(g1.tags.Event, 'Paris "Opera"');
  assert.equal(g1.ucis.length, 33);
  assert.equal(g1.result, '1-0');
  assert.equal(g1.error, null);
  const morphy = new Game(g1.fen, g1.ucis);
  assert.equal(morphy.moves[22].san, 'O-O-O');
  assert.deepEqual(morphy.result, { result: '1-0', reason: 'checkmate' });
  assert.deepEqual(g2.ucis, ['d4e3', 'b7b8q', 'e8d7', 'b8b7']);
  assert.equal(g2.result, null);
  assert.equal(g2.fen, '4k3/1P6/8/8/3pP3/8/8/4K3 b - e3 0 40');
  assert.deepEqual(g3.error, { key: 'pgnVariant', move: 'Crazyhouse' });
  assert.equal(g4.error.key, 'pgnFen');
  assert.deepEqual(g5.error, { key: 'pgnMove', move: '3… Qxx' });
  assert.equal(g5.ucis.length, 0);
  assert.deepEqual(g6.error, { key: 'pgnMove', move: '1. Rd1' }); // two rooks can go there
  assert.deepEqual([g7.ucis, g7.error], [['h1d1', 'd8e7', 'd1d2'], null]); // more file or rank than needed is fine
  assert.equal(g8.result, '0-1'); // from the tag
  assert.deepEqual([g9.ucis, g9.result, g10.ucis, g10.result], [['e2e4', 'e7e5'], '1-0', ['d2d4', 'd7d5'], '0-1']);
  assert.equal(parsePgn('').games.length, 0);
  const many = (n) => parsePgn('1. e4 e5 1-0\n'.repeat(n));
  assert.deepEqual([many(300).games.length, many(300).more, many(301).games.length, many(301).more], [300, false, 300, true]);
  console.log('pgn ok');
}

// Statistics: own finished games against the computer only, tallied from the player's side
{
  const g = (id, level, human, result, acc, extra = {}) => ({ id, mode: 'ai', level, human, result, created: +id, moves: ['e2e4'], startFen: START_FEN, ...(acc && { analysis: { acc } }), ...extra });
  const entries = [
    g('1', 2, 0, '1-0', [80, 40]), g('2', 2, 8, '1-0', [90, 55]), g('3', 4, 8, '0-1', [60, 70.5]), g('4', 4, 0, '1/2-1/2', null),
    g('5', 6, 0, '0-1', [null, 50]), g('6', 6, 0, null, null), g('7', 3, 0, '1-0', null, { trashed: 1 }),
    { id: '8', mode: 'pvp', result: '1-0', created: 8 }, { id: '9', mode: 'import', result: '1-0', created: 9 },
  ];
  const st = gameStats(entries, (e) => (e.id === '1' || e.id === '3' ? { eco: 'B90', name: 'Sicilian Defense: Najdorf Variation' } : null));
  assert.deepEqual(st.total, { n: 5, w: 2, d: 1, l: 2 });
  assert.equal(st.pvp, 1);
  assert.deepEqual(st.levels.map((x) => [x.level, x.w, x.d, x.l]), [[2, 1, 0, 1], [4, 1, 1, 0], [6, 0, 0, 1]]);
  assert.deepEqual(st.colors.map((x) => [x.color, x.n, x.w]), [[0, 3, 1], [8, 2, 1]]);
  assert.deepEqual(st.openings, [{ name: 'Sicilian Defense', eco: 'B90', n: 2, w: 2, d: 0, l: 0 }]);
  assert.equal(st.unanalysed, 1);
  assert.deepEqual(st.levels.map((x) => x.games.join('')), ['wl', 'wd', 'l']);
  assert.deepEqual([2, 4, 6].map((l) => st.trophies.classic[l]), [{ white: true, black: false }, { white: false, black: true }, { white: false, black: false }]);
  assert.equal(Object.values(st.trophies.c960).some((x) => x.white || x.black), false);
  assert.equal(gameStats([g('10', 3, 0, '1-0', null, { setup: { start: '960' } })]).trophies.c960[3].white, true); // Chess960 on its own shelf
  assert.equal(gameStats([g('10', 3, 0, '1-0', null, { startFen: START_FEN + ' hill' })]).total.n, 0, 'a game under an extra rule counts for no statistics');
  assert.deepEqual(st.colors.map((x) => x.score), [1.5 / 3, 0.5]);
  assert.deepEqual(Object.values(st.days).flat().map((e) => e.id), ['1', '2', '3', '4', '5']);
  // the rating: starts at the first opponent's, rises with a win, a stamp for a new best from the fifth game on
  const curve = ratingCurve([1, 1, 1, 1, 1, 1].map((level, i) => ({ level, human: 0, result: i === 3 ? '0-1' : '1-0' })));
  assert.equal(curve[0].elo, 420); // 400 + 40 * (1 - 0.5)
  assert.deepEqual(curve.map((x) => x.peak), [false, false, false, false, false, true]);
  // the report card: marks per month from the player's side of the review; the certificates as they were reached
  const side = (e) => e.analysis && { acc: e.analysis.acc[e.human ? 1 : 0], counts: { blunder: 0 }, report: { parts: ['book', 'excellent', null], tactics: { rating: 'good' }, strategy: 'best' } };
  const st2 = gameStats(entries, () => null, side);
  assert.deepEqual(st2.reports[0].grades, { opening: 1, middlegame: 2, endgame: null, tactics: 3, strategy: 1 });
  const got = Object.fromEntries(st2.milestones.map((m) => [m.key, m.entry?.id ?? null]));
  assert.deepEqual([got.first, got.firstWin, got.clean, got.win1000, got.games10], ['1', '1', '1', '3', null]); // game 3: black beat the 1000 level
  assert.deepEqual([got.mini, got.acc90, got.brilliant, got.week], ['1', null, null, null]);
  // seven days in a row with a game (two on the third day), the certificate in the seventh day's first game
  const day = (d, h = 12) => g(String(new Date(2026, 0, d, h).getTime()), 2, 0, '1-0', null);
  const week = (list) => Object.fromEntries(gameStats(list).milestones.map((m) => [m.key, m.entry?.created ?? null])).week;
  assert.equal(week([1, 2, 3, 3, 4, 5, 6, 7].map((d) => day(d)).concat(day(7, 20))), new Date(2026, 0, 7, 12).getTime());
  assert.equal(week([1, 2, 3, 4, 5, 6, 8].map((d) => day(d))), null); // a day left out starts again
  // a book read through earns its certificate, the newest of all here
  const st3 = gameStats(entries, () => null, side, [{ id: 'rules', title: 'Rules', read: 9e12 }, { id: 'basics', title: 'Basics', read: null }]);
  assert.deepEqual(st3.milestones.filter((m) => m.key === 'read').map((m) => [m.book, m.entry?.book ?? null]), [['Rules', 'rules'], ['Basics', null]]);
  assert.equal(st3.cert.entry.book, 'rules');
  console.log('stats ok');
}

// Training puzzles: the player's own mistakes and blunders only (both sides with two players), oldest game first
{
  const moves = ['e2e4', 'e7e5', 'd1h5', 'b8c6', 'f1c4', 'g8f6', 'h5f7'];
  // by these scores white's Bc4 (ply 4) and black's Nf6 (ply 5, allowing mate) are blunders, the rest is fine
  const evals = [20, 20, 20, 10, -40, -350, 10000, 10000], best = ['e2e4', 'e7e5', 'g1f3', 'b8c6', 'h5f3', 'd8e7', 'h5f7', null];
  const e = (id, mode, human, ev, created) => ({ id, mode, human, startFen: START_FEN, moves, result: '1-0', created, analysis: { v: 2, evals: ev, best, acc: [50, 50] } });
  const list = puzzles([e('a', 'ai', 8, evals, 1), e('b', 'pvp', null, evals, 2), e('c', 'ai', 0, evals, 3), { ...e('d', 'ai', 0, evals, 4), trashed: 5 }, { ...e('f', 'ai', 0, evals, 6), analysis: undefined }]);
  assert.deepEqual(list.map((p) => [p.id, p.ply, p.white, p.kind]), [
    ['a', 5, false, 'blunder'],  // the player had black
    ['b', 4, true, 'blunder'], ['b', 5, false, 'blunder'], // two players: both sides
    ['c', 4, true, 'blunder'],   // the player had white: their own move only
  ]);
  assert.equal(list[0].key, 'a:5');
  // the position before the wrong move, the evaluation with the best one as a sign, and how hard that move is to find
  assert.equal(list[0].fen, new Game(START_FEN, moves.slice(0, 5)).pos.fen());
  assert.deepEqual(list.map((p) => p.sign), ['−+', '=', '−+', '=']);
  assert.deepEqual(list.map((p) => p.stars), [3, 2, 3, 2]); // ...Qe7 quietly keeps black's win; Qf3 just defends
  assert.equal(difficulty(new Position('4k3/8/8/3q4/8/8/8/3RK3 w - - 0 1'), 'd1d5', 900), 1); // takes what hangs
  assert.equal(difficulty(new Position('4k3/8/2p5/3p4/8/8/8/3QK3 w - - 0 1'), 'd1d5', 0), 3); // gives the queen
  assert.equal(difficulty(new Position(START_FEN), 'e2e4', 20), 2);
  assert.deepEqual([400, 150, 0, -150, -400].map(resultSign), ['+−', '±', '=', '∓', '−+']);
  const best2 = best.map((u, i) => (i === 4 ? moves[4] : u));
  assert.deepEqual(puzzles([{ ...e('g', 'pvp', null, evals, 1), analysis: { evals, best: best2, acc: [50, 50] } }]).map((p) => p.ply), [5]); // the engine's own move is never an error
  // a book's quiz tasks join in when they were first read, black's to move too
  const quiz = { 'quiz:x': { fen: '6k1/5ppp/8/8/8/8/5PPP/R5K1 w - - 0 1', sol: ['a1a8'], ask: 'Mate in one', from: 'Basics', at: 2.5 },
    'quiz:y': { fen: 'r5k1/5ppp/8/8/8/8/5PPP/6K1 b - - 0 1', sol: ['a8a1'], ask: 'Mate in one', from: 'Basics', at: 0 } };
  assert.deepEqual(puzzles([e('a', 'ai', 8, evals, 1), e('c', 'ai', 0, evals, 3)], quiz).map((p) => [p.key, p.white]),
    [['quiz:y', false], ['a:5', false], ['quiz:x', true], ['c:4', true]]);
  // the tries on the training sheet: what leaves the board is crossed out, a new first move starts a line
  const tries = [], show = () => tries.map((l) => l.map((e) => (e.struck ? '~' : '') + e.san).join(' '));
  logTries(tries, ['Nxe5']);
  logTries(tries, []);
  logTries(tries, ['Bxf7+', 'Kxf7']);
  logTries(tries, ['Bxf7+']);
  logTries(tries, ['Bxf7+', 'Ke7']);
  assert.deepEqual(show(), ['~Nxe5', 'Bxf7+ ~Kxf7 Ke7']);
  tries[1][0].ok = true; // solved by it
  logTries(tries, ['Nxd4']);
  assert.deepEqual(show(), ['~Nxe5', 'Bxf7+ ~Kxf7 ~Ke7', 'Nxd4']);
  assert.deepEqual(tries[1].map((e) => e.id), ['1:0', '1:1', '1:2']);
  logTries(tries, ['Nxd4']);
  assert.equal(tries.length, 3, 'nothing new: nothing written');
  console.log('training ok');
}

// The library: every book parses in every language, every diagram can be drawn, each book has the same chapters,
// sections and diagrams in all of them, and every opening cited with a code and moves ("**Name** (C60): 1.e4 e5 …") has that
// code in the table
{
  const table = JSON.parse(readFileSync(new URL('../public/openings.json', import.meta.url), 'utf8'));
  const LIBS = { en: bookEn, de: bookDe, fr: bookFr, es: bookEs, it: bookIt, pt: bookPt, pl: bookPl, tr: bookTr, ru: bookRu, nl: bookNl };
  // the chess school names a book's headings by their number: so they must be as many in every language
  for (const id of new Set(LESSONS.map((l) => l.book[0]))) {
    const heads = Object.values(LIBS).map((lib) => parse(lib.books[id].text).filter((b) => b.type === 'h1' || b.type === 'h2').length);
    assert.ok(heads.every((n) => n === heads[0]) && LESSONS.every(({ book: [b, n] }) => b !== id || n < heads[0]), `${id}: headings ${heads}`);
  }
  for (const [k, lang] of Object.entries(LIBS)) assert.deepEqual(Object.keys(lang.books), BOOKS.map((b) => b.id), `the ${k} books are the shelf`);
  // the motifs the analysis names are index terms of headings in the books they point at
  for (const lang of Object.values(LIBS)) for (const [id, term] of Object.values(lang.motifs)) {
    assert.ok([lang.books[id].preface ?? '', lang.books[id].text].flatMap((src) => parse(src)).some((b) => b.terms?.includes(term)), `${id}: ${term}`);
  }
  const shape = (lang) => {
    const blocks = Object.values(lang.books).flatMap((book) => [book.preface ?? '', book.text, book.ecoIntro ?? '']).flatMap((src) => parse(src));
    const boards = blocks.flatMap((b) => (b.type === 'board' ? [b] : b.type === 'boards' ? b.list : []));
    boards.forEach((b) => assert.ok(diagram(b).startsWith('<svg'), b.pos));
    const moves = blocks.filter((b) => b.type === 'moves'), acts = blocks.filter((b) => b.type === 'act');
    moves.forEach((b) => assert.ok(b.from < b.to, `${b.game} ${b.from}-${b.to}`));
    // a position to play out is legal, and its side to move has a move
    acts.filter((a) => a.act === 'play').forEach((a) => assert.ok(!fenProblem(a.arg) && new Position(a.arg).legalMoves().length, a.arg));
    // a quiz task: a legal position, every solution a legal move there
    // a position drawn from a FEN can occur: no pawn on the edge ranks, the side not to move not in check (a mate drawn is fine);
    // a drawing without both kings shows how pieces move
    boards.filter((b) => b.pos.includes('/') && /K/.test(b.pos) && /k/.test(b.pos)).forEach((b) => {
      const [board, side] = b.pos.trim().split(/\s+/);
      assert.ok((side ? [b.pos] : [`${board} w - - 0 1`, `${board} b - - 0 1`]).some((f) => [null, 'fenOver'].includes(fenProblem(f))), b.pos);
    });
    boards.filter((b) => b.sol).forEach((b) => assert.ok(!fenProblem(b.pos) && b.sol.every((u) => new Position(b.pos).moveFromUci(u)), b.pos));
    // a diagram on the board: the moves to it are legal (Game throws on one that is not), a FEN of it one the board takes
    boards.forEach((b) => { const at = boardPos(b.pos); if (at) assert.ok(new Game(at.start, at.ucis).pos, b.pos); });
    return {
      heads: blocks.filter((b) => b.type === 'h1' || b.type === 'h2').map((b) => b.type).join(''), boards: boards.map((b) => [b.pos, b.dots, b.arrows, b.sol]),
      moves: moves.map((b) => [b.game, b.from, b.to]), acts: acts.map((a) => [a.act, a.arg]),
    };
  };
  const en = shape(bookEn);
  for (const [k, lang] of Object.entries(LIBS)) {
    if (lang === bookEn) continue;
    const x = shape(lang);
    assert.equal(x.heads, en.heads, `${k}: the same chapters and sections`);
    assert.deepEqual(x.boards, en.boards, `${k}: the same diagrams`);
    assert.deepEqual(x.moves, en.moves, `${k}: the same moves printed`);
    assert.deepEqual(x.acts, en.acts, `${k}: the same positions to play out and games to replay`);
  }
  // every game is legal to its end, and one that ends in mate is won by the side that gave it
  for (const id of Object.keys(GAMES)) {
    const g = playedGame(id);
    if (g.sans.at(-1).endsWith('#')) assert.equal(g.result, g.ucis.length % 2 ? '1-0' : '0-1', id);
    assert.ok(en.acts.some(([act, arg]) => act === 'replay' && arg === id), `${id} is replayed somewhere`);
  }
  // the index's cross references point to terms of the books; every book has a short title for the register
  for (const lang of Object.values(LIBS)) {
    const terms = new Set(Object.values(lang.books).flatMap((b) => parse(`${b.preface ?? ''}\n\n${b.text}`)).flatMap((b) => b.terms ?? []));
    for (const [w, to] of Object.entries(lang.aliases)) to.split(';').forEach((x) => assert.ok(terms.has(x.trim()) && x.trim() !== w, `${w} → ${x}`));
    Object.values(lang.books).forEach((b) => assert.ok(b.short, b.title));
  }
  // every language cites as many openings as English, each with its own piece letters
  const cites = {};
  for (const [k, lang] of Object.entries(LIBS)) {
    cites[k] = 0;
    for (const para of Object.values(lang.books).flatMap((b) => parse(b.text)).filter((b) => b.type === 'p')) {
      const c = citedLine(para.src, lang.pieces);
      if (!c) continue;
      assert.equal(openingOf(START_FEN, c.ucis, table)?.eco, c.eco, `${k}: ${para.src.slice(0, 50)} is ${c.eco}`);
      cites[k]++;
    }
    assert.equal(cites[k], cites.en, `${k}: the openings cited with moves`);
  }
  const cited = Object.values(cites).reduce((a, b) => a + b, 0);
  assert.ok(cites.en >= 40, `the openings cited with moves: ${cites.en}`);
  // other letters for the pieces: Russian (Кр the king, К the knight), Turkish
  assert.deepEqual(citedLine('**Итальянская партия** (C50): 1.e4 e5 2.Кf3 Кc6 3.Сc4 Сc5 4.0-0 Кf6 5.d3 0-0 6.Крh1', 'Кр Ф Л С К')?.ucis,
    ['e2e4', 'e7e5', 'g1f3', 'b8c6', 'f1c4', 'f8c5', 'e1h1', 'g8f6', 'd2d3', 'e8h8', 'g1h1']);
  assert.deepEqual(citedLine('**İtalyan Oyunu** (C50): 1.e4 e5 2.Af3 Ac6 3.Fc4', 'Ş V K F A')?.ucis, ['e2e4', 'e7e5', 'g1f3', 'b8c6', 'f1c4']);
  // every line in the lexicon's appendix is legal and ends in the opening it is listed under
  for (const [eco, name, line] of JSON.parse(readFileSync(new URL('../src/book/lines.json', import.meta.url), 'utf8'))) {
    const p = new Position(START_FEN), ucis = line.split(' ').map((san) => { const m = sanMove(p, san); assert.ok(m, `${name}: ${san}`); p.make(m); return toUci(m); });
    const o = openingOf(START_FEN, ucis, table);
    assert.ok(o?.eco === eco && o.name === name, `${eco} ${name}: ${line}`);
  }
  console.log('book ok', cited, 'openings cited,', en.boards.length, 'diagrams,', Object.keys(GAMES).length, 'games,', en.acts.filter((a) => a[0] === 'play').length, 'positions to play,', en.boards.filter((b) => b[3]).length, 'quiz tasks');
}

// Online: codes, names, sealing, the relays' notes and every message the other computer may send
{
  const codes = new Set(Array.from({ length: 2000 }, newCode));
  assert.equal(codes.size, 2000, 'codes repeat');
  for (const c of codes) assert.match(c, /^[2-9A-HJ-NP-Z]{16}$/);
  const c = [...codes][0];
  assert.equal(readCode(showCode(c).toLowerCase().replace('-', ' ')), c);
  assert.equal(readCode(` ${showCode(c)} `), c);
  assert.equal(readCode(c.slice(1)), null);
  assert.equal(readCode('O' + c.slice(1)), null); // 0, O, 1 and I are never part of a code
  assert.equal(readCode('1' + c.slice(1)), null);
  assert.equal(CODE_LENGTH * 5, 80);
  // names: no control, invisible or direction-changing signs, single spaces, 20 signs at most (an emoji is one)
  assert.equal(cleanName('  Anna\u202e\u0000  von\tBerg\u200b '), 'Anna von Berg');
  assert.equal(cleanName('♛'.repeat(30)), '♛'.repeat(20));
  assert.equal(cleanName('😀😀'), '😀😀');
  assert.equal(cleanName(42), '');
  assert.equal(cleanChat(' gut\u202e gespielt\n\n!\u200b '), 'gut gespielt !');
  assert.equal(cleanChat('😀'.repeat(250)), '😀'.repeat(200));
  // the same code gives the same meeting point and key; another code neither
  const a = await keysOf(c), b = await keysOf(c), other = await keysOf(newCode());
  assert.match(a.topic, /^[0-9a-f]{64}$/);
  assert.equal(a.topic, b.topic);
  assert.notEqual(a.topic, other.topic);
  const box = await seal(a.key, { k: 'offer', sdp: 'v=0 …' });
  assert.deepEqual(await unseal(b.key, box), { k: 'offer', sdp: 'v=0 …' });
  assert.equal(await unseal(other.key, box), null, 'opened with the wrong key');
  const flip = (s, i) => s.slice(0, i) + (s[i] === 'A' ? 'B' : 'A') + s.slice(i + 1);
  assert.equal(await unseal(a.key, flip(box, box.length - 5)), null, 'a changed box');
  for (const junk of ['', '.', 'abc', 'a.b.c', null, 7, 'x'.repeat(50000)]) assert.equal(await unseal(a.key, junk), null);
  // a relay note: its id is the hash of its content, signed with the throwaway key (NIP-01)
  const { secretKey, publicKey } = schnorr.keygen();
  const ev = await nostrEvent({ secret: secretKey, pub: Buffer.from(publicKey).toString('hex') }, a.topic, box);
  const id = Buffer.from(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(JSON.stringify([0, ev.pubkey, ev.created_at, ev.kind, ev.tags, ev.content])))).toString('hex');
  assert.equal(ev.id, id);
  assert.ok(await schnorr.verifyAsync(Buffer.from(ev.sig, 'hex'), Buffer.from(ev.id, 'hex'), Buffer.from(ev.pubkey, 'hex')));
  assert.ok(ev.kind >= 20000 && ev.kind < 30000, 'an ephemeral kind');
  assert.deepEqual(ev.tags, [['x', a.topic]]);
  // messages: what may come in, and what must not
  const ok = [
    { t: 'hello', v: 1, name: 'Anna' },
    { t: 'game', fen: START_FEN, start: 'standard', base: 300000, inc: 3000, you: 'b' },
    { t: 'game', fen: fen960(0), start: '960', base: 0, inc: 0, you: 'w' },
    { t: 'move', ply: 0, uci: 'e2e4', left: 299000 }, { t: 'move', ply: 41, uci: 'a7a8q', left: null },
    { t: 'offer', what: 'draw', ply: 12 }, { t: 'answer', what: 'takeback', ply: 3, yes: false },
    { t: 'resign' }, { t: 'timeout' }, { t: 'flag' }, { t: 'abort' }, { t: 'bye' },
    { t: 'chat', text: 'Viel Glück! <b>x</b>' }, { t: 'chat', text: '😀'.repeat(200) }, { t: 'chat', say: 'gg' }, { t: 'chat', say: 'hi' },
    { t: 'ping', n: 1 }, { t: 'pong', n: 0 },
    { t: 'resume', ply: 0, tail: [], times: null }, { t: 'resume', ply: 3, tail: ['e2e4', 'e7e5', 'g1f3'], times: [299000, 300000] },
    { t: 'resume', ply: 120, tail: ['a2a3', 'h7h6', 'b2b3', 'g7g6', 'c2c3', 'f7f6', 'd2d3', 'e7e8q'], times: [0, 2e9] },
  ];
  // what the host sends for each kind of start: the editor's own positions too
  const ed = new Position('4k3/8/8/8/8/8/8/R3K2R w - - 0 1');
  ed.readCastling('KQ');
  for (const fen of [START_FEN, fen960(518), fen960(959), ...Array.from({ length: 30 }, (_, i) => fen960(i * 31)), ed.fen()]) {
    ok.push({ t: 'game', fen, start: 'custom', base: 180 * 60000, inc: 60000, you: 'w' });
  }
  for (const m of ok) assert.deepEqual(parseMessage(JSON.stringify(m)), m, JSON.stringify(m));
  const bad = [
    'null', '[]', '"move"', '{}', '{"t":"toString"}', '{"t":"__proto__"}', '{"t":"constructor"}', 'not json',
    { t: 'move', ply: 0, uci: 'e2e9', left: 1 }, { t: 'move', ply: 0, uci: 'e2e4<img src=x>', left: 1 }, { t: 'move', ply: -1, uci: 'e2e4', left: 1 },
    { t: 'move', ply: 0.5, uci: 'e2e4', left: 1 }, { t: 'move', ply: 0, uci: 'e2e4', left: -5 }, { t: 'move', ply: 0, uci: 'e2e4', left: '1' },
    { t: 'move', ply: 0, uci: 'e2e4' }, { t: 'move', ply: 0, uci: 'e7e8k', left: null }, { t: 'hello', v: '1', name: 'x' }, { t: 'hello', v: 1, name: 'x'.repeat(201) },
    { t: 'game', fen: '8/8/8/8/8/8/8/8 w - - 0 1', start: 'custom', base: 0, inc: 0, you: 'w' }, // no kings
    { t: 'game', fen: START_FEN.replace(' w ', ' x '), start: 'standard', base: 0, inc: 0, you: 'w' },
    { t: 'game', fen: START_FEN + ' extra', start: 'standard', base: 0, inc: 0, you: 'w' },
    { t: 'game', fen: START_FEN, start: 'standard', base: 1000, inc: 0, you: 'w' }, { t: 'game', fen: START_FEN, start: 'standard', base: 0, inc: 2000, you: 'w' },
    { t: 'game', fen: START_FEN, start: 'standard', base: 60000, inc: 0, you: 'white' }, { t: 'game', fen: START_FEN, start: 'odd', base: 0, inc: 0, you: 'w' },
    { t: 'game', fen: START_FEN, start: 'standard', base: 90000, inc: 0, you: 'w' }, { t: 'game', fen: START_FEN, start: 'standard', base: 60000, inc: 1500, you: 'w' },
    { t: 'game', fen: START_FEN, start: 'standard', base: '60000', inc: 0, you: 'w' }, { t: 'game', fen: START_FEN, start: 'standard', base: 60000, inc: [1000], you: 'w' },
    { t: 'game', fen: START_FEN, start: 'standard', base: 181 * 60000, inc: 0, you: 'w' }, { t: 'move', ply: 20001, uci: 'e2e4', left: 1 },
    { t: 'offer', what: 'everything', ply: 1 }, { t: 'answer', what: 'draw', ply: 1, yes: 'yes' }, { t: 'answer', what: 'draw', ply: 1 },
    { t: 'chat' }, { t: 'chat', text: 5 }, { t: 'chat', say: 'toString' }, { t: 'chat', say: 'gg', text: 'x' }, { t: 'chat', text: 'x'.repeat(401) },
    { t: 'ping' }, { t: 'ping', n: -1 }, { t: 'pong', n: 1.5 }, { t: 'ping', n: '1' },
    { t: 'resume', ply: 2, tail: ['e2e4'], times: null }, { t: 'resume', ply: 9, tail: Array(9).fill('e2e4'), times: null }, // the tail is the last 8, no more, no less
    { t: 'resume', ply: 1, tail: ['e2e9'], times: null }, { t: 'resume', ply: 1, tail: 'e2e4', times: null }, { t: 'resume', ply: 0, tail: [] },
    { t: 'resume', ply: 0, tail: [], times: [1] }, { t: 'resume', ply: 0, tail: [], times: [1, -1] }, { t: 'resume', ply: 0, tail: [], times: [1, '2'] },
  ];
  for (const m of bad) assert.equal(parseMessage(typeof m === 'string' ? m : JSON.stringify(m)), null, JSON.stringify(m));
  assert.equal(parseMessage(JSON.stringify({ t: 'hello', v: 1, name: 'x', pad: 'y'.repeat(1000) })), null, 'too long');
  // the key for one game (ECDH): both sides come to the same topic, each direction has its own key, others open nothing
  const [hp, gp, xp] = await Promise.all([ecdhPair(), ecdhPair(), ecdhPair()]);
  const hs = await sessionOf(c, hp.priv, gp.pub, 'host'), gs = await sessionOf(c, gp.priv, hp.pub, 'guest');
  assert.equal(hs.topic, gs.topic);
  assert.notEqual(hs.topic, a.topic);
  assert.deepEqual(await unseal(gs.in, await seal(hs.out, { s: 1 })), { s: 1 });
  assert.deepEqual(await unseal(hs.in, await seal(gs.out, { s: 2 })), { s: 2 });
  assert.equal(await unseal(hs.in, await seal(hs.out, { s: 3 })), null, 'a side cannot be made to read its own notes');
  const xs = await sessionOf(c, xp.priv, hp.pub, 'guest'), ys = await sessionOf(newCode(), gp.priv, hp.pub, 'guest');
  assert.notEqual(xs.topic, hs.topic); assert.equal(await unseal(xs.in, await seal(hs.out, {})), null, 'another key pair');
  assert.notEqual(ys.topic, hs.topic); assert.equal(await unseal(ys.in, await seal(hs.out, {})), null, 'another code');
  for (const junk of [undefined, '', 'abc', 'A'.repeat(88), hp.pub + '!', 7]) assert.equal(await sessionOf(c, gp.priv, junk, 'guest'), null);
  // the way round through the relays, over a relay that loses, repeats and reorders notes: everything arrives, in order, once
  {
    const side = () => ({ fn: null, on(t, fn) { this.fn = fn; }, off() { this.fn = null; } });
    const ends = [side(), side()];
    let n = 0;
    ends.forEach((me, i) => {
      me.post = async (topic, box) => {
        const to = ends[1 - i], k = ++n;
        if (k <= 30 && k % 4 === 3) return box; // lost
        for (const d of k % 5 === 0 ? [5, 25] : [Math.random() * 30]) setTimeout(() => to.fn?.(box), d); // late, and sometimes twice
        return box;
      };
    });
    const [lh, lg] = [relayLink(ends[0], hs), relayLink(ends[1], gs)];
    const got = [[], []], states = [];
    lh.listen((m) => got[0].push(m.ply), (st) => states.push(st));
    lg.listen((m) => got[1].push(m.ply), (st) => states.push(st));
    for (let i = 0; i < 12; i++) { lh.send({ t: 'move', ply: i * 2, uci: 'e2e4', left: null }); lg.send({ t: 'move', ply: i * 2 + 1, uci: 'e7e5', left: null }); }
    const t0 = Date.now();
    while ((got[0].length < 12 || got[1].length < 12) && Date.now() - t0 < 8000) await new Promise((r) => setTimeout(r, 50));
    assert.deepEqual(got[1], Array.from({ length: 12 }, (_, i) => i * 2), 'the guest got every move of the host, in order, once');
    assert.deepEqual(got[0], Array.from({ length: 12 }, (_, i) => i * 2 + 1), 'and the host every move of the guest');
    lg.close(); // the goodbye: the host hears that the guest left
    await new Promise((r) => setTimeout(r, 100));
    assert.deepEqual(states, ['closed', 'left']);
    assert.ok(lh.over && lg.over);
    console.log('relay link ok in', Date.now() - t0, 'ms');
  }
  // open games: what a call may say, and that the host keeps to it
  {
    const call = { base: 600000, inc: 5000, start: 'standard', rule: '', you: 'b' }, text = (more) => JSON.stringify({ k: 'call', v: PROTOCOL, ...call, ...more });
    assert.deepEqual(parseCall(text({ text: '<img src=x>', key: 'x' })), call, 'only the terms are taken over');
    assert.deepEqual(parseCall(text({ base: 0, inc: 0, start: '960', rule: 'hill', you: 'r' })), { base: 0, inc: 0, start: '960', rule: 'hill', you: 'r' });
    for (const x of [{ v: PROTOCOL + 1 }, { k: 'over' }, { base: 0 }, { base: 1000 }, { base: '600000' }, { inc: -1000 }, { start: 'x' }, { start: '__proto__' }, { rule: 'toString' }, { rule: null }, { you: 'white' }, { pad: 'x'.repeat(300) }]) {
      assert.equal(parseCall(text(x)), null, JSON.stringify(x));
    }
    for (const x of ['null', '[]', '"call"', 'not json', '', undefined, 7]) assert.equal(parseCall(x), null);
    const game = { fen: START_FEN, base: 600000, inc: 5000, you: 'b' }, says = (c, g) => keepsWord({ ...call, ...c }, { ...game, ...g });
    assert.ok(says() && says({ you: 'r' }) && says({ you: 'r' }, { you: 'w' }));
    assert.ok(says({ start: '960' }, { fen: fen960(7) }) && says({ start: '960', rule: 'hill' }, { fen: fen960(518) + ' hill' }) && says({ start: 'custom' }, { fen: '4k3/8/8/8/8/8/8/R3K2R w KQ - 0 1' }));
    for (const [c, g] of [[{}, { you: 'w' }], [{}, { base: 60000 }], [{}, { inc: 0 }], [{}, { fen: START_FEN + ' hill' }], [{ rule: '3check' }, {}], [{}, { fen: fen960(7) }], [{ start: '960' }, { fen: '4k3/8/8/8/8/8/8/R3K2R w KQ - 0 1' }]]) {
      assert.equal(says(c, g), false, JSON.stringify([c, g]));
    }
    // the code two strangers come to from each other's public key, and nobody else; a signature stands for its own note only
    const [h, g, x] = [0, 0, 0].map(() => { const k = schnorr.keygen(); return { secret: k.secretKey, pub: Buffer.from(k.publicKey).toString('hex') }; });
    const own = await codeBetween(h.secret, g.pub);
    assert.equal(readCode(own), own);
    assert.equal(await codeBetween(g.secret, h.pub), own);
    assert.notEqual(await codeBetween(x.secret, h.pub), own);
    for (const junk of ['', 'zz', 'f'.repeat(64), undefined]) assert.equal(await codeBetween(h.secret, junk), null, String(junk));
    const note = await nostrEvent(h, 'a'.repeat(64), text());
    assert.ok(await genuine(note));
    for (const wrong of [{ content: text({ base: 60000 }) }, { pubkey: x.pub }, { created_at: note.created_at + 60 }, { sig: '0'.repeat(128) }, { sig: 5 }, { pubkey: null }]) assert.equal(await genuine({ ...note, ...wrong }), false, JSON.stringify(wrong));
    // a whole meeting over one relay (in memory): listed, taken by the first guest, gone from the list. There is no WebRTC
    // here, so anything but the way round would fail
    const hub = new Set(), sent = [], relays = config.relays, usual = globalThis.WebSocket;
    globalThis.WebSocket = class {
      constructor() { Object.assign(this, { readyState: 0, topics: [] }); setTimeout(() => { if (this.readyState) return; this.readyState = 1; hub.add(this); this.onopen(); }); }
      send(data) {
        const m = JSON.parse(data);
        if (m[0] === 'REQ') Object.assign(this, { sub: m[1], topics: m[2]['#x'] }); else { sent.push(m[1]); this.pass(m[1]); }
      }
      pass(note) { for (const ws of hub) if (ws.topics.includes(note.tags[0][1])) setTimeout(() => ws.onmessage({ data: JSON.stringify(['EVENT', ws.sub, note]) })); }
      close() { this.readyState = 3; hub.delete(this); setTimeout(() => this.onclose()); }
    };
    config.relays = ['wss://one'];
    const until = async (fn, what) => { const t0 = Date.now(); while (!fn()) { assert.ok(Date.now() - t0 < 6000, what); await new Promise((r) => setTimeout(r, 20)); } };
    let list = [];
    const steps = [], seen = openGames((l) => { list = l; }), offer = offerGame(call, (k) => steps.push(k));
    await until(() => list.length, 'the game is listed');
    assert.deepEqual(list.map(({ base, inc, start, rule, you }) => ({ base, inc, start, rule, you })), [call]);
    const first = sent.find((n) => parseCall(n.content)), [ws] = hub;
    ws.pass({ ...first, id: undefined }); // forged or changed notes are not listed: no id, another content, another's key
    ws.pass({ ...first, content: text({ base: 60000 }) });
    const forged = await nostrEvent(x, first.tags[0][1], text({ base: 60000 }));
    ws.pass({ ...forged, sig: first.sig });
    const early = takeGame(list[0], () => {}); // gives up at once: its place must not stay taken
    early.cancel();
    await assert.rejects(early.ready, /cancelled/);
    const guest = takeGame(list[0], () => {}), late = takeGame(list[0], () => {});
    const { link, code } = await guest.ready;
    link.send({ t: 'hello', v: PROTOCOL, name: '' }); // its first word decides
    const met = await offer.ready;
    assert.equal(met.code, code);
    assert.deepEqual([met.link.via, link.via], ['relay', 'relay']);
    await assert.rejects(late.ready.then(({ link: l }) => { l.drop(); throw new Error('nobody'); }), /nobody/); // too late, or left without an answer
    await until(() => !list.length, 'a game taken leaves the list');
    assert.ok(steps[0] === 'relays' && steps.includes('open') && steps.includes('guest'), steps.join());
    assert.ok(!sent.some((n) => /v=0|candidate/.test(n.content)), 'no address goes out');
    link.close(); met.link.close(); seen.close();
    await until(() => !hub.size, 'every connection is closed in the end');
    Object.assign(globalThis, { WebSocket: usual });
    config.relays = relays;
    console.log('open games ok');
  }
  // the ping: answered by the other side's link itself, never handed to the game
  {
    const a = new Link('direct', (x) => b.receive(x), () => {}), b = new Link('direct', (x) => setTimeout(() => a.receive(x), 20), () => {});
    const seen = [], rtts = [];
    a.listen((m) => seen.push(m), () => {});
    b.listen((m) => seen.push(m), () => {});
    a.onrtt = (ms) => rtts.push(ms);
    a.ping();
    a.ping(); // the first answer is then out of date
    await new Promise((r) => setTimeout(r, 60));
    assert.equal(rtts.length, 1, 'only the newest ping counts');
    assert.ok(rtts[0] >= 15 && a.rtt === rtts[0], 'there and back: ' + rtts[0]);
    assert.deepEqual(seen, [], 'pings and pongs stay in the links');
  }
  // why no relay answers: from the relays' own answers and the desktop app's check of the same hosts
  {
    const none = [{ host: 'nos.lol', open: null, ping: null, fail: true, done: true }];
    const host = (x) => ({ host: 'nos.lol', relay: true, https: 200, ...x }), gh = (x) => ({ host: 'api.github.com', relay: false, https: 200, ...x });
    const check = (hosts, more) => ({ online: true, proxy: 'DIRECT', hosts, ...more });
    const cases = [
      [[{ ...none[0], open: 300, ping: 80, fail: false }], null, 'ok'],
      [none, null, 'unknown'],
      [none, check([host(), gh()], { online: false }), 'offline'],
      [none, check([host({ https: undefined, httpsError: 'net::ERR_NETWORK_ACCESS_DENIED' }), gh({ https: undefined, httpsError: 'net::ERR_NETWORK_ACCESS_DENIED' })]), 'firewall'],
      [none, check([host({ https: undefined, httpsError: 'net::ERR_CERT_DATE_INVALID' }), gh()]), 'clock'],
      [none, check([host({ issuer: 'Some Antivirus Root', knownRoot: false, tls: 'OK' }), gh()]), 'intercept'],
      [none, check([host({ https: undefined, httpsError: 'net::ERR_CERT_AUTHORITY_INVALID', tls: 'net::ERR_CERT_AUTHORITY_INVALID' }), gh()]), 'intercept'],
      [none, check([host(), gh()], { proxy: 'PROXY 10.0.0.1:8080' }), 'proxy'],
      [none, check([host(), gh()]), 'websocket'],
      [none, check([host({ https: undefined, httpsError: 'net::ERR_CONNECTION_TIMED_OUT' }), gh()]), 'filter'],
      [none, check([host({ https: undefined, dnsError: 'net::ERR_NAME_NOT_RESOLVED', httpsError: 'net::ERR_NAME_NOT_RESOLVED' }), gh({ https: undefined, dnsError: 'net::ERR_NAME_NOT_RESOLVED', httpsError: 'net::ERR_NAME_NOT_RESOLVED' })]), 'dns'],
      [none, check([host({ https: undefined, httpsError: 'timeout' }), gh({ https: undefined, httpsError: 'timeout' })]), 'blocked'],
    ];
    for (const [probe, c, key] of cases) assert.equal(diagnose(probe, c).key, key, key);
    assert.equal(diagnose(none, cases[5][1]).issuer, 'Some Antivirus Root');
    const text = netReport(none, cases[8][1]);
    assert.match(text, /^online: yes · proxy: DIRECT\nnos\.lol · WSS – · DNS ok · HTTPS 200\napi\.github\.com · DNS ok · HTTPS 200$/, text);
  }
  // the relays the game talks to are the ones the desktop app lets it reach (electron/main.cjs)
  const main = readFileSync(new URL('../electron/main.cjs', import.meta.url), 'utf8');
  assert.deepEqual(JSON.parse(/const RELAYS = (\[[^\]]*\])/.exec(main)?.[1].replace(/'/g, '"') ?? '[]'), config.relays);
  assert.deepEqual([[60, 0], [180, 2], [600, 0], [900, 10], [1800, 0]].map(([base, inc]) => Math.round(patienceOf({ base: base * 1000, inc: inc * 1000 }) / 1000)).concat(patienceOf(null) / 1000),
    [8, 16, 30, 59, 60, 60], 'after a break a fast game waits only briefly');
  console.log('online ok');
}

console.log('ALL TESTS PASSED');
