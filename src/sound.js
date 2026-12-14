// Sound effects: recordings of real wooden chess pieces, a chess clock and a page (CC0, see CREDITS.txt),
// plus small mallet chimes for check, game start/end and low time, synthesised here.
const FILES = ['move1', 'move2', 'move3', 'heavy', 'capture', 'clock', 'page'];

export class Sound {
  constructor(volume = 0.7) { this.volume = volume; this.ctx = null; this.buf = {}; }

  setVolume(v) { this.volume = v; if (this.master) this.master.gain.value = v; }

  // Audio may only start after a user gesture; call from input handlers. The recordings load on the first call.
  unlock() {
    if (!this.ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      this.ctx = new AC();
      this.master = this.ctx.createGain();
      this.master.gain.value = this.volume;
      this.master.connect(this.ctx.destination);
      for (const n of FILES) {
        fetch(`./sounds/${n}.wav`).then((r) => r.arrayBuffer()).then((b) => this.ctx.decodeAudioData(b))
          .then((a) => { this.buf[n] = a; }).catch(() => {}); // a missing file only silences that sound
      }
    }
    if (this.ctx.state === 'suspended') this.ctx.resume();
  }

  ready() { return this.ctx && this.volume > 0; }

  play(name, { at = 0, gain = 1, rate = 1, lowpass = 0 } = {}) {
    const b = this.buf[name];
    if (!this.ready() || !b) return;
    const c = this.ctx, src = c.createBufferSource();
    src.buffer = b;
    src.playbackRate.value = rate;
    const g = c.createGain();
    g.gain.value = gain;
    let out = src;
    if (lowpass) { const f = c.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = lowpass; out = out.connect(f); }
    out.connect(g).connect(this.master);
    src.start(c.currentTime + at);
  }

  // A soft mallet note: the fundamental plus the bright fourth partial of a wooden bar, both dying away fast.
  note(freq, at = 0, gain = 0.1, dur = 0.5) {
    if (!this.ready()) return;
    const c = this.ctx, t = c.currentTime + at;
    [[1, 1, dur], [3.93, 0.22, dur * 0.3]].forEach(([k, amp, d]) => {
      const o = c.createOscillator();
      o.frequency.value = freq * k;
      const g = c.createGain();
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(gain * amp, t + 0.006);
      g.gain.exponentialRampToValueAtTime(0.0001, t + d);
      o.connect(g).connect(this.master);
      o.start(t); o.stop(t + d + 0.05);
    });
  }

  // own moves vary a little; the opponent's (the computer's) have their own, slightly lower knock
  move(opponent = false) {
    if (opponent) this.play('move3', { rate: 0.95 });
    else this.play(Math.random() < 0.5 ? 'move1' : 'move2', { rate: 0.98 + Math.random() * 0.04 });
  }
  capture() { this.play('capture', { gain: 0.55 }); this.play('move2', { gain: 0.5, rate: 0.9 }); }
  castle() { this.play('move1'); this.play('move2', { at: 0.12, gain: 0.85, rate: 1.04 }); }
  check() { this.note(1568, 0.04, 0.05, 0.4); this.note(2349, 0.04, 0.025, 0.3); }
  promote() { this.note(1047, 0.05, 0.07, 0.35); this.note(1568, 0.15, 0.07, 0.5); }
  clockPress() { this.play('clock', { gain: 0.8 }); }
  lowTime() { this.note(1760, 0, 0.07, 0.2); this.note(1760, 0.17, 0.07, 0.25); }
  illegal() { this.play('heavy', { gain: 0.3, rate: 0.7, lowpass: 650 }); }
  start() { this.note(784, 0, 0.09); this.note(1047, 0.13, 0.09, 0.7); }
  end() { this.note(1047, 0, 0.09); this.note(784, 0.15, 0.09, 0.9); }
  topple() { this.play('heavy', { rate: 0.92 }); }
  page() { this.play('page', { rate: 0.95 + Math.random() * 0.1 }); }
  // shortcut: placeholders until the recordings for pens and the ticking clock are in
  write() {}
  tick() {}
}
