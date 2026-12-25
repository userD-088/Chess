// Stockfish judges the games. It is a program of its own under the GNU GPL, shipped unchanged in public/stockfish and
// spoken to only in UCI, the text protocol of chess programs. The computer opponent and the hints stay with our own engine.
import { MATE } from './engine/search.js';

// One line of its thoughts: { k: which of the best moves, 1 first, uci, score for the side to move }, or null. A score
// it was still working on (a "lowerbound" or "upperbound") is its best guess.
export function readInfo(line) {
  const m = /^info .*\bscore (cp|mate) (-?\d+)/.exec(line);
  if (!m) return null;
  const n = +m[2]; // a mate counts moves, ours plies
  return { k: +(/ multipv (\d+)/.exec(line)?.[1] ?? 1), uci: / pv (\S+)/.exec(line)?.[1] ?? null, score: m[1] === 'cp' ? n : n > 0 ? MATE + 1 - 2 * n : -MATE - 2 * n };
}

// Answers the 'analyse' requests of engine/worker.js the same way, and adds the second and third best move of each
// position: { ply, score, best, alts: [[uci, score], …] }, scores from white's point of view.
export class Stockfish {
  constructor() {
    this.worker = new Worker('./stockfish/stockfish-19-lite-single.js');
    this.worker.onerror = () => this.onerror();
    this.silent = setTimeout(() => this.onerror(), 12000); // it says nothing when its own file does not load
    this.worker.onmessage = ({ data }) => { clearTimeout(this.silent); this.hear(String(data)); };
    for (const c of ['uci', 'setoption name UCI_Chess960 value true', 'setoption name MultiPV value 3']) this.worker.postMessage(c);
  }

  postMessage(job) { this.job = { ...job, plies: [...job.plies] }; this.next(); }
  terminate() { clearTimeout(this.silent); this.worker.terminate(); }

  next() {
    const { startFen, ucis, plies, nodes, timeMs } = this.job;
    if (!plies.length) return this.onmessage({ data: { done: true } });
    this.lines = [];
    this.worker.postMessage(`position fen ${startFen} moves ${ucis.slice(0, plies[0]).join(' ')}`);
    this.worker.postMessage(`go nodes ${nodes} movetime ${timeMs}`);
  }

  hear(line) {
    const x = readInfo(line);
    if (x) { // it names all its best moves together, the first one first
      if (x.k === 1) this.lines = [];
      this.lines.push(x);
    } else if (line.startsWith('bestmove')) {
      this.lines.sort((a, b) => b.score - a.score); // stopped halfway through a depth, some scores are of the one before
      const ply = this.job.plies.shift(), white = (ply % 2 === 0) === (this.job.startFen.split(' ')[1] !== 'b');
      const [{ uci, score }, ...alts] = this.lines.map((l) => ({ ...l, score: white ? l.score : -l.score }));
      this.onmessage({ data: { ply, score, best: uci, alts: alts.map((l) => [l.uci, l.score]) } });
      this.next();
    }
  }
}
