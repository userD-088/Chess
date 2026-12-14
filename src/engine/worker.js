// Runs the search off the main thread so the 3D view stays smooth while the computer thinks.
import { Game } from './game.js';
import { Searcher, levelOptions } from './search.js';
import { toUci, WHITE, START_FEN } from './chess.js';

const searcher = new Searcher();
self.onmessage = ({ data }) => {
  // game review: score the positions after the given numbers of moves, from white's point of view
  if (data.type === 'analyse') {
    for (const ply of data.plies) {
      const g = new Game(data.startFen, data.ucis.slice(0, ply));
      const r = searcher.search(g.pos, { depth: data.depth, timeMs: data.timeMs, gameHashes: g.hashes.slice(0, -2) });
      self.postMessage({ ply, score: g.pos.side === WHITE ? r.score : -r.score, best: r.move ? toUci(r.move) : null });
    }
    self.postMessage({ done: true });
    return;
  }
  const g = new Game(data.startFen, data.ucis);
  // the opening variety is for the usual start only: a shuffled or set-up position needs the full search
  const opts = data.level ? levelOptions(data.level, data.startFen === START_FEN ? g.pos.fullmove : Infinity) : data.opts;
  const r = searcher.search(g.pos, { ...opts, gameHashes: g.hashes.slice(0, -2) });
  self.postMessage({ id: data.id, uci: r.move ? toUci(r.move) : null, score: r.score, depth: r.depth });
};
