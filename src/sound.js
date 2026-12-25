// Sound effects: recordings of real chess pieces of each material, a chess clock, pens on paper and a page (CC0, see
// CREDITS.txt), plus small mallet chimes for check, game start/end and low time, synthesised here.
// The knock of a piece put down, by the set's material: three takes each.
const HITS = {
  wood: ['move1', 'move2', 'move3'], marble: ['stone1', 'stone2', 'stone3'], glass: ['glass1', 'glass2', 'glass3'],
  metal: ['metal1', 'metal2', 'metal3'], plastic: ['plastic1', 'plastic2', 'plastic3'],
};
HITS.gold = HITS.metal; HITS.jade = HITS.marble;
// pens are recorded at the same loudness; a pencil is softer than a quill on paper
const PEN_GAIN = { pencil: 0.55, ballpoint: 0.7, fountain: 0.75, quill: 0.8 };
// the things on the table, put down where the player arranged them: the book thuds, the cup clinks like stone
const PROP_HIT = { books: ['book', {}], cup: ['stone2', { gain: 0.6, rate: 0.85 }], clock: ['heavy', { gain: 0.55 }], sheet: ['move2', { gain: 0.6, rate: 0.85 }], lamp: ['metal2', { gain: 0.5, rate: 0.8 }] };
const FILES = [...new Set([...Object.values(HITS).flat(), 'heavy', 'capture', 'clock', 'page', 'tick', 'book', ...Object.keys(PEN_GAIN)])];

// What sounds in the background, made of noise: rain on leaves and a window sill, or a wood fire. The noise goes through
// its filter twice, so the filter ends as it began and the loop has no seam; drops and cracks that reach past the end go
// on at the start.
export const AMBIENCES = {
  // a steady rush (pink noise without its rumble) that swells a little, and single drops, few of them near
  rain(n, rate) {
    const d = rush(n, 0.15, (s, w) => {
      s[0] = 0.99765 * s[0] + w * 0.099; s[1] = 0.963 * s[1] + w * 0.2965; s[2] = 0.57 * s[2] + w * 1.0527;
      const pink = s[0] + s[1] + s[2] + w * 0.1848;
      s[3] += 0.045 * (pink - s[3]);
      return s[4] += 0.5 * (0.06 * (pink - s[3]) - s[4]); // without the edge of plain noise
    });
    for (let k = 0; k < (60 * n) / rate; k++) {
      const pitch = (2 * Math.PI * (1500 + 4500 * Math.random())) / rate;
      grain(d, Math.random() * n, rate * (0.0015 + 0.005 * Math.random()), 0.015 + 0.13 * Math.random() ** 6, (i) => Math.sin(pitch * i));
    }
    return d;
  },
  // the low breath of the flames under a faint hiss, and the wood: now and then a crack with a shower of small ones
  fire(n, rate) {
    const d = rush(n, 0.5, (s, w) => {
      s[0] += 0.04 * (w - s[0]); s[1] += 0.02 * (s[0] - s[1]); s[2] += 0.004 * (s[1] - s[2]); s[3] += 0.3 * (w - s[3]);
      return 0.5 * (s[1] - s[2]) + 0.005 * (w - s[3]);
    });
    for (let k = 0; k < (1.3 * n) / rate; k++) {
      const start = Math.random() * n, loud = 0.05 + 0.5 * Math.random() ** 3;
      for (let j = 0, m = 1 + 14 * Math.random() ** 2; j < m; j++) {
        const pitch = (2 * Math.PI * (500 + 2500 * Math.random())) / rate;
        grain(d, start + j * rate * 0.09 * Math.random(), rate * (0.0006 + 0.004 * Math.random()), (j ? 0.35 * Math.random() : 1) * loud,
          (i) => 0.6 * (Math.random() * 2 - 1) + 0.4 * Math.sin(pitch * i));
      }
    }
    return d;
  },
};
function rush(n, swell, filter) {
  const w = new Float32Array(n), d = new Float32Array(n), s = [0, 0, 0, 0, 0], a = Math.random() * 7, b = Math.random() * 7, step = (2 * Math.PI) / n;
  for (let i = 0; i < n; i++) filter(s, w[i] = Math.random() * 2 - 1);
  for (let i = 0; i < n; i++) d[i] = filter(s, w[i]) * (1 + (swell * (Math.sin(3 * step * i + a) + Math.sin(7 * step * i + b))) / 2); // whole waves in the loop
  return d;
}
function grain(d, at, dying, loud, wave) {
  for (let i = 0, k = Math.floor(at); i < 6 * dying; i++) d[(k + i) % d.length] += loud * wave(i) * Math.exp(-i / dying);
}

export class Sound {
  constructor(volume = 0.7) { this.volume = volume; this.ctx = null; this.buf = {}; this.hits = HITS.wood; this.bg = { kind: 'off' }; this.wanted = ['off', 0]; }

  // the pieces' material: marble, wood, metal, glass or plastic
  setMaterial(set) { this.hits = HITS[set] || HITS.wood; }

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
      this.setAmbience(...this.wanted);
    }
    if (this.ctx.state === 'suspended') this.ctx.resume();
  }

  // The background, 'off', 'rain' or 'fire', fading over into the next; before the first gesture it is only noted down.
  setAmbience(kind, volume) {
    this.wanted = [kind, volume];
    if (!this.ctx) return;
    const t = this.ctx.currentTime;
    if (this.bg.kind !== kind) {
      this.bg.gain?.gain.setTargetAtTime(0, t, 0.4);
      this.bg.src?.stop(t + 3);
      this.bg = kind === 'off' ? { kind } : { kind, ...this.loop(kind) };
    }
    this.bg.gain?.gain.setTargetAtTime(volume, t, 0.5);
  }
  loop(kind) {
    const c = this.ctx, src = c.createBufferSource(), gain = c.createGain(), n = 18 * c.sampleRate;
    if (!(this.loops ??= {})[kind]) {
      const b = this.loops[kind] = c.createBuffer(2, n, c.sampleRate), d = AMBIENCES[kind](n, c.sampleRate);
      b.copyToChannel(d, 0);
      b.copyToChannel(d.subarray(n / 3), 1); // the right ear hears another part of the same loop
      b.copyToChannel(d.subarray(0, n / 3), 1, n - n / 3);
    }
    Object.assign(src, { buffer: this.loops[kind], loop: true });
    gain.gain.value = 0;
    src.connect(gain).connect(this.master);
    src.start();
    return { src, gain };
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
    const [a, b, c] = this.hits;
    if (opponent) this.play(c, { rate: 0.95 });
    else this.play(Math.random() < 0.5 ? a : b, { rate: 0.98 + Math.random() * 0.04 });
  }
  capture() {
    const [a, b] = this.hits;
    if (this.hits === HITS.wood) { this.play('capture', { gain: 0.55 }); this.play(b, { gain: 0.5, rate: 0.9 }); return; }
    this.play(b, { gain: 0.55, rate: 0.92 }); // the taken piece knocked aside, then the taker put down
    this.play(a, { at: 0.04, gain: 0.85 });
  }
  castle() { const [a, b] = this.hits; this.play(a); this.play(b, { at: 0.12, gain: 0.85, rate: 1.04 }); }
  check() { this.note(1568, 0.04, 0.05, 0.4); this.note(2349, 0.04, 0.025, 0.3); }
  promote() { this.note(1047, 0.05, 0.07, 0.35); this.note(1568, 0.15, 0.07, 0.5); }
  clockPress() { this.play('clock', { gain: 0.8 }); }
  lowTime() { this.note(1760, 0, 0.07, 0.2); this.note(1760, 0.17, 0.07, 0.25); }
  illegal() { this.play('heavy', { gain: 0.3, rate: 0.7, lowpass: 650 }); }
  start() { this.note(784, 0, 0.09); this.note(1047, 0.13, 0.09, 0.7); }
  end() { this.note(1047, 0, 0.09); this.note(784, 0.15, 0.09, 0.9); }
  topple() { this.play(this.hits === HITS.wood ? 'heavy' : this.hits[2], { rate: this.hits === HITS.wood ? 0.92 : 0.8 }); }
  page() { this.play('page', { rate: 0.95 + Math.random() * 0.1 }); }
  prop(k) { const [n, o] = PROP_HIT[k] || PROP_HIT.clock; this.play(n, o); }
  toggle() { this.play('tick', { gain: 0.8, rate: 1.5 }); } // the lamp's switch
  // The pen on paper for ms: a stretch from somewhere in its take, faded in and out.
  write(pen, ms) {
    const b = this.buf[pen];
    if (!this.ready() || !b) return;
    const c = this.ctx, t = c.currentTime, d = Math.min(ms / 1000, b.duration - 0.1), src = c.createBufferSource(), g = c.createGain();
    src.buffer = b;
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(PEN_GAIN[pen], t + 0.03);
    g.gain.setValueAtTime(PEN_GAIN[pen], t + Math.max(0.03, d - 0.08));
    g.gain.exponentialRampToValueAtTime(0.0001, t + d);
    src.connect(g).connect(this.master);
    src.start(t, Math.random() * (b.duration - d));
    src.stop(t + d + 0.02);
  }
  // a rubber stamp pressed onto the sheet on its clipboard
  stamp() { this.play('book', { gain: 0.55, rate: 1.35, lowpass: 2400 }); }
  // A sheet crumpled into a ball: crackles of noise, thick at first and thinning out.
  crumple() {
    if (!this.ready()) return;
    const c = this.ctx, n = Math.floor(c.sampleRate * 0.75), b = c.createBuffer(1, n, c.sampleRate), d = b.getChannelData(0);
    for (let k = 0; k < 110; k++) {
      const at = Math.floor(n * Math.random() ** 1.7), len = 30 + Math.random() * 500, a = 0.15 + Math.random() * 0.85;
      for (let i = 0; i < len && at + i < n; i++) d[at + i] += (Math.random() * 2 - 1) * a * Math.exp((-4 * i) / len);
    }
    const src = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain();
    src.buffer = b;
    f.type = 'bandpass'; f.frequency.value = 2800; f.Q.value = 0.5;
    g.gain.value = 0.32;
    src.connect(f).connect(g).connect(this.master);
    src.start();
  }
  // a second of the mechanical clock's ticking (four beats); the running clock asks for it every second
  tick() { this.play('tick', { gain: 0.5 }); }
}
