// Online games: two computers find each other through a one-time code and then play directly, each checking the other.
//
// The code (16 signs, 80 random bits) is the only secret. From it come (HKDF) a meeting point on public Nostr relays, a
// tag nobody can guess, and an AES-GCM key that seals what the two leave there: the guest's WebRTC offer and the host's
// answer. Without the code nobody can find the game, join it, read it or step in between: offer and answer carry the
// fingerprints of both computers' certificates, so the direct connection that follows (WebRTC, encrypted with DTLS) is
// with the right computer. The relays pass only sealed text on; the moves never go through them. Whatever arrives is
// checked here before the game sees it (parseMessage), and main.js checks every move with its own rules.
import { schnorr } from '@noble/secp256k1';
import { fenProblem } from './engine/chess.js';

export const PROTOCOL = 1; // both sides must speak the same one, or the game says so (main.js)
export const CODE_LENGTH = 16;
const SIGNS = '23456789ABCDEFGHJKLMNPQRSTUVWXYZ'; // 32 signs, without 0, O, 1 and I
// Where the two meet, and how they find their way through routers (STUN). Tests point these elsewhere.
// electron/main.cjs lets the game reach these relays and no others (test/engine.test.js keeps the two lists in step).
export const config = {
  relays: ['wss://relay.damus.io', 'wss://nos.lol', 'wss://relay.primal.net', 'wss://nostr.mom', 'wss://offchain.pub', 'wss://nostr.bitcoiner.social', 'wss://yabu.me', 'wss://relay.snort.social'],
  ice: [{ urls: ['stun:stun.l.google.com:19302', 'stun:stun.cloudflare.com:3478'] }],
};
const KIND = 25050; // an ephemeral Nostr event (WebRTC signalling): relays pass it on without keeping it

// ---------- codes and names ----------
export const newCode = () => Array.from(crypto.getRandomValues(new Uint8Array(CODE_LENGTH)), (b) => SIGNS[b & 31]).join('');
export const showCode = (code) => code.match(/.{4}/g).join('-');
// What was typed or pasted, as a code (case, spaces and dashes do not count), or null.
export function readCode(text) {
  const c = String(text ?? '').toUpperCase().replace(/[\s_.·\-‐-―]/g, '');
  return c.length === CODE_LENGTH && [...c].every((x) => SIGNS.includes(x)) ? c : null;
}

const NAME_MAX = 20;
// A player's name as it may be shown: no control, invisible or direction-changing signs, single spaces, at most 20 signs.
export const cleanName = (s) => Array.from(typeof s === 'string' ? s.replace(/\s/g, ' ').replace(/[\p{Cc}\p{Cf}]/gu, '').replace(/ +/g, ' ').trim() : '')
  .slice(0, NAME_MAX).join('').trim();

// ---------- sealing ----------
const enc = new TextEncoder(), dec = new TextDecoder();
const hex = (b) => Array.from(b, (x) => x.toString(16).padStart(2, '0')).join('');
const b64 = (b) => btoa(String.fromCharCode(...b));
const unb64 = (s) => Uint8Array.from(atob(s), (c) => c.charCodeAt(0));
const AAD = enc.encode('marble-chess online ' + PROTOCOL);

// The code's meeting point (64 hex digits) and its sealing key.
export async function keysOf(code) {
  const base = await crypto.subtle.importKey('raw', enc.encode(code), 'HKDF', false, ['deriveBits', 'deriveKey']);
  const kdf = (info) => ({ name: 'HKDF', hash: 'SHA-256', salt: AAD, info: enc.encode(info) });
  return {
    topic: hex(new Uint8Array(await crypto.subtle.deriveBits(kdf('meeting point'), base, 256))),
    key: await crypto.subtle.deriveKey(kdf('seal'), base, { name: 'AES-GCM', length: 256 }, false, ['encrypt', 'decrypt']),
  };
}

export async function seal(key, obj) {
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const box = new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv, additionalData: AAD }, key, enc.encode(JSON.stringify(obj))));
  return b64(iv) + '.' + b64(box);
}

// What a sealed text says, or null when it was not sealed with this key or was changed on the way.
export async function unseal(key, text) {
  if (typeof text !== 'string' || text.length > 40000) return null;
  try {
    const [iv, box] = text.split('.').map(unb64);
    return JSON.parse(dec.decode(await crypto.subtle.decrypt({ name: 'AES-GCM', iv, additionalData: AAD }, key, box)));
  } catch {
    return null;
  }
}

// ---------- the meeting point on the relays ----------
// A signed Nostr event (NIP-01): relays take nothing else. The signing key is thrown away after the meeting.
export async function nostrEvent(keys, topic, content) {
  const ev = { pubkey: keys.pub, created_at: Math.floor(Date.now() / 1000), kind: KIND, tags: [['x', topic]], content };
  const id = new Uint8Array(await crypto.subtle.digest('SHA-256', enc.encode(JSON.stringify([0, ev.pubkey, ev.created_at, ev.kind, ev.tags, ev.content]))));
  return { ...ev, id: hex(id), sig: hex(await schnorr.signAsync(id, keys.secret)) };
}

// All relays at once: whatever the other side leaves under the topic comes to onText, once. onLive(n): relays open.
class Meeting {
  constructor(topic, onText, onLive) {
    const { secretKey, publicKey } = schnorr.keygen();
    Object.assign(this, { topic, onText, onLive, seen: new Set(), sockets: [], last: null, closed: false, keys: { secret: secretKey, pub: hex(publicKey) } });
    this.sub = hex(crypto.getRandomValues(new Uint8Array(8)));
    for (const url of config.relays) this.connect(url, 0);
  }

  get live() { return this.sockets.filter((ws) => ws.readyState === 1).length; }

  connect(url, tries) {
    if (this.closed) return;
    let ws;
    try { ws = new WebSocket(url); } catch { return; }
    this.sockets.push(ws);
    ws.onopen = () => {
      tries = 0;
      ws.send(JSON.stringify(['REQ', this.sub, { kinds: [KIND], '#x': [this.topic], since: Math.floor(Date.now() / 1000) - 120 }]));
      if (this.last) ws.send(this.last);
      this.onLive(this.live);
    };
    ws.onmessage = (e) => this.read(e.data);
    ws.onclose = () => {
      this.sockets = this.sockets.filter((x) => x !== ws);
      if (this.closed) return;
      this.onLive(this.live);
      setTimeout(() => this.connect(url, tries + 1), Math.min(30000, 1500 * 2 ** tries));
    };
  }

  read(data) {
    if (typeof data !== 'string' || data.length > 100000) return;
    let m;
    try { m = JSON.parse(data); } catch { return; }
    const ev = Array.isArray(m) && m[0] === 'EVENT' && m[1] === this.sub ? m[2] : null;
    if (!ev || ev.kind !== KIND || ev.pubkey === this.keys.pub || typeof ev.id !== 'string' || ev.id.length > 64 || this.seen.has(ev.id) ||
      typeof ev.content !== 'string' || !Array.isArray(ev.tags) || !ev.tags.some((x) => Array.isArray(x) && x[0] === 'x' && x[1] === this.topic)) return;
    this.seen.add(ev.id);
    this.onText(ev.content);
  }

  // Leaves a text for the other side (and again on every relay that opens later).
  async say(text) {
    const note = JSON.stringify(['EVENT', await nostrEvent(this.keys, this.topic, text)]);
    if (this.closed) return;
    this.last = note;
    for (const ws of this.sockets) if (ws.readyState === 1) ws.send(note);
  }

  close() {
    this.closed = true;
    for (const ws of this.sockets) ws.close();
  }
}

// ---------- the direct connection ----------
const peer = () => {
  const pc = new RTCPeerConnection({ iceServers: config.ice });
  return { pc, dc: pc.createDataChannel('game', { negotiated: true, id: 0 }) };
};
const isId = (x) => typeof x === 'string' && /^[0-9a-f]{24}$/.test(x);
const isSdp = (x) => typeof x === 'string' && x.length < 20000 && x.startsWith('v=0');

// The local description once its addresses are gathered (at most ms: a router that does not answer is not waited for).
function described(pc, ms = 4000) {
  return new Promise((resolve) => {
    const done = () => { clearTimeout(timer); resolve(pc.localDescription.sdp); };
    const timer = setTimeout(done, ms);
    if (pc.iceGatheringState === 'complete') done();
    else pc.addEventListener('icegatheringstatechange', () => { if (pc.iceGatheringState === 'complete') done(); });
  });
}

const opened = (dc, ms) => new Promise((resolve, reject) => {
  if (dc.readyState === 'open') return resolve();
  const timer = setTimeout(() => reject(new Error('direct')), ms);
  dc.addEventListener('open', () => { clearTimeout(timer); resolve(); }, { once: true });
  dc.addEventListener('close', () => { clearTimeout(timer); reject(new Error('direct')); }, { once: true });
});

// Waits for the guest with this code. onStep: 'relays' (reaching them), 'waiting', 'connecting' (a guest's offer is
// answered), 'offline' (no relay reached yet; it keeps trying). Returns { ready: a promise of the Link, cancel() }.
export function hostGame(code, onStep) {
  let meeting = null, tryout = null, stopped = false, fail;
  const ready = new Promise((resolve, reject) => {
    fail = reject;
    keysOf(code).then(({ topic, key }) => {
      if (stopped) return;
      const offline = setTimeout(() => { if (!meeting.live && !stopped) onStep('offline'); }, 12000);
      meeting = new Meeting(topic, async (text) => {
        const m = await unseal(key, text);
        if (stopped || !m || m.k !== 'offer' || !isId(m.id) || !isSdp(m.sdp)) return;
        if (tryout?.id === m.id) { if (tryout.answer) meeting.say(tryout.answer); return; } // asked again: the answer got lost
        if (tryout && Date.now() - tryout.at < 40000) return; // one guest at a time
        tryout?.pc.close();
        const tr = tryout = { id: m.id, at: Date.now(), ...peer() };
        onStep('connecting');
        try {
          await tr.pc.setRemoteDescription({ type: 'offer', sdp: m.sdp });
          await tr.pc.setLocalDescription(await tr.pc.createAnswer());
          const sdp = await described(tr.pc);
          if (tryout !== tr || stopped) return;
          tr.answer = await seal(key, { k: 'answer', id: tr.id, sdp });
          meeting.say(tr.answer);
          await opened(tr.dc, 30000);
          if (tryout !== tr || stopped) return;
          stopped = true;
          tryout = null; // the connection now belongs to the link: a late cancel() must leave it alone
          clearTimeout(offline);
          meeting.close();
          resolve(new Link(tr.pc, tr.dc));
        } catch {
          if (tryout === tr) { tr.pc.close(); tryout = null; if (!stopped) onStep('waiting'); }
        }
      }, (live) => { if (live && !tryout && !stopped) onStep('waiting'); });
      onStep('relays');
    }, reject);
  });
  return {
    ready,
    cancel() { stopped = true; meeting?.close(); tryout?.pc.close(); fail(new Error('cancelled')); },
  };
}

// Joins the game waiting under this code. onStep: 'relays', 'searching' (the offer is out), 'connecting'. Fails with
// 'offline' (no relay reached), 'nobody' (no game waits under this code) or 'direct' (the two computers could not
// connect directly). Returns { ready: a promise of the Link, cancel() }.
export function joinGame(code, onStep) {
  let meeting = null, pc = null, tick = null, settled = false, fail;
  const ready = new Promise((resolve, reject) => {
    fail = (err) => {
      if (settled) return;
      settled = true;
      clearInterval(tick);
      meeting?.close();
      pc?.close();
      reject(err);
    };
    (async () => {
      const { topic, key } = await keysOf(code);
      const p = peer();
      pc = p.pc;
      await pc.setLocalDescription(await pc.createOffer());
      const id = hex(crypto.getRandomValues(new Uint8Array(12)));
      const offer = await seal(key, { k: 'offer', id, sdp: await described(pc) });
      if (settled) return;
      let answered = false, seconds = 0, everLive = false;
      meeting = new Meeting(topic, async (text) => {
        const m = await unseal(key, text);
        if (settled || answered || !m || m.k !== 'answer' || m.id !== id || !isSdp(m.sdp)) return;
        answered = true;
        onStep('connecting');
        try {
          await pc.setRemoteDescription({ type: 'answer', sdp: m.sdp });
          await opened(p.dc, 25000);
        } catch {
          return fail(new Error('direct'));
        }
        if (settled) return;
        settled = true;
        clearInterval(tick);
        meeting.close();
        resolve(new Link(pc, p.dc));
      }, (live) => { if (live && !answered && !settled) { everLive = true; onStep('searching'); } });
      onStep('relays');
      meeting.say(offer);
      // the offer again every 5 s (a relay may have been late); given up after 25 s without an answer
      tick = setInterval(() => {
        if (answered) return;
        if (++seconds % 5 === 0) meeting.say(offer);
        if (seconds >= 25 || (seconds >= 12 && !everLive && !meeting.live)) fail(new Error(everLive ? 'nobody' : 'offline'));
      }, 1000);
    })().catch(() => fail(new Error('direct')));
  });
  return { ready, cancel() { fail(new Error('cancelled')); } };
}

// The direct connection to the other computer: JSON messages, each checked (parseMessage) before onmessage sees it.
// onstate(state): 'unstable' (the connection is interrupted), 'ok' (back), 'lost' (gone), 'left' (the other side
// said goodbye), 'bad' (it sent something Marble Chess never sends: the link is cut), 'closed' (this side left).
// What comes before listen() waits for it.
export class Link {
  constructor(pc, dc) {
    const queue = [];
    Object.assign(this, { pc, dc, queue, state: 'ok', over: false, burst: 0, burstAt: 0, onmessage: (m) => queue.push(m), onstate: () => {} });
    dc.onmessage = (e) => this.receive(e.data);
    dc.onclose = () => this.end('lost');
    // the browser's own checks notice a vanished peer (within about half a minute), even while the window is in the background
    pc.onconnectionstatechange = () => {
      const s = pc.connectionState;
      if (s === 'failed' || s === 'closed') this.end('lost');
      else if (s === 'disconnected' && this.state === 'ok') this.set('unstable');
      else if (s === 'connected' && this.state === 'unstable') this.set('ok');
    };
  }

  listen(onmessage, onstate) {
    Object.assign(this, { onmessage, onstate });
    for (const m of this.queue.splice(0)) onmessage(m);
    if (this.state !== 'ok') onstate(this.state);
  }

  receive(data) {
    if (this.over) return;
    const now = performance.now();
    if (now - this.burstAt > 1000) { this.burstAt = now; this.burst = 0; }
    const m = ++this.burst <= 30 ? parseMessage(data) : null; // more than 30 a second: a flood
    if (!m) return this.end('bad');
    if (m.t === 'bye') return this.end('left');
    this.onmessage(m);
  }

  send(m) {
    if (this.over || this.dc.readyState !== 'open') return;
    try { this.dc.send(JSON.stringify(m)); } catch { /* the channel is closing: onclose follows */ }
  }

  set(state) { this.state = state; this.onstate(state); }

  end(state) {
    if (this.over) return;
    this.over = true;
    this.dc.close();
    setTimeout(() => this.pc.close(), 500); // a goodbye still on its way goes out first
    this.set(state);
  }

  // Leave: the other side hears that this one went on purpose.
  close() { this.send({ t: 'bye' }); this.end('closed'); }
}

// ---------- what the other side may say ----------
const UCI = /^[a-h][1-8][a-h][1-8][qrbn]?$/;
const FEN = /^[1-8pnbrqkPNBRQK]{1,8}(\/[1-8pnbrqkPNBRQK]{1,8}){7} [wb] (-|[KQkqA-Ha-h]{1,4}) (-|[a-h][36]) \d{1,3} \d{1,4}$/;
export const OFFERS = ['draw', 'takeback', 'rematch'];
const int = (x, lo, hi) => Number.isInteger(x) && x >= lo && x <= hi;
const MAX_PLY = 20000; // longer than any game the fifty-move rule allows
const SHAPE = {
  hello: (m) => int(m.v, 1, 1e6) && typeof m.name === 'string' && m.name.length <= 200,
  // the game the host sets up: start position, clock (base 0: none; whole minutes and seconds, as the setup has them)
  // and the guest's colour
  game: (m) => typeof m.fen === 'string' && FEN.test(m.fen) && !fenProblem(m.fen) && ['standard', '960', 'custom'].includes(m.start) &&
    (m.you === 'w' || m.you === 'b') && (m.base === 0 ? m.inc === 0 : int(m.base / 60000, 1, 180) && int(m.inc / 1000, 0, 60)),
  // ply: the moves before it; left: the mover's time after it, as the mover's own clock has it (null: no clock)
  move: (m) => int(m.ply, 0, MAX_PLY) && typeof m.uci === 'string' && UCI.test(m.uci) && (m.left === null || int(m.left, 0, 2e9)),
  offer: (m) => OFFERS.includes(m.what) && int(m.ply, 0, MAX_PLY),
  answer: (m) => OFFERS.includes(m.what) && int(m.ply, 0, MAX_PLY) && typeof m.yes === 'boolean',
  resign: () => true, // the sender gives up
  timeout: () => true, // the sender's own time ran out
  flag: () => true, // the sender says the receiver's time ran out
  abort: () => true, // the sender calls the game off before it has really begun
  bye: () => true,
};

// A message from the other computer as the game may take it, or null: unknown kinds, wrong types, values out of range.
export function parseMessage(text) {
  if (typeof text !== 'string' || text.length > 1000) return null;
  let m;
  try { m = JSON.parse(text); } catch { return null; }
  return m && typeof m === 'object' && !Array.isArray(m) && Object.hasOwn(SHAPE, m.t) && SHAPE[m.t](m) ? m : null;
}
