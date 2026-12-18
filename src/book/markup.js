// The book's markup and its diagrams, without the DOM (so the tests can read every page): see parse().
import { Position, START_FEN, toUci, fenProblem } from '../engine/chess.js';
import { parsePgn, sanMove } from '../pgn.js';
import { GAMES } from './games.js';

// ---------- the markup ----------
// Blocks are separated by blank lines:  # Chapter {index terms; …}   ## Section {terms}   - list item
// | table | row |  (the first row is the header)   > note   @ board | dots | arrows | caption   (@s: a small board; two
// in a row stand side by side; board: a FEN board, moves from the start, e.g. "e2e4 e7e5", or a game of games.js after
// n plies, e.g. "opera 31")   = game a-b: its moves a to b (plies) printed   ! play: the board before it played out
// against the computer   ! replay game: that game on the board   ? FEN | solutions (UCI) | question: a quiz task, solved
// on the board and kept for training (two in a row stand side by side)   anything else: text, with *italics*, **bold**
// and `code`.
export const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

// text → words as HTML, each wrapped in the tags around it, so a paragraph can break between any two of them
// castling and results never break at their hyphens: O-O, 0-0-0, 1-0, ½-½
export const nobreak = (s) => s.replace(/([O0½1])-(?=[O0½1])/g, '$1\u2060-\u2060');

export function words(text) {
  const out = [];
  let open = [], glue = false;
  for (const part of text.split(/(\*\*|\*|`)/)) {
    const tag = { '**': 'strong', '*': 'em', '`': 'code' }[part];
    if (tag) { open = open.includes(tag) ? open.filter((x) => x !== tag) : [...open, tag]; continue; }
    // (a no-break space, as French sets before : ; ? !, keeps its word and the sign together)
    for (const w of part.split(/([ \t\r\n]+)/)) {
      if (!w) continue;
      if (/^[ \t\r\n]+$/.test(w)) { glue = false; continue; }
      const html = open.reduceRight((s, tg) => `<${tg}>${s}</${tg}>`, nobreak(esc(w)));
      if (glue && out.length) out[out.length - 1] += html; else out.push(html);
      glue = true;
    }
  }
  return out;
}

export function parse(src) {
  const blocks = [], last = () => blocks.at(-1);
  let para = null;
  const flush = () => { if (para) blocks.push({ type: 'p', words: words(para.join(' ')), src: para.join(' ') }); para = null; };
  for (const raw of src.split('\n')) {
    const line = raw.trim();
    let m;
    if (!line) flush();
    else if ((m = /^(#{1,2}) (.+?)(?: \{(.+)\})?$/.exec(line))) {
      flush();
      blocks.push({ type: m[1].length === 1 ? 'h1' : 'h2', text: m[2], terms: m[3] ? m[3].split(';').map((s) => s.trim()) : [] });
    } else if ((m = /^(@s?|\?) (.+)$/.exec(line))) {
      flush();
      const f = m[2].split('|').map((s) => s.trim()), quiz = m[1] === '?';
      const [pos, dots = '', arrows = '', caption = ''] = quiz ? [f[0], '', '', f[2]] : f;
      const b = { type: 'board', pos, dots: dots.split(/\s+/).filter(Boolean), arrows: arrows.split(/\s+/).filter(Boolean), caption };
      if (quiz) b.sol = f[1].split(/\s+/);
      if (m[1] === '@') blocks.push(b);
      else if (last()?.type === 'boards' && last().list.length < 2 && !para) last().list.push(b);
      else blocks.push({ type: 'boards', list: [b] });
    } else if ((m = /^= (\w+)(?: (\d+)-(\d+))?$/.exec(line))) {
      flush();
      const n = playedGame(m[1]).ucis.length;
      blocks.push({ type: 'moves', game: m[1], from: m[2] ? +m[2] : 0, to: m[3] ? Math.min(n, +m[3]) : n });
    } else if ((m = /^! (play|replay)(?: (\w+))?$/.exec(line))) {
      flush();
      const board = blocks.findLast((b) => b.type === 'board' || b.type === 'boards');
      const arg = m[1] === 'replay' ? (playedGame(m[2]), m[2]) : (board?.list?.at(-1) ?? board)?.pos;
      if (m[1] === 'play' && !/^\S+ [wb] /.test(arg ?? '')) throw new Error('book: "! play" needs a board with a full FEN before it');
      blocks.push({ type: 'act', act: m[1], arg });
    } else if (line.startsWith('- ')) {
      flush();
      if (last()?.type !== 'ul') blocks.push({ type: 'ul', items: [] });
      last().items.push(words(line.slice(2)).join(' '));
    } else if (line.startsWith('|')) {
      flush();
      if (last()?.type !== 'table') blocks.push({ type: 'table', rows: [] });
      last().rows.push(line.replace(/^\||\|$/g, '').split('|').map((c) => words(c.trim()).join(' ')));
    } else if (line.startsWith('> ')) {
      flush();
      if (last()?.type !== 'note') blocks.push({ type: 'note', words: [] });
      last().words.push(...words(line.slice(2)));
    } else (para ??= []).push(line);
  }
  flush();
  return blocks;
}

// An opening cited as "**Name** (C60): 1.e4 e5 2.Sf3 …" in a book with these piece letters: its code and its moves as
// UCI (they end where the words begin, or at a full stop or comma); null for any other paragraph.
// (a piece's letters: one capital and perhaps a small letter, as the Russian Кр)
const CITE = /^\*\*[^*]+\*\* \(([A-E]\d\d)\): (1\..*)/, MOVE = /^(?:\d+\.)?((?:\p{Lu}\p{Ll}?)?[a-h]?[1-8]?x?[a-h][1-8]|[O0]-[O0](?:-[O0])?)[+#]?([.,]?)$/u;
// A diagram's position to look at on the board: from the start with the moves to it (a game's after n plies), or a
// FEN. The book's FEN diagrams name no side to move: white's, unless that cannot be. null: nothing to play there
// (no kings, a game already over).
export function boardPos(pos) {
  if (!pos.includes('/')) {
    const at = /^([a-z]\w*) (\d+)$/.exec(pos);
    return { start: START_FEN, ucis: at ? playedGame(at[1]).ucis.slice(0, +at[2]) : pos.split(/\s+/) };
  }
  const fen = pos.trim().includes(' ') ? pos.trim() : [' w - - 0 1', ' b - - 0 1'].map((x) => pos.trim() + x).find((f) => !fenProblem(f));
  return fen && !fenProblem(fen) ? { start: fen, ucis: [] } : null;
}

export function citedLine(src, letters = 'K Q R B N') {
  const m = CITE.exec(src);
  if (!m) return null;
  const pos = new Position(START_FEN), ucis = [];
  // the book's letters for K Q R B N, the longest first (Кр before К)
  const own = letters.split(' ').map((x, i) => [x, 'KQRBN'[i]]).sort((a, b) => b[0].length - a[0].length);
  for (const tok of m[2].split(' ')) {
    const t = MOVE.exec(tok);
    if (!t) break;
    const san = t[1].replace(/0/g, 'O'), p = own.find(([x]) => san.startsWith(x));
    const mv = sanMove(pos, p ? p[1] + san.slice(p[0].length) : san);
    if (!mv) throw new Error(`book: ${tok} in "${m[2]}"`);
    ucis.push(toUci(mv));
    pos.make(mv);
    if (t[2]) break;
  }
  return { eco: m[1], ucis };
}

// ---------- diagrams ----------
// Our own figurine set, drawn for these diagrams: every piece is a stack of outlined parts on a common plinth
// (100 × 100 units); `lines` are details drawn in the other colour.
export const PLINTH = 'M24 92h52a3 3 0 0 0 3-3v-3a3 3 0 0 0-3-3H24a3 3 0 0 0-3 3v3a3 3 0 0 0 3 3z';
export const GLYPHS = {
  P: { parts: ['<circle cx="50" cy="36" r="13"/>', 'M37 58q0-6 6-6h14q6 0 6 6z', 'M38 58h24q2 14 10 25H28q8-11 10-25z'], lines: 'M38 58h24' },
  R: { parts: ['M28 17h8v7h9v-7h10v7h9v-7h8v17H28z', 'M30 34h40l-2 6H32z', 'M34 40h32l2 35H32z', 'M28 75h44l2 8H26z'], lines: 'M28 34h44M31 40h38M32 75h36' },
  B: { parts: ['<circle cx="50" cy="12" r="5"/>', 'M50 17c14 8 18 22 10 35H40c-8-13-4-27 10-35z', 'M36 52h28l-2 6H38z', 'M40 58h20q2 14 10 25H30q8-11 10-25z'], lines: 'M54 27l-8 12M37 52h26M39 58h22' },
  N: { parts: ['M67 83H28q2-14 14-23 4-4 2-8-8 4-16 8-9 2-11-6-2-8 6-14l16-16q2-8 8-12l2-6 6 6q19 6 21 32 0 22-10 41z'], lines: 'M57 15q13 9 15 35', eye: true },
  Q: { parts: ['<circle cx="22" cy="21" r="5"/>', '<circle cx="36" cy="14" r="5"/>', '<circle cx="50" cy="11" r="5"/>', '<circle cx="64" cy="14" r="5"/>', '<circle cx="78" cy="21" r="5"/>',
    'M22 25l10 25 4-30 8 28 6-32 6 32 8-28 4 30 10-25-8 33H30z', 'M30 58h40l-2 6H32z', 'M34 64h32q0 10 6 19H28q6-9 6-19z'], lines: 'M30 58h40M32 64h36' },
  K: { parts: ['M47 3h6v7h6v6h-6v8h-6v-8h-6v-6h6z', 'M50 24c14-2 26 6 22 18l-6 14H34l-6-14c-4-12 8-20 22-18z', 'M32 56h36l-2 6H34z', 'M36 62h28q0 12 6 21H30q6-9 6-21z'], lines: 'M32 56h36M34 62h32' },
};
const INK = '#2b2219', PAPER = '#f6efe1';
function symbol(type, white) {
  const g = GLYPHS[type], fill = white ? '#fffdf7' : INK, detail = white ? INK : PAPER;
  const part = (p) => (p.startsWith('<') ? p.replace('/>', ` fill="${fill}"/>`) : `<path d="${p}" fill="${fill}"/>`);
  return `<symbol id="bk-${white ? 'w' : 'b'}${type}" viewBox="0 0 100 100"><g stroke="${INK}" stroke-width="3.2" stroke-linejoin="round">${g.parts.map(part).join('')}${part(PLINTH)}</g>`
    + `<path d="${g.lines}${white ? '' : 'M23 83h54'}" stroke="${detail}" stroke-width="${white ? 3 : 2.4}" fill="none" stroke-linecap="round"${white && type !== 'B' && type !== 'N' ? ' opacity="0"' : ''}/>`
    + (g.eye ? `<circle cx="40" cy="31" r="3" fill="${detail}"/>` : '') + '</symbol>';
}
// the pieces, the hatching of the dark squares and the arrow head, once per document
export function defs() {
  const sym = Object.keys(GLYPHS).flatMap((k) => [symbol(k, true), symbol(k, false)]).join('');
  return `<svg id="bk-defs" width="0" height="0" style="position:absolute" aria-hidden="true"><defs>
    <pattern id="bk-hatch" width="0.14" height="0.14" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="0.14" height="0.14" fill="#efe4cf"/><rect width="0.05" height="0.14" fill="#7a6650"/></pattern>
    <marker id="bk-head" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="2.6" markerHeight="2.6" orient="auto-start-reverse"><path d="M0 0L10 5 0 10z" fill="#8e2b21"/></marker>
    ${sym}</defs></svg>`;
}

// A game of games.js with its moves as UCI and as SAN (English letters), read once.
const played = {};
export function playedGame(id) {
  if (played[id]) return played[id];
  const g = GAMES[id], pg = g && parsePgn(g.moves).games[0];
  if (!pg || pg.error) throw new Error(`book: game ${id}: ${pg ? pg.error.move : 'unknown'}`);
  const p = new Position(START_FEN);
  const sans = pg.ucis.map((u) => { const m = p.moveFromUci(u), san = p.san(m); p.make(m); return san; });
  return (played[id] = { ...g, id, ucis: pg.ucis, sans });
}

const xy = (name) => [name.charCodeAt(0) - 97, 8 - +name[1]];
// A board: a FEN board, moves (UCI) from the start or a game after n plies; the last move is shaded.
export function boardOf(pos) {
  if (pos.includes('/')) return { board: pos.split(' ')[0], last: null };
  const at = /^([a-z]\w*) (\d+)$/.exec(pos);
  if (at) pos = playedGame(at[1]).ucis.slice(0, +at[2]).join(' ');
  const p = new Position(START_FEN);
  let last = null;
  for (const u of pos.split(/\s+/)) {
    const m = p.moveFromUci(u);
    if (!m) throw new Error(`book: ${u} is not legal in ${p.fen()}`);
    p.make(m);
    last = u;
  }
  return { board: p.fen().split(' ')[0], last };
}
export function diagram({ pos, dots = [], arrows = [] }) {
  const { board, last } = boardOf(pos), occupied = new Set();
  let s = '<rect x="0" y="0" width="8" height="8" fill="#fbf6ea"/>';
  for (let y = 0; y < 8; y++) for (let x = 0; x < 8; x++) if ((x + y) % 2) s += `<rect x="${x}" y="${y}" width="1" height="1" fill="url(#bk-hatch)"/>`;
  if (last) for (const n of [last.slice(0, 2), last.slice(2, 4)]) { const [x, y] = xy(n); s += `<rect x="${x}" y="${y}" width="1" height="1" fill="#c9962e" opacity="0.32"/>`; }
  board.split('/').forEach((row, y) => {
    let x = 0;
    for (const c of row) {
      if (/\d/.test(c)) { x += +c; continue; }
      s += `<use href="#bk-${c === c.toUpperCase() ? 'w' : 'b'}${c.toUpperCase()}" x="${x + 0.06}" y="${y + 0.04}" width="0.88" height="0.88"/>`;
      occupied.add(`${x},${y}`);
      x++;
    }
  });
  for (const d of dots) {
    const [x, y] = xy(d);
    s += occupied.has(`${x},${y}`) ? `<circle cx="${x + 0.5}" cy="${y + 0.5}" r="0.44" fill="none" stroke="#8e2b21" stroke-width="0.06"/>`
      : `<circle cx="${x + 0.5}" cy="${y + 0.5}" r="0.13" fill="${INK}" opacity="0.7"/>`;
  }
  for (const a of arrows) {
    const [x1, y1] = xy(a.slice(0, 2)), [x2, y2] = xy(a.slice(2, 4)), len = Math.hypot(x2 - x1, y2 - y1), k = (len - 0.3) / len;
    s += `<line x1="${x1 + 0.5}" y1="${y1 + 0.5}" x2="${x1 + 0.5 + (x2 - x1) * k}" y2="${y1 + 0.5 + (y2 - y1) * k}" stroke="#8e2b21" stroke-width="0.11" stroke-linecap="round" opacity="0.85" marker-end="url(#bk-head)"/>`;
  }
  s += '<rect x="0" y="0" width="8" height="8" fill="none" stroke="#2b2219" stroke-width="0.05"/><rect x="-0.1" y="-0.1" width="8.2" height="8.2" fill="none" stroke="#2b2219" stroke-width="0.02"/>';
  for (let i = 0; i < 8; i++) s += `<text x="${i + 0.5}" y="8.47">${'abcdefgh'[i]}</text><text x="-0.32" y="${i + 0.6}">${8 - i}</text>`;
  return `<svg class="bk-board" viewBox="-0.62 -0.2 8.84 8.84" role="img">${s}</svg>`;
}
