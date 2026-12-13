// Synthesised sound effects (no audio files): glossy "clack" of marble on glass, chimes for check and game end.
export class Sound {
  constructor(volume = 0.7) { this.volume = volume; this.ctx = null; }

  setVolume(v) { this.volume = v; if (this.master) this.master.gain.value = v; }

  // Audio may only start after a user gesture; call from input handlers.
  unlock() {
    if (!this.ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      this.ctx = new AC();
      this.master = this.ctx.createGain();
      this.master.gain.value = this.volume;
      this.master.connect(this.ctx.destination);
      const len = this.ctx.sampleRate * 0.25;
      this.noise = this.ctx.createBuffer(1, len, this.ctx.sampleRate);
      const d = this.noise.getChannelData(0);
      for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
    }
    if (this.ctx.state === 'suspended') this.ctx.resume();
  }

  ready() { return this.ctx && this.volume > 0; }

  clack(at = 0, gain = 1, pitch = 1) {
    if (!this.ready()) return;
    const c = this.ctx, t = c.currentTime + at;
    const src = c.createBufferSource(); src.buffer = this.noise;
    const bp = c.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = 2600 * pitch; bp.Q.value = 1.4;
    const g = c.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(0.55 * gain, t + 0.003);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.06);
    src.connect(bp).connect(g).connect(this.master);
    src.start(t); src.stop(t + 0.1);
    const o = c.createOscillator(); o.type = 'sine';
    o.frequency.setValueAtTime(190 * pitch, t);
    o.frequency.exponentialRampToValueAtTime(95 * pitch, t + 0.09);
    const og = c.createGain();
    og.gain.setValueAtTime(0.0001, t);
    og.gain.exponentialRampToValueAtTime(0.5 * gain, t + 0.004);
    og.gain.exponentialRampToValueAtTime(0.0001, t + 0.12);
    o.connect(og).connect(this.master);
    o.start(t); o.stop(t + 0.15);
  }

  tone(freq, at, dur, gain = 0.15, type = 'sine') {
    if (!this.ready()) return;
    const c = this.ctx, t = c.currentTime + at;
    const o = c.createOscillator(); o.type = type; o.frequency.value = freq;
    const g = c.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(gain, t + 0.01);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g).connect(this.master);
    o.start(t); o.stop(t + dur + 0.05);
  }

  // a sheet of paper turning over: a soft rustle that brightens as the page lifts
  page() {
    if (!this.ready()) return;
    const c = this.ctx, t = c.currentTime;
    const src = c.createBufferSource(); src.buffer = this.noise; src.loop = true;
    const bp = c.createBiquadFilter(); bp.type = 'bandpass'; bp.Q.value = 0.8;
    bp.frequency.setValueAtTime(1100, t); bp.frequency.exponentialRampToValueAtTime(3600, t + 0.34);
    const g = c.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(0.14, t + 0.09);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.44);
    src.connect(bp).connect(g).connect(this.master);
    src.start(t); src.stop(t + 0.46);
  }

  move() { this.clack(0, 1); }
  capture() { this.clack(0, 1.2, 0.9); this.clack(0.05, 0.8, 1.25); }
  castle() { this.clack(0, 0.9); this.clack(0.12, 0.8, 1.1); }
  check() { this.tone(988, 0, 0.5, 0.09); this.tone(1480, 0.01, 0.45, 0.05); }
  select() { this.clack(0, 0.25, 1.6); }
  clockPress() { this.clack(0, 0.35, 0.6); }
  tick() { this.tone(1800, 0, 0.04, 0.05, 'square'); }
  illegal() { this.tone(160, 0, 0.12, 0.08, 'triangle'); }
  start() { [523, 659, 784].forEach((f, i) => this.tone(f, i * 0.09, 0.6, 0.07)); }
  win() { [523, 659, 784, 1047].forEach((f, i) => this.tone(f, i * 0.12, 0.9, 0.08)); }
  lose() { [392, 349, 311].forEach((f, i) => this.tone(f, i * 0.16, 0.8, 0.08, 'triangle')); }
  draw() { [440, 554].forEach((f, i) => this.tone(f, i * 0.14, 0.8, 0.07)); }
}
