// The AI voice: says moves (blindfold chess) and squares (coordinate training). Its phrases were made beforehand, one
// file for each language and voice (scripts/voices.py); index.json says where in the file each of them lies.
import { getLang } from './i18n.js';

const SQUARES = [...'abcdefgh'].flatMap((f) => [...'12345678'].map((r) => f + r));
export const PHRASES = [...SQUARES, ...SQUARES.map((s) => 'x' + s), 'N', 'B', 'R', 'Q', 'K', '+', '#', 'O-O', 'O-O-O', '=N', '=B', '=R', '=Q', '1-0', '0-1', '1/2-1/2', 'no'];
export const VOICES = ['f', 'm'];
const PAUSE = 0.04;

// A move as phrases: the piece, the square it comes from where the notation says so too, the square it goes to.
export function moveWords(san, uci) {
  const end = /[+#]$/.exec(san)?.[0], words = [];
  if (san.startsWith('O')) words.push(end ? san.slice(0, -1) : san);
  else {
    const [, piece, from, takes, to, promo] = /^([KQRBN])?([a-h]?[1-8]?)(x?)([a-h][1-8])(=[QRBN])?/.exec(san);
    if (piece) words.push(piece);
    if (from) words.push(uci.slice(0, 2));
    words.push(takes + to);
    if (promo) words.push(promo);
  }
  if (end) words.push(end);
  return words;
}

export class Voice {
  constructor(sound, sex) { this.sound = sound; this.sex = sex; this.until = 0; this.playing = []; }

  // The voice of the language shown now; null when its file cannot be had: what it would say stands on the screen as well.
  load() {
    const id = `${getLang()}-${this.sex}`;
    if (this.id === id) return this.file;
    this.sound.unlock();
    this.id = id;
    const get = (name) => fetch('./voices/' + name).then((r) => (r.ok ? r : Promise.reject(new Error(name))));
    return (this.file = Promise.all([get('index.json').then((r) => r.json()), get(id + '.ogg').then((r) => r.arrayBuffer()).then((b) => this.sound.ctx.decodeAudioData(b))])
      .then(([index, buf]) => ({ buf, at: index[id] })).catch(() => { if (this.id === id) this.id = null; return null; }));
  }

  // One phrase after the other, once what it is saying now is said.
  async say(...words) {
    const v = await this.load(), c = this.sound.ctx;
    if (!v || !this.sound.ready()) return;
    let t = Math.max(c.currentTime + 0.05, this.until + 0.2);
    for (const w of words) {
      const [at, dur] = v.at[PHRASES.indexOf(w)], src = c.createBufferSource();
      src.buffer = v.buf;
      src.connect(this.sound.master);
      src.start(t, at, dur);
      src.onended = () => { this.playing = this.playing.filter((x) => x !== src); };
      this.playing.push(src);
      t += dur + PAUSE;
    }
    this.until = t;
  }

  hush() { for (const src of this.playing) src.stop(); this.playing = []; this.until = 0; }
}
