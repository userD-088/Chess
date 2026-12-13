// Runs the search off the main thread so the 3D view stays smooth while the computer thinks.
import { Game } from './game.js';
import { Searcher, levelOptions } from './search.js';
import { toUci } from './chess.js';

const searcher = new Searcher();
self.onmessage = ({ data }) => {
  const g = new Game(data.startFen, data.ucis);
  const opts = data.level ? levelOptions(data.level, g.pos.fullmove) : data.opts;
  const r = searcher.search(g.pos, { ...opts, gameHashes: g.hashes.slice(0, -2) });
  self.postMessage({ id: data.id, uci: r.move ? toUci(r.move) : null, score: r.score, depth: r.depth });
};
