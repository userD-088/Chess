import { VARIANTS } from './engine/chess.js';
import { Stockfish } from './stockfish.js';

// Main-thread side of the AI worker. A new request (or cancel) abandons the old one by restarting the worker.
export class AI {
  constructor() { this.id = 0; this.spawn(); }

  spawn() {
    this.worker = new Worker(new URL('./engine/worker.js', import.meta.url), { type: 'module' });
    this.worker.onmessage = ({ data }) => {
      if (data.id !== this.id || !this.pending) return;
      const done = this.pending;
      this.pending = null;
      done(data);
    };
  }

  // request: { startFen, ucis, level } or { startFen, ucis, opts }. Resolves to { uci, score } (score for the side to
  // move; uci null when it has no move), or null if cancelled.
  think(request) {
    this.cancel();
    return new Promise((resolve) => {
      this.pending = resolve;
      this.worker.postMessage({ ...request, id: ++this.id });
    });
  }

  cancel() {
    if (!this.pending) return;
    const done = this.pending;
    this.pending = null;
    this.worker.terminate();
    this.spawn();
    done(null);
  }
}

// Scores a game's positions with Stockfish on several workers at once: `plies` (default all, 0..n), in chunks of
// neighbours so each worker's hash table helps with the next one. onEval(ply, score, best, alts) fires as positions
// finish; `done` resolves true when all have. A position gets `nodes`, on a slow computer at most `timeMs`. `workers`
// caps the number of workers (a game in progress leaves room for the computer's search).
// Our own engine does it (without alts) for the variants, whose rules Stockfish does not know, and should it not run.
export function analyseGame({ startFen, ucis, plies = Array.from({ length: ucis.length + 1 }, (_, i) => i) }, onEval, { nodes = 500e3, timeMs = 1000, workers: max = 6 } = {}) {
  const n = plies.length, CHUNK = 6;
  const count = Math.max(1, Math.min(max, (navigator.hardwareConcurrency || 4) - 1, Math.ceil(n / CHUNK)));
  let own = VARIANTS.includes(startFen.split(' ')[6]), workers = [], next, busy, finish;
  const done = new Promise((r) => { finish = r; });
  const stop = () => { workers.forEach((w) => w.terminate()); workers = []; };
  const feed = (w) => {
    if (next < n) {
      const chunk = plies.slice(next, next + CHUNK);
      next += chunk.length;
      return w.postMessage({ type: 'analyse', startFen, ucis, plies: chunk, depth: 64, nodes, timeMs });
    }
    w.terminate();
    if (--busy === 0) finish(true);
  };
  const start = () => {
    next = 0;
    busy = count;
    workers = Array.from({ length: count }, () => (own ? new Worker(new URL('./engine/worker.js', import.meta.url), { type: 'module' }) : new Stockfish()));
    for (const w of workers) {
      w.onmessage = ({ data }) => { if (!workers.includes(w)) return; if (data.done) feed(w); else onEval(data.ply, data.score, data.best, data.alts); };
      w.onerror = () => { if (!workers.includes(w)) return; stop(); if (own) finish(false); else { own = true; start(); } };
      feed(w);
    }
  };
  start();
  return { done, cancel() { stop(); finish(false); } };
}
