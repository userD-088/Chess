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
