// Main-thread side of the AI worker. A new request (or cancel) abandons the old one by restarting the worker.
export class AI {
  constructor() { this.id = 0; this.spawn(); }

  spawn() {
    this.worker = new Worker(new URL('./engine/worker.js', import.meta.url), { type: 'module' });
    this.worker.onmessage = ({ data }) => {
      if (data.id !== this.id || !this.pending) return;
      const done = this.pending;
      this.pending = null;
      done(data.uci);
    };
  }

  // request: { startFen, ucis, level } or { startFen, ucis, opts }. Resolves to a UCI move, or null if cancelled.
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

// Reviews a whole game on several workers at once (positions 0..n, in chunks so each worker's hash table helps
// with the next position). onEval(ply, score, best) fires as positions finish; `done` resolves true when all have.
// shortcut: our own engine at 0.7 s a position judges less surely than Stockfish; bundle a Stockfish WASM build if verdicts feel off.
export function analyseGame({ startFen, ucis }, onEval, { timeMs = 700 } = {}) {
  const n = ucis.length + 1, CHUNK = 6;
  const count = Math.max(1, Math.min(6, (navigator.hardwareConcurrency || 4) - 1, Math.ceil(n / CHUNK)));
  let next = 0, busy = count, stopped = false, finish;
  const done = new Promise((r) => { finish = r; });
  const workers = Array.from({ length: count }, () => new Worker(new URL('./engine/worker.js', import.meta.url), { type: 'module' }));
  const feed = (w) => {
    if (next < n) {
      const from = next;
      next = Math.min(n, next + CHUNK);
      return w.postMessage({ type: 'analyse', startFen, ucis, from, to: next, depth: 64, timeMs });
    }
    w.terminate();
    if (--busy === 0) finish(true);
  };
  for (const w of workers) {
    w.onmessage = ({ data }) => { if (stopped) return; if (data.done) feed(w); else onEval(data.ply, data.score, data.best); };
    w.onerror = () => { if (!stopped) { stopped = true; workers.forEach((x) => x.terminate()); finish(false); } };
    feed(w);
  }
  return { done, cancel() { if (stopped) return; stopped = true; workers.forEach((w) => w.terminate()); finish(false); } };
}
