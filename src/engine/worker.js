// Runs the search off the main thread so the 3D view stays smooth while the computer thinks.
import { Game } from './game.js';
import { Searcher, levelOptions } from './search.js';
import { toUci, WHITE } from './chess.js';

const searcher = new Searcher();
self.onmessage = ({ data }) => {
  // game review: score the positions after moves from..to-1, from white's point of view
  if (data.type === 'analyse') {
    for (let ply = data.from; ply < data.to; ply++) {
      const g = new Game(data.startFen, data.ucis.slice(0, ply));
      const r = searcher.search(g.pos, { depth: data.depth, timeMs: data.timeMs, gameHashes: g.hashes.slice(0, -2) });
      self.postMessage({ ply, score: g.pos.side === WHITE ? r.score : -r.score, best: r.move ? toUci(r.move) : null });
    }
    self.postMessage({ done: true });
    return;
  }
  const g = new Game(data.startFen, data.ucis);
  const opts = data.level ? levelOptions(data.level, g.pos.fullmove) : data.opts;
  const r = searcher.search(g.pos, { ...opts, gameHashes: g.hashes.slice(0, -2) });
  self.postMessage({ id: data.id, uci: r.move ? toUci(r.move) : null, score: r.score, depth: r.depth });
};
