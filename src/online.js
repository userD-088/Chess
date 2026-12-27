// Online games: two computers find each other through a one-time code and then play, each checking the other.
//
// The code (16 signs, 80 random bits) is the only secret. From it come (HKDF) a meeting point on public Nostr relays, a
// tag nobody can guess, and an AES-GCM key that seals what the two leave there: the guest's WebRTC offer and the host's
// answer. Without the code nobody can find the game, join it, read it or step in between: offer and answer carry the
// fingerprints of both computers' certificates, so the direct connection that follows (WebRTC, encrypted with DTLS) is
// with the right computer. Where the networks allow no direct connection (mobile internet, strict routers), the game
// goes round through the same relays instead: sealed with a key for this game alone (ECDH, its public halves in the
// sealed offer and answer), numbered and acknowledged. Either way the relays see only sealed text. Whatever arrives is
// checked here before the game sees it (parseMessage), and main.js checks every move with its own rules.
//
// An open game (at the end of this file) is found without a code, in a list at a meeting point every copy of the game
// knows. The two are strangers, so their game goes round through the relays in any case: neither learns the other's address.
import { schnorr, getSharedSecret } from '@noble/secp256k1';
import { fenProblem, fen960, ruleOf, START_FEN, VARIANTS } from './engine/chess.js';

export const PROTOCOL = 4; // both sides must speak the same one, or the game says so (main.js); 2: the chat; 3: ping; 4: meeting again
export const CODE_LENGTH = 16;
const SIGNS = '23456789ABCDEFGHJKLMNPQRSTUVWXYZ'; // 32 signs, without 0, O, 1 and I
// Where the two meet, and how they find their way through routers (STUN). Tests point these elsewhere.
// electron/main.cjs lets the game reach these relays and no others (test/engine.test.js keeps the two lists in step).
export const config = {
  relays: ['wss://relay.damus.io', 'wss://nos.lol', 'wss://relay.primal.net', 'wss://nostr.mom', 'wss://offchain.pub', 'wss://nostr.bitcoiner.social', 'wss://yabu.me', 'wss://relay.snort.social',
    'wss://nostr.oxtr.dev', 'wss://relay.nostr.net', 'wss://relay.nostrcheck.me', 'wss://relay.angor.io', 'wss://nostr.data.haus', 'wss://nostr.sathoarder.com'],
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

const NAME_MAX = 20, CHAT_MAX = 200;
// Text from the other side as it may be shown: no control, invisible or direction-changing signs, single spaces, at most max signs.
const clean = (s, max) => Array.from(typeof s === 'string' ? s.replace(/\s/g, ' ').replace(/[\p{Cc}\p{Cf}]/gu, '').replace(/ +/g, ' ').trim() : '')
  .slice(0, max).join('').trim();
export const cleanName = (s) => clean(s, NAME_MAX); // a player's name
export const cleanChat = (s) => clean(s, CHAT_MAX); // a line of the chat
// the chat's quick words: each side shows them in its own language
export const QUICK = ['hi', 'gl', 'nice', 'oops', 'thanks', 'gg'];

// ---------- sealing ----------
const enc = new TextEncoder(), dec = new TextDecoder();
const hex = (b) => Array.from(b, (x) => x.toString(16).padStart(2, '0')).join('');
const b64 = (b) => btoa(String.fromCharCode(...b));
const unb64 = (s) => Uint8Array.from(atob(s), (c) => c.charCodeAt(0));
const unhex = (s) => Uint8Array.from(s.match(/../g), (x) => parseInt(x, 16));
const AAD = enc.encode('marble-chess online 1'); // the same in every version: another one still meets, and is told so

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
const idOf = async (ev) => new Uint8Array(await crypto.subtle.digest('SHA-256', enc.encode(JSON.stringify([0, ev.pubkey, ev.created_at, ev.kind, ev.tags, ev.content]))));
export async function nostrEvent(keys, topic, content) {
  const ev = { pubkey: keys.pub, created_at: Math.floor(Date.now() / 1000), kind: KIND, tags: [['x', topic]], content };
  const id = await idOf(ev);
  return { ...ev, id: hex(id), sig: hex(await schnorr.signAsync(id, keys.secret)) };
}
// Whether the event comes from the holder of its key. (What is sealed needs no such check: its seal says who sent it.)
export async function genuine(ev) {
  try { return /^[0-9a-f]{64}$/.test(ev.pubkey) && /^[0-9a-f]{128}$/.test(ev.sig) && await schnorr.verifyAsync(unhex(ev.sig), await idOf(ev), unhex(ev.pubkey)); } catch { return false; }
}

// While a meeting is open the desktop app keeps the game awake behind other windows: Chromium would let its timers run
// but once a minute there, too late for a sign of life (electron/main.cjs).
let meetings = 0;
const awake = (n) => { meetings += n; globalThis.desktop?.awake(meetings > 0); };

// All relays at once. on(topic, fn): whatever others leave under the topic comes to fn(text, event), once. onLive(n): relays
// open. onClock(): a relay turned a note down for its time, so this computer's clock is wrong.
class Meeting {
  constructor(onLive, onClock = () => {}) {
    const { secretKey, publicKey } = schnorr.keygen();
    Object.assign(this, { onLive, onClock, handlers: new Map(), seen: new Set(), sockets: [], last: null, closed: false, clockOff: false, keys: { secret: secretKey, pub: hex(publicKey) } });
    this.sub = hex(crypto.getRandomValues(new Uint8Array(8)));
    awake(1);
    for (const url of config.relays) this.connect(url, 0);
  }

  get live() { return this.sockets.filter((ws) => ws.readyState === 1).length; }

  // every note under the topics listened to (each topic is new, so nothing old is there: no time to ask from)
  ask(ws) { if (this.handlers.size) ws.send(JSON.stringify(['REQ', this.sub, { kinds: [KIND], '#x': [...this.handlers.keys()] }])); }
  on(topic, fn) {
    this.handlers.set(topic, fn);
    for (const ws of this.sockets) if (ws.readyState === 1) this.ask(ws);
  }
  // no longer listening under the topic; with none left the meeting is over
  off(topic) {
    if (!this.handlers.delete(topic)) return;
    if (!this.handlers.size) return this.close();
    for (const ws of this.sockets) if (ws.readyState === 1) this.ask(ws);
  }

  connect(url, tries) {
    if (this.closed) return;
    let ws;
    try { ws = new WebSocket(url); } catch { return; }
    this.sockets.push(ws);
    ws.onopen = () => {
      tries = 0;
      this.ask(ws);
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

  async read(data) {
    if (typeof data !== 'string' || data.length > 100000) return;
    let m;
    try { m = JSON.parse(data); } catch { return; }
    if (!Array.isArray(m)) return;
    if (m[0] === 'OK' && m[2] === false && typeof m[3] === 'string' && /created_at|too (old|early|late|far)|future|expired/i.test(m[3])) {
      this.clockOff = true;
      return this.onClock();
    }
    const ev = m[0] === 'EVENT' && m[1] === this.sub ? m[2] : null;
    const tag = Array.isArray(ev?.tags) ? ev.tags.find((x) => Array.isArray(x) && x[0] === 'x' && this.handlers.has(x[1])) : null;
    if (!tag || ev.kind !== KIND || ev.pubkey === this.keys.pub || typeof ev.id !== 'string' || this.seen.has(ev.id) || typeof ev.content !== 'string') return;
    // the id is the note's own hash: else a relay could be first with a changed note and so keep out the true one
    if (hex(await idOf(ev)) !== ev.id || this.seen.has(ev.id)) return;
    if (this.seen.size > 5000) this.seen.clear(); // a long game round the relays: its numbering keeps a late repeat out
    this.seen.add(ev.id);
    this.handlers.get(tag[1])?.(ev.content, ev);
  }

  // A text for the other side under the topic: to the relays open now (post), or to every one that opens later too (say).
  async post(topic, text) {
    const note = JSON.stringify(['EVENT', await nostrEvent(this.keys, topic, text)]);
    if (this.closed) return null;
    for (const ws of this.sockets) if (ws.readyState === 1) ws.send(note);
    return note;
  }
  async say(topic, text) {
    const note = await this.post(topic, text);
    if (note) this.last = note;
  }

  close() {
    if (this.closed) return;
    this.closed = true;
    awake(-1);
    this.handlers.clear();
    for (const ws of this.sockets) ws.close();
  }
}

// ---------- how the relays answer from here ----------
// Each relay once: how long it takes to open (open: name lookup, connection, encryption) and to answer a question (ping:
// there and back), or that it never opened (fail). onUpdate(list) as each one comes in; resolves with the list once all
// have, or after ms.
export function probeRelays(onUpdate = () => {}, ms = 8000) {
  const sub = hex(crypto.getRandomValues(new Uint8Array(8))), topic = hex(crypto.getRandomValues(new Uint8Array(32)));
  const list = config.relays.map((url) => ({ url, host: new URL(url).host, open: null, ping: null, fail: false, done: false }));
  return new Promise((resolve) => {
    const sockets = [];
    const end = (r, fail) => {
      if (r.done) return;
      Object.assign(r, { done: true, fail });
      onUpdate(list);
      if (!list.every((x) => x.done)) return;
      clearTimeout(timer);
      for (const ws of sockets) ws.close();
      resolve(list);
    };
    const timer = setTimeout(() => { for (const r of list) end(r, r.open == null); }, ms);
    for (const r of list) {
      const t0 = performance.now();
      let ws, asked = 0;
      try { ws = new WebSocket(r.url); } catch { end(r, true); continue; }
      sockets.push(ws);
      ws.onopen = () => {
        r.open = Math.round((asked = performance.now()) - t0);
        ws.send(JSON.stringify(['REQ', sub, { kinds: [KIND], '#x': [topic] }]));
      };
      ws.onmessage = (e) => {
        let m;
        try { m = JSON.parse(e.data); } catch { return; }
        if (m?.[0] !== 'EOSE' && m?.[0] !== 'CLOSED') return; // not an answer to the question (a greeting, say)
        r.ping = Math.round(performance.now() - asked);
        end(r, false);
        ws.close();
      };
      ws.onclose = () => end(r, r.open == null);
    }
  });
}

// What keeps this computer from the relays, from probeRelays' list and the desktop app's check of the same hosts
// (electron/main.cjs: names, HTTPS, certificates; null elsewhere): { key, issuer, proxy }.
// key: 'ok' (some relay answers), 'offline', 'firewall', 'clock', 'intercept' (something breaks open the encrypted
// connections: issuer, its certificate), 'proxy', 'websocket', 'filter', 'dns', 'blocked', or 'unknown' (no check).
export function diagnose(probe, check) {
  if (probe.some((r) => r.open != null)) return { key: 'ok' };
  if (!check) return { key: 'unknown' };
  if (!check.online) return { key: 'offline' };
  const errors = check.hosts.flatMap((x) => [x.dnsError, x.httpsError, x.tls]).join(' ');
  const issuer = check.hosts.find((x) => x.issuer && x.knownRoot === false)?.issuer;
  if (/ACCESS_DENIED/.test(errors)) return { key: 'firewall' };
  if (/DATE_INVALID/.test(errors)) return { key: 'clock' };
  if (issuer || /CERT_|SSL_/.test(errors)) return { key: 'intercept', issuer };
  if (check.proxy && check.proxy !== 'DIRECT') return { key: 'proxy', proxy: check.proxy };
  if (check.hosts.some((x) => x.relay && x.https)) return { key: 'websocket' }; // they answer, but not their WebSockets
  if (check.hosts.some((x) => x.https)) return { key: 'filter' }; // other sites answer
  if (check.hosts.every((x) => x.dnsError)) return { key: 'dns' };
  return { key: 'blocked' };
}

// The same as plain text, a line for each host: to show, and to pass on.
export function netReport(probe, check) {
  const of = new Map((check?.hosts ?? []).map((x) => [x.host, x]));
  const row = (host, r, x) => [host,
    r && (r.open != null ? `WSS ${r.open} ms` + (r.ping != null ? `, ping ${r.ping} ms` : '') : r.done ? 'WSS –' : 'WSS …'),
    x && (x.dnsError ? `DNS ${x.dnsError}` : 'DNS ok'), x && (x.httpsError ? `HTTPS ${x.httpsError}` : `HTTPS ${x.https}`),
    x?.issuer && x.knownRoot === false && `TLS ${x.issuer}`].filter(Boolean).join(' · ');
  return [check && `online: ${check.online ? 'yes' : 'no'} · proxy: ${check.proxy}`, ...probe.map((r) => row(r.host, r, of.get(r.host))),
    ...(check?.hosts ?? []).filter((x) => !x.relay).map((x) => row(x.host, null, x))].filter(Boolean).join('\n');
}

// ---------- the key for this game ----------
// Each side makes a fresh ECDH key pair for the meeting; the public halves travel in the sealed offer and answer, so only
// the holders of the code take part. From the shared secret (and the code) come the topic of the way round through the
// relays and an AES-GCM key for each direction: whoever learns the code later still opens nothing of the game.
const ECDH = { name: 'ECDH', namedCurve: 'P-256' };
export async function ecdhPair() {
  const pair = await crypto.subtle.generateKey(ECDH, false, ['deriveBits']);
  return { priv: pair.privateKey, pub: b64(new Uint8Array(await crypto.subtle.exportKey('raw', pair.publicKey))) };
}
const isPub = (x) => typeof x === 'string' && /^[A-Za-z0-9+/]{40,200}={0,2}$/.test(x);
// role: 'host' or 'guest'. { topic, out: the key this side seals with, in: the other side's }, or null for no key.
export async function sessionOf(code, priv, theirPub, role) {
  if (!isPub(theirPub)) return null;
  try {
    const pub = await crypto.subtle.importKey('raw', unb64(theirPub), ECDH, false, []);
    const shared = await crypto.subtle.deriveBits({ name: 'ECDH', public: pub }, priv, 256);
    const base = await crypto.subtle.importKey('raw', shared, 'HKDF', false, ['deriveBits', 'deriveKey']);
    const kdf = (info) => ({ name: 'HKDF', hash: 'SHA-256', salt: enc.encode(code), info: enc.encode(info) });
    const key = (info) => crypto.subtle.deriveKey(kdf(info), base, { name: 'AES-GCM', length: 256 }, false, ['encrypt', 'decrypt']);
    const [h, g] = await Promise.all([key('host to guest'), key('guest to host')]);
    return { topic: hex(new Uint8Array(await crypto.subtle.deriveBits(kdf('the way round'), base, 256))), out: role === 'host' ? h : g, in: role === 'host' ? g : h };
  } catch {
    return null;
  }
}

// ---------- the direct connection ----------
const peer = () => {
  const pc = new RTCPeerConnection({ iceServers: config.ice });
  return { pc, dc: pc.createDataChannel('game', { negotiated: true, id: 0 }) };
};
const isId = (x) => typeof x === 'string' && /^[0-9a-f]{24}$/.test(x);
const isSdp = (x) => typeof x === 'string' && x.length < 20000 && x.startsWith('v=0');

// The local description once its addresses are gathered: half a second after a STUN server named the first one, or after
// ms (a server or a network card that does not answer is not waited for).
function described(pc, ms = 4000) {
  return new Promise((resolve) => {
    let known = 0;
    const done = () => { clearTimeout(timer); clearTimeout(known); resolve(pc.localDescription.sdp); };
    const timer = setTimeout(done, ms);
    if (pc.iceGatheringState === 'complete') return done();
    pc.addEventListener('icegatheringstatechange', () => { if (pc.iceGatheringState === 'complete') done(); });
    pc.addEventListener('icecandidate', (e) => { if (e.candidate?.type === 'srflx') known ||= setTimeout(done, 500); });
  });
}

const opened = (dc, ms) => new Promise((resolve, reject) => {
  if (dc.readyState === 'open') return resolve();
  const timer = setTimeout(() => reject(new Error('direct')), ms);
  dc.addEventListener('open', () => { clearTimeout(timer); resolve(); }, { once: true });
  dc.addEventListener('close', () => { clearTimeout(timer); reject(new Error('direct')); }, { once: true });
});

// How long after a break the two look for each other before the players are asked what now (ms): by the length of the
// game as its clock has it (40 moves), a few seconds with one minute each, half a minute with ten, a minute at most.
export const patienceOf = (clock) => (clock ? Math.min(60000, 5000 + (clock.base + 40 * clock.inc) / 24) : 60000);

// The offers this computer took up, by id. Some relays keep notes after all and hand them out again: when the two meet
// again under the same code (after a break), the offer of an earlier meeting would hold the real guest off for 45 s.
const takenUp = new Set();

// Waits for the guest with this code. onStep: 'relays' (reaching them), 'waiting', 'connecting' (a guest's offer is
// answered), 'offline' (no relay reached yet; it keeps trying), 'clock' (a relay says this computer's clock is wrong).
// onLive(n, of): how many relays are open. Returns { ready: a promise of the Link, cancel() }. The guest's first
// message decides the way: directly, or round. direct: false for the way round in any case: no WebRTC, so no address of
// this computer goes out, and one the other side may send is left unread.
export function hostGame(code, onStep, onLive = () => {}, direct = true) {
  let meeting = null, tryout = null, stopped = false, fail;
  const drop = (tr) => {
    if (!tr) return;
    clearTimeout(tr.timer);
    tr.direct?.drop();
    tr.relay?.drop();
    tr.pc?.close();
  };
  const ready = new Promise((resolve, reject) => {
    fail = reject;
    keysOf(code).then(({ topic, key }) => {
      if (stopped) return;
      const offline = setTimeout(() => { if (!meeting.live && !stopped) onStep('offline'); }, 12000);
      const wait = () => onStep(meeting.clockOff ? 'clock' : 'waiting'); // a wrong clock stays said
      const again = (tr) => { if (tryout !== tr) return; drop(tr); tryout = null; if (!stopped) wait(); };
      meeting = new Meeting((live) => { if (!stopped) onLive(live, config.relays.length); if (live && !tryout && !stopped) wait(); }, () => onStep('clock'));
      meeting.on(topic, async (text) => {
        const m = await unseal(key, text);
        if (stopped || !m || m.k !== 'offer' || !isId(m.id) || (direct && !isSdp(m.sdp))) return;
        if (tryout?.id === m.id) { if (tryout.answer) meeting.say(topic, tryout.answer); return; } // asked again: the answer got lost
        if (takenUp.has(m.id)) return; // an old offer handed out again: its guest has long gone
        if (tryout && Date.now() - tryout.at < 45000) return; // one guest at a time
        drop(tryout);
        const tr = tryout = { id: m.id, at: Date.now(), ...(direct && peer()) };
        onStep('connecting');
        const decide = (link) => {
          if (tryout !== tr || stopped) return link.drop();
          stopped = true;
          takenUp.add(tr.id);
          tryout = null; // the connection now belongs to the link: a late cancel() must leave it alone
          clearTimeout(tr.timer);
          clearTimeout(offline);
          if (link.via === 'direct') { tr.relay?.drop(); meeting.close(); } else { tr.direct?.drop(); tr.pc?.close(); meeting.last = null; meeting.off(topic); }
          meeting = null; // the link has it now: a late cancel() must leave it alone
          resolve(link);
        };
        try {
          const mine = m.pub ? await ecdhPair() : null; // an older guest offers no key: directly or not at all
          const session = mine && await sessionOf(code, mine.priv, m.pub, 'host');
          let sdp;
          if (direct) {
            await tr.pc.setRemoteDescription({ type: 'offer', sdp: m.sdp });
            await tr.pc.setLocalDescription(await tr.pc.createAnswer());
            sdp = await described(tr.pc);
            tr.dc.addEventListener('open', () => { if (tryout === tr) { tr.direct = directLink(tr.pc, tr.dc); tr.direct.onfirst = decide; } }, { once: true });
          }
          if (tryout !== tr || stopped) return;
          if (session) { tr.relay = relayLink(meeting, session); tr.relay.onfirst = decide; }
          tr.answer = await seal(key, { k: 'answer', id: tr.id, sdp, pub: session ? mine.pub : undefined });
          meeting.say(topic, tr.answer);
          tr.timer = setTimeout(() => again(tr), 45000);
        } catch {
          again(tr);
        }
      });
      onStep('relays');
    }, reject);
  });
  return {
    ready,
    cancel() { stopped = true; drop(tryout); meeting?.close(); fail(new Error('cancelled')); },
  };
}

// Joins the game waiting under this code. onStep: 'relays', 'searching' (the offer is out), 'connecting', 'relay' (no
// direct connection: round through the relays), 'clock' (without direct only the first two and the last); onLive as with hostGame. Fails with 'offline' (no relay reached
// in 20 s), 'nobody' (no game waits under this code: no answer in `patience` seconds), 'clock' (the relays turn this
// computer's notes down for its wrong clock) or 'direct' (no connection, with an older host that knows no way round).
// Returns { ready: a promise of the Link, cancel() }. direct: as with hostGame.
export function joinGame(code, onStep, onLive = () => {}, patience = 30, direct = true) {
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
      const mine = await ecdhPair(), id = hex(crypto.getRandomValues(new Uint8Array(12)));
      let p, sdp;
      if (direct) {
        p = peer();
        pc = p.pc;
        await pc.setLocalDescription(await pc.createOffer());
        sdp = await described(pc);
      }
      const offer = await seal(key, { k: 'offer', id, sdp, pub: mine.pub });
      if (settled) return;
      let answered = false, seconds = 0, everLive = false;
      meeting = new Meeting((live) => {
        if (!settled) onLive(live, config.relays.length);
        if (live && !answered && !settled) { everLive = true; onStep(meeting.clockOff ? 'clock' : 'searching'); }
      }, () => onStep('clock'));
      meeting.on(topic, async (text) => {
        const m = await unseal(key, text);
        if (settled || answered || !m || m.k !== 'answer' || m.id !== id || (direct && !isSdp(m.sdp))) return;
        answered = true;
        if (direct) onStep('connecting');
        const session = m.pub ? await sessionOf(code, mine.priv, m.pub, 'guest') : null;
        let link = null;
        if (direct) {
          try {
            await pc.setRemoteDescription({ type: 'answer', sdp: m.sdp });
            await opened(p.dc, session ? 10000 : 25000);
            link = directLink(pc, p.dc);
          } catch { /* round, then */ }
        }
        if (!link) {
          if (!session || settled) return fail(new Error('direct'));
          pc?.close();
          if (direct) onStep('relay');
          link = relayLink(meeting, session);
        }
        if (settled) return link.drop();
        settled = true;
        clearInterval(tick);
        if (link.via === 'direct') meeting.close(); else { meeting.last = null; meeting.off(topic); }
        resolve(link);
      });
      onStep('relays');
      meeting.say(topic, offer);
      // the offer again, each second at first (after a break the host may not listen yet), then every 5 s; given up after `patience` s without an answer, or after
      // 20 s without any relay (a slow network, or a security program that checks each connection, takes a while)
      tick = setInterval(() => {
        if (answered) return;
        if (++seconds < 4 || seconds % 5 === 0) meeting.say(topic, offer);
        if (seconds >= patience || (seconds >= 20 && !everLive)) fail(new Error(meeting.clockOff ? 'clock' : everLive ? 'nobody' : 'offline'));
      }, 1000);
    })().catch(() => fail(new Error('direct')));
  });
  return { ready, cancel() { fail(new Error('cancelled')); } };
}

// The link to the other computer: JSON messages, each checked (parseMessage) before onmessage sees it. onstate(state):
// 'unstable' (the connection is interrupted), 'ok' (back), 'lost' (gone), 'left' (the other side said goodbye), 'bad'
// (it sent something Marble Chess never sends: the link is cut), 'closed' (this side left). What comes before listen()
// waits for it. via: 'direct' or 'relay'; put(text) hands a text to the way to the other side, shut() closes the way.
// ping() asks how long a word takes there and back: the answer comes to onrtt(ms), and stays in rtt.
export class Link {
  constructor(via, put, shut) {
    const queue = [];
    Object.assign(this, { via, put, shut, queue, state: 'ok', over: false, listening: false, burst: 0, burstAt: 0, onfirst: null, onmessage: (m) => queue.push(m), onstate: () => {} });
    Object.assign(this, { pings: 0, pingAt: 0, rtt: null, onrtt: () => {} });
  }

  listen(onmessage, onstate) {
    Object.assign(this, { onmessage, onstate, listening: true });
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
    if (m.t === 'ping') return this.send({ t: 'pong', n: m.n });
    if (m.t === 'pong') {
      if (m.n === this.pings) this.onrtt(this.rtt = Math.round(performance.now() - this.pingAt)); // an older one is late
      return;
    }
    this.onmessage(m);
    const first = this.onfirst; // the meeting learns which way the guest took
    this.onfirst = null;
    first?.(this);
  }

  send(m) { if (!this.over) this.put(JSON.stringify(m)); }
  ping() { this.pingAt = performance.now(); this.send({ t: 'ping', n: ++this.pings }); }
  set(state) { this.state = state; this.onstate(state); }
  end(state) {
    if (this.over) return;
    this.over = true;
    this.shut();
    this.set(state);
  }
  // Let go without a word: the other way was taken.
  drop() {
    if (this.over) return;
    this.over = true;
    this.shut();
  }
  // Leave: the other side hears that this one went on purpose.
  close() { this.send({ t: 'bye' }); this.end('closed'); }
}

function directLink(pc, dc) {
  const link = new Link('direct', (text) => {
    if (dc.readyState !== 'open') return;
    try { dc.send(text); } catch { /* the channel is closing: onclose follows */ }
  }, () => { dc.close(); setTimeout(() => pc.close(), 500); }); // a goodbye still on its way goes out first
  dc.onmessage = (e) => link.receive(e.data);
  dc.onclose = () => link.end('lost');
  // the browser's own checks notice a vanished peer (within about half a minute), even while the window is in the background
  pc.onconnectionstatechange = () => {
    const s = pc.connectionState;
    if (s === 'failed' || s === 'closed') link.end('lost');
    else if (s === 'disconnected' && link.state === 'ok') link.set('unstable');
    else if (s === 'connected' && link.state === 'unstable') link.set('ok');
  };
  return link;
}

// The way round: the messages as notes under the game's topic, sealed with this direction's key and numbered (s). Each
// note says how far the other side's have come in (a); what is not acknowledged goes again, a quiet side gives a sign of
// life now and then, and the link is unstable after 20 s without a word from the other side, lost after a minute. Every
// note counts up (n): one copied from the relays and sent again later is no sign of life.
const AGAIN = 2000, BEAT = 8000, QUIET = 20000, GONE = 60000;
export function relayLink(meeting, session) {
  let seq = 0, next = 1, heard = Date.now(), said = 0, ack = 0, notes = 0, newest = 0;
  const unacked = new Map(), early = new Map();
  const post = (n, text) => {
    said = Date.now();
    seal(session.out, { s: n, a: next - 1, n: ++notes, m: text }).then((box) => meeting.post(session.topic, box)).catch(() => {});
  };
  const link = new Link('relay', (text) => {
    clearTimeout(ack); // this message takes the acknowledgement along
    unacked.set(++seq, { text, at: Date.now() });
    post(seq, text);
  }, () => {
    clearInterval(timer);
    clearTimeout(ack);
    setTimeout(() => meeting.off(session.topic), 500); // a goodbye still on its way goes out first
  });
  meeting.on(session.topic, async (box) => {
    const x = await unseal(session.in, box);
    if (link.over || !x || !Number.isInteger(x.s) || !Number.isInteger(x.a) || !Number.isInteger(x.n) || x.s < 0 || (x.s > 0 && typeof x.m !== 'string')) return;
    if (x.n > newest) {
      newest = x.n;
      heard = Date.now();
      if (link.state === 'unstable') link.set('ok');
    }
    for (const n of unacked.keys()) if (n <= x.a) unacked.delete(n);
    if (!x.s || x.s < next || x.s >= next + 500) return; // a sign of life, one seen before, or one far ahead
    early.set(x.s, x.m);
    while (early.has(next) && !link.over) {
      const m = early.get(next);
      early.delete(next++);
      link.receive(m);
    }
    clearTimeout(ack);
    ack = setTimeout(() => post(0), 300);
  });
  const timer = setInterval(() => {
    if (link.over || !link.listening) return;
    const now = Date.now(), quiet = now - heard;
    if (quiet > GONE) return link.end('lost');
    if (quiet > QUIET && link.state === 'ok') link.set('unstable');
    for (const [n, u] of unacked) if (now - u.at >= AGAIN) { u.at = now; post(n, u.text); }
    if (now - said > BEAT) post(0);
  }, AGAIN / 2);
  return link;
}

// ---------- what the other side may say ----------
const UCI = /^[a-h][1-8][a-h][1-8][qrbn]?$/;
const FEN = /^[1-8pnbrqkPNBRQK]{1,8}(\/[1-8pnbrqkPNBRQK]{1,8}){7} [wb] (-|[KQkqA-Ha-h]{1,4}) (-|[a-h][36]) \d{1,3} \d{1,4}( hill| 3check)?$/;
export const OFFERS = ['draw', 'takeback', 'rematch'];
const int = (x, lo, hi) => Number.isInteger(x) && x >= lo && x <= hi;
const isClock = (m) => Number.isInteger(m.base) && Number.isInteger(m.inc) && (m.base === 0 ? m.inc === 0 : int(m.base / 60000, 1, 180) && int(m.inc / 1000, 0, 60));
const MAX_PLY = 20000; // longer than any game the fifty-move rule allows
const SHAPE = {
  // goals: it knows the variants with a goal of their own (king of the hill, three-check; since 1.25)
  hello: (m) => int(m.v, 1, 1e6) && typeof m.name === 'string' && m.name.length <= 200,
  // the game the host sets up: start position, clock (base 0: none; whole minutes and seconds, as the setup has them)
  // and the guest's colour
  game: (m) => typeof m.fen === 'string' && FEN.test(m.fen) && !fenProblem(m.fen) && ['standard', '960', 'custom', ...VARIANTS].includes(m.start) &&
    (m.you === 'w' || m.you === 'b') && isClock(m),
  // ply: the moves before it; left: the mover's time after it, as the mover's own clock has it (null: no clock)
  move: (m) => int(m.ply, 0, MAX_PLY) && typeof m.uci === 'string' && UCI.test(m.uci) && (m.left === null || int(m.left, 0, 2e9)),
  offer: (m) => OFFERS.includes(m.what) && int(m.ply, 0, MAX_PLY),
  answer: (m) => OFFERS.includes(m.what) && int(m.ply, 0, MAX_PLY) && typeof m.yes === 'boolean',
  resign: () => true, // the sender gives up
  timeout: () => true, // the sender's own time ran out
  flag: () => true, // the sender says the receiver's time ran out
  abort: () => true, // the sender calls the game off before it has really begun
  // a line of the chat (cleaned where it is shown) or one of the quick words
  chat: (m) => (m.say === undefined ? typeof m.text === 'string' && m.text.length <= 2 * CHAT_MAX : m.text === undefined && QUICK.includes(m.say)),
  talk: (m) => typeof m.on === 'boolean', // in an open game: the sender would like to write freely, or not any more
  bye: () => true,
  // after the link broke off, how far the sender's game has come: its number of moves, the last of them (up to 8) and
  // its clock as [white, black] (null: none)
  resume: (m) => int(m.ply, 0, MAX_PLY) && Array.isArray(m.tail) && m.tail.length === Math.min(8, m.ply) && m.tail.every((u) => typeof u === 'string' && UCI.test(u)) &&
    (m.times === null || (Array.isArray(m.times) && m.times.length === 2 && m.times.every((x) => int(x, 0, 2e9)))),
  ping: (m) => int(m.n, 0, 1e9), // answered at once with a pong of the same n
  pong: (m) => int(m.n, 0, 1e9),
};

// A message from the other computer as the game may take it, or null: unknown kinds, wrong types, values out of range.
export function parseMessage(text) {
  if (typeof text !== 'string' || text.length > 1000) return null;
  let m;
  try { m = JSON.parse(text); } catch { return null; }
  return m && typeof m === 'object' && !Array.isArray(m) && Object.hasOwn(SHAPE, m.t) && SHAPE[m.t](m) ? m : null;
}

// ---------- open games ----------
// The host calls its game out at a meeting point every copy of Marble Chess knows, again and again, as the relays keep
// nothing; whoever looks at the list hears it within seconds, and a game no longer called out leaves the list. Everyone
// can read a call, so it holds the terms only: no name, no text of the host's. It is signed with a key made for this one
// game. Whoever wants to play knocks with a key of their own under the host's; from the two keys (ECDH) both work out a
// code nobody else can, and meet under it as two friends do, but round through the relays only.
const LOBBY = 'fda24eae114b04e7368666e0b8b0109ae583066ba49503531ee1d2e284b2f83a'; // SHA-256 of 'marble-chess open games'
const CALL = 6000, STALE = 20000, LIST_MAX = 100, OVER = '{"k":"over"}';
const GUESTS = 3, GUEST_MS = 25000, GUEST_MIN = 10000; // so many knocks are followed up at once, each for so long; a new one may take the oldest's place after a while

// What a call says, or null: the game's clock, start position, extra rule and the colour left for the guest (r: by lot).
export function parseCall(text) {
  if (typeof text !== 'string' || text.length > 300) return null;
  let m;
  try { m = JSON.parse(text); } catch { return null; }
  return m?.k === 'call' && m.v === PROTOCOL && isClock(m) && ['standard', '960', 'custom'].includes(m.start) && ['', ...VARIANTS].includes(m.rule) && ['w', 'b', 'r'].includes(m.you)
    ? { base: m.base, inc: m.inc, start: m.start, rule: m.rule, you: m.you } : null;
}

// Whether the game the host sends in the end (a 'game' message) is the one it called out.
export function keepsWord(call, m) {
  const fen = m.fen.split(' ').slice(0, 6).join(' ');
  return m.base === call.base && m.inc === call.inc && (ruleOf(m.fen) ?? '') === call.rule && (call.you === 'r' || m.you === call.you) &&
    (call.start === 'custom' || (call.start === '960' ? Array.from({ length: 960 }, (_, n) => fen960(n)).includes(fen) : fen === START_FEN));
}

// The code the holders of two keys share: 16 signs (80 bits) from ECDH on the curve of the relays' keys. null for no key.
export async function codeBetween(secret, pub) {
  try {
    const point = getSharedSecret(secret, unhex('02' + pub)); // its x is the same for either y the key may have
    const base = await crypto.subtle.importKey('raw', point.slice(1), 'HKDF', false, ['deriveBits']);
    const bits = await crypto.subtle.deriveBits({ name: 'HKDF', hash: 'SHA-256', salt: AAD, info: enc.encode('open game') }, base, CODE_LENGTH * 8);
    return Array.from(new Uint8Array(bits), (b) => SIGNS[b & 31]).join('');
  } catch {
    return null;
  }
}

// The games called out now. onGames([{ key, base, inc, start, rule, you }]) whenever the list changes, onLive(n, of): how
// many relays are open. Returns { close }.
export function openGames(onGames, onLive = () => {}) {
  const games = new Map(); // by the host's key; at: its latest call (its own clock), seen: when that came
  const tell = () => onGames([...games.values()].filter((g) => !g.over));
  let looked = 0;
  const meeting = new Meeting((n) => onLive(n, config.relays.length));
  meeting.on(LOBBY, async (text, ev) => {
    const call = parseCall(text), over = text === OVER;
    if ((!call && !over) || !Number.isInteger(ev.created_at) || Math.abs(Date.now() / 1000 - ev.created_at) > 600) return;
    if (++looked > 40 || !(await genuine(ev))) return; // more in a second is a flood; the honest ones call again
    const g = games.get(ev.pubkey);
    if (g) { // its terms stand
      if (ev.created_at < g.at) return;
      Object.assign(g, { at: ev.created_at, seen: Date.now() });
      if (over && !g.over) { g.over = true; tell(); }
    } else if (call && games.size < LIST_MAX) {
      games.set(ev.pubkey, { key: ev.pubkey, ...call, at: ev.created_at, seen: Date.now(), over: false });
      tell();
    }
  });
  const timer = setInterval(() => {
    looked = 0;
    const old = [...games.values()].filter((g) => Date.now() - g.seen > STALE);
    for (const g of old) games.delete(g.key);
    if (old.some((g) => !g.over)) tell();
  }, 1000);
  return { close() { clearInterval(timer); meeting.close(); } };
}

// Calls a game out until somebody takes it. call: as parseCall gives it. onStep: 'relays', 'open' (it is called out),
// 'guest' (somebody knocked), 'clock'; onLive as with hostGame. Returns { ready: a promise of { link, code }, cancel() }.
export function offerGame(call, onStep, onLive = () => {}) {
  const guests = new Map(), text = JSON.stringify({ k: 'call', v: PROTOCOL, ...call });
  let over = false, fail;
  const step = () => { if (!over) onStep(guests.size ? 'guest' : meeting.clockOff ? 'clock' : meeting.live ? 'open' : 'relays'); };
  const meeting = new Meeting((n) => { if (!over) { onLive(n, config.relays.length); step(); } }, step);
  const shout = () => meeting.say(LOBBY, text), timer = setInterval(shout, CALL);
  const send = (key) => { guests.get(key)?.job.cancel(); guests.delete(key); step(); }; // away
  const end = () => {
    over = true;
    clearInterval(timer);
    for (const g of guests.values()) g.job.cancel();
    meeting.last = null;
    meeting.post(LOBBY, OVER).finally(() => setTimeout(() => meeting.close(), 500));
  };
  const ready = new Promise((resolve, reject) => {
    fail = reject;
    // A knock needs no check of its signature: only the holder of its key can work out the code. Those who never come in
    // must not keep others out for long, nor make this side open connections without end.
    meeting.on(meeting.keys.pub, async (_text, ev) => {
      const code = !over && !guests.has(ev.pubkey) && await codeBetween(meeting.keys.secret, ev.pubkey);
      if (!code || over || guests.has(ev.pubkey)) return;
      const [oldest] = guests;
      if (guests.size >= GUESTS) { if (Date.now() - oldest[1].at < GUEST_MIN) return; send(oldest[0]); }
      const job = hostGame(code, () => {}, () => {}, false);
      guests.set(ev.pubkey, { job, at: Date.now() });
      step();
      const patience = setTimeout(() => send(ev.pubkey), GUEST_MS);
      job.ready.then((link) => { guests.delete(ev.pubkey); end(); resolve({ link, code }); }, () => {}).finally(() => clearTimeout(patience));
    });
  });
  step();
  shout();
  return { ready, cancel() { if (!over) { end(); fail(new Error('cancelled')); } } };
}

// Takes a game from the list. Returns as offerGame; fails as joinGame does ('nobody': it is taken, or its host is gone).
export function takeGame(game, onStep, onLive) {
  let job = null, over = false, fail;
  const door = new Meeting(() => {}); // only knocks: the two meet under the code
  const knock = () => door.say(game.key, 'knock'), timer = setInterval(knock, 3000);
  const end = (why) => { over = true; clearInterval(timer); door.close(); job?.cancel(); fail(new Error(why)); };
  const ready = new Promise((resolve, reject) => {
    fail = reject;
    door.on(LOBBY, async (text, ev) => { if (text === OVER && ev.pubkey === game.key && await genuine(ev) && !over) end('nobody'); });
    codeBetween(door.keys.secret, game.key).then((code) => {
      if (over) return;
      if (!code) return end('nobody');
      knock();
      job = joinGame(code, onStep, onLive, GUEST_MS / 1000, false);
      job.ready.then((link) => { job = null; resolve({ link, code }); end('over'); }, (e) => { if (!over) end(e.message); });
    });
  });
  return { ready, cancel() { if (!over) end('cancelled'); } };
}
