// Score-sheet paper drawn on a 2D canvas. One renderer serves the 3D sheet on the table,
// the large reading view and the archive, so a game looks the same everywhere.
import { t } from './i18n.js';

export const ROWS = 15; // moves per page
export const PAPER_RATIO = Math.SQRT2; // height / width, like A4
export const pageCount = (plies) => Math.max(1, Math.ceil(plies / (ROWS * 2)));
export const pageOfPly = (ply) => Math.max(0, Math.floor(ply / (ROWS * 2)));

const PRINT = '#2c2925', FAINT = '#8a8378', RULE = 'rgba(60,52,40,0.28)';
// what the moves are written with (the pen chosen in the settings): graphite, ballpoint, royal-blue fountain-pen ink,
// iron-gall ink from the quill; without a pen the moves appear in the ballpoint's blue-black
const INKS = { pencil: 'rgba(52,52,58,0.82)', ballpoint: '#121c38', fountain: '#1d3a91', quill: '#2a1b10', none: '#121c38' };
let ink = INKS.ballpoint, pencil = false;
export const setInk = (pen) => { ink = INKS[pen] || INKS.ballpoint; pencil = pen === 'pencil'; };
const HAND = 'Caveat, "Segoe Print", cursive';
const SERIF = '"Cormorant Garamond", Georgia, serif';
const SANS = 'Jost, "Segoe UI", sans-serif';

// Fonts must be loaded before a canvas can use them (sample text pulls in the Latin-ext and Cyrillic subsets too).
export function loadFonts() {
  const sample = 'Aa1 ąęłśżŞğİ ЖжКрФ';
  return Promise.all([
    '700 40px Caveat', '500 40px "Cormorant Garamond"', '600 40px "Cormorant Garamond"',
    'italic 500 40px "Cormorant Garamond"', '300 40px Jost', '400 40px Jost', '500 40px Jost',
  ].map((f) => document.fonts.load(f, sample).catch(() => {})));
}

// SAN with the piece letters of the current language (as people write them by hand).
export function localSan(san) {
  const L = t('pieceLetters').split(' ');
  const map = { K: L[0], Q: L[1], R: L[2], B: L[3], N: L[4] };
  return san.replace(/^[KQRBN]/, (c) => map[c]).replace(/=([QRBN])/, (_, c) => '=' + map[c]);
}

const rnd = (i) => { const x = Math.sin(i * 12.9898 + 4.1) * 43758.5453; return x - Math.floor(x); };

function paperBackground(ctx, w, h) {
  ctx.fillStyle = '#f4f0e6';
  ctx.fillRect(0, 0, w, h);
  // fibres and slight unevenness
  for (let i = 0; i < 900; i++) {
    ctx.fillStyle = `rgba(${rnd(i) < 0.5 ? '120,100,70' : '255,255,255'},${0.025 + rnd(i + 7) * 0.035})`;
    ctx.fillRect(rnd(i + 1) * w, rnd(i + 2) * h, 1 + rnd(i + 3) * w * 0.012, 1 + rnd(i + 4) * 1.5);
  }
  const v = ctx.createRadialGradient(w / 2, h / 2, h * 0.35, w / 2, h / 2, h * 0.8);
  v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(1, 'rgba(90,70,40,0.10)');
  ctx.fillStyle = v; ctx.fillRect(0, 0, w, h);
}

function label(ctx, text, x, y, size, align = 'left') {
  ctx.font = `500 ${size}px ${SANS}`;
  ctx.letterSpacing = `${size * 0.14}px`;
  ctx.fillStyle = FAINT;
  ctx.textAlign = align;
  ctx.fillText(text.toUpperCase(), x, y);
  ctx.letterSpacing = '0px';
}

function hand(ctx, text, x, y, size, seed, maxW) {
  ctx.save();
  ctx.translate(x + (rnd(seed) - 0.5) * size * 0.08, y + (rnd(seed + 1) - 0.5) * size * 0.08);
  ctx.rotate((rnd(seed + 2) - 0.5) * 0.05);
  ctx.font = `700 ${size}px ${HAND}`;
  ctx.fillStyle = ink;
  ctx.textAlign = 'left';
  ctx.fillText(text, 0, 0, maxW);
  ctx.restore();
}

// A red rubber stamp, slightly worn and rotated.
function stamp(ctx, text, cx, cy, size) {
  const c = document.createElement('canvas');
  const fs = size * 0.36;
  const m = c.getContext('2d');
  m.font = `600 ${fs}px ${SANS}`;
  m.letterSpacing = `${fs * 0.16}px`;
  const tw = m.measureText(text.toUpperCase()).width;
  c.width = Math.ceil(tw + fs * 1.6); c.height = Math.ceil(fs * 2.1);
  const x = c.getContext('2d');
  x.strokeStyle = x.fillStyle = '#a3201b';
  x.lineWidth = fs * 0.09;
  x.strokeRect(fs * 0.25, fs * 0.25, c.width - fs * 0.5, c.height - fs * 0.5);
  x.lineWidth = fs * 0.035;
  x.strokeRect(fs * 0.42, fs * 0.42, c.width - fs * 0.84, c.height - fs * 0.84);
  x.font = `600 ${fs}px ${SANS}`;
  x.letterSpacing = `${fs * 0.16}px`;
  x.textAlign = 'center'; x.textBaseline = 'middle';
  x.fillText(text.toUpperCase(), c.width / 2 + fs * 0.08, c.height / 2 + fs * 0.04);
  // wear: knock out specks of ink
  x.globalCompositeOperation = 'destination-out';
  for (let i = 0; i < c.width * c.height / 90; i++) {
    x.globalAlpha = 0.25 + rnd(i + 99) * 0.75;
    x.fillRect(rnd(i + 11) * c.width, rnd(i + 12) * c.height, 1 + rnd(i + 13) * 2.5, 1 + rnd(i + 14) * 2.5);
  }
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(-0.16);
  ctx.globalAlpha = 0.85;
  ctx.globalCompositeOperation = 'multiply';
  ctx.drawImage(c, -c.width / 2, -c.height / 2);
  ctx.restore();
}

const TABLE_TOP = 28; // the move table's top edge, in hundredths of the page width (below the opening line)

// Taken-back moves in a cell, oldest first: in ink each is crossed out and the next written after it; in pencil each
// is rubbed out and the next goes over the smudge. Draws them (unless draw is false) and returns where each one
// stands and where the move that counts is written: { at: [{ x, w, text }], x }.
function struckMoves(ctx, c, list = [], seed = 0, draw = true) {
  ctx.font = `700 ${c.size}px ${HAND}`;
  const at = [];
  let x = c.x;
  fitting(ctx, c, list).forEach((san, i) => {
    const text = localSan(san), w = strikeW(ctx, c, san) - c.size * 0.4;
    at.push({ x, w, text });
    if (draw) strikeWord(ctx, text, x, c.y, c.size, seed + i * 7, w);
    if (!pencil) x += w + c.size * 0.4;
  });
  return { at, x };
}

// The newest taken-back moves that fit in a cell and still leave room for the move that counts (in pencil they all go
// over one another). An older score sheet may hold more: those are left out.
const strikeW = (ctx, c, san) => Math.min(ctx.measureText(localSan(san)).width, c.maxW * 0.4) + c.size * 0.4;
function fitting(ctx, c, list) {
  if (pencil) return list;
  const room = c.maxW - ctx.measureText(localSan('Nxe4+')).width;
  let used = 0, k = list.length;
  while (k > 0 && used + strikeW(ctx, c, list[k - 1]) <= room) used += strikeW(ctx, c, list[--k]);
  return list.slice(k);
}

// Whether a cell's taken-back moves no longer fit beside a move: the sheet is then crumpled and a fresh one taken.
let measure;
export function crowded(list = []) {
  const w = 1000, ctx = (measure ??= document.createElement('canvas').getContext('2d')), c = cellOf(1, w, w * PAPER_RATIO);
  ctx.font = `700 ${c.size}px ${HAND}`;
  return fitting(ctx, c, list).length < list.length;
}

// One word taken back: crossed out with a curved stroke, or in pencil rubbed out to a grey smudge and a ghost.
function strikeWord(ctx, text, x, y, size, seed, w) {
  ctx.save();
  if (pencil) {
    ctx.globalAlpha = 0.2;
    hand(ctx, text, x, y, size, seed, w);
    ctx.globalAlpha = 1;
    ctx.fillStyle = 'rgba(96, 94, 100, 0.1)';
    ctx.beginPath();
    ctx.ellipse(x + w / 2, y - size * 0.3, w / 2 + size * 0.3, size * 0.42, (rnd(seed) - 0.5) * 0.1, 0, Math.PI * 2);
    ctx.fill();
    for (let k = 0; k < 4; k++) ctx.fillRect(x - size * 0.2, y - size * (0.62 - k * 0.15), w + size * 0.4, size * 0.05);
  } else {
    hand(ctx, text, x, y, size, seed, w);
    ctx.strokeStyle = ink; ctx.lineWidth = size * 0.075; ctx.lineCap = 'round';
    const ly = y - size * (0.28 + (rnd(seed) - 0.5) * 0.08);
    ctx.beginPath();
    ctx.moveTo(x - size * 0.12, ly + size * 0.05);
    ctx.quadraticCurveTo(x + w / 2, ly - size * 0.07, x + w + size * 0.14, ly - size * 0.02);
    ctx.stroke();
  }
  ctx.restore();
}

// Where a move is written on its page (canvas px): text origin on the baseline, letter size and room.
export function cellOf(ply, w, h) {
  const u = w / 100, L = 6 * u, R = w - 6 * u, t0 = TABLE_TOP * u + 3 * u, rh = (h - 14 * u - t0) / ROWS;
  const colN = L + 7 * u, colW = colN + (R - colN) / 2, r = Math.floor(ply / 2) % ROWS;
  return { x: (ply % 2 ? colW : colN) + 2.4 * u, y: t0 + r * rh + rh * 0.76, size: rh * 0.9, maxW: R - colW - 4 * u };
}

// The ink of one move, for the pen that writes it: from x0 to x1 along the baseline y, letters `size` high (after any
// taken-back moves in its cell).
export function inkSpan(ctx, ply, san, w, h, struck) {
  const c = cellOf(ply, w, h), text = localSan(san), x0 = struckMoves(ctx, c, struck?.[ply], 0, false).x;
  ctx.font = `700 ${c.size}px ${HAND}`;
  return { x0, x1: x0 + Math.min(ctx.measureText(text).width, c.maxW - (x0 - c.x)), y: c.y, size: c.size, letters: text.length };
}

// The newest taken-back move of a cell, for the pen that crosses (or rubs) it out.
export function struckSpan(ctx, ply, w, h, struck) {
  const c = cellOf(ply, w, h), last = struckMoves(ctx, c, struck?.[ply], 0, false).at.at(-1);
  return last && { x0: last.x, x1: last.x + last.w, y: c.y, size: c.size, letters: 2 };
}

// The opening's line where `text` differs from what was there (`was`), for the pen that writes it.
export function openingSpan(ctx, text, was, w) {
  const u = w / 100, x = 21 * u, wd = (s) => Math.min(ctx.measureText(s).width, 73 * u);
  ctx.font = `700 ${3.6 * u}px ${HAND}`;
  let k = 0;
  while (k < text.length && k < was.length && text[k] === was[k]) k++;
  return { x0: x + wd(text.slice(0, k)), x1: x + Math.max(wd(text), wd(was)), y: 25 * u, size: 3.6 * u, letters: Math.max(text.length, was.length) - k };
}

/**
 * Draw one page of a score sheet.
 * s: { white, black, date, info, opening, sans, page, current, result, stamp, pages?, struck? }
 *   current: ply to highlight (replay) or -1 · result: '1-0' | '0-1' | '1/2-1/2' | '' · stamp: short word or ''
 *   pages: page count for the footer when it differs from the moves' (a move about to be written)
 *   struck: { ply: [san, …] } moves taken back in that cell, oldest first
 */
export function drawPaper(ctx, w, h, s) {
  if (s.puzzle) return drawPuzzle(ctx, w, h, s);
  const u = w / 100;
  ctx.save();
  ctx.textBaseline = 'alphabetic';
  paperBackground(ctx, w, h);
  const L = 6 * u, R = w - 6 * u;

  // compact printed header: title, then the two players; everything else goes to the footer
  ctx.font = `600 ${3.1 * u}px ${SERIF}`;
  ctx.letterSpacing = `${0.55 * u}px`;
  ctx.fillStyle = PRINT; ctx.textAlign = 'left';
  ctx.fillText('MARBLE CHESS', L, 7 * u);
  ctx.letterSpacing = '0px';
  ctx.font = `italic 500 ${3.4 * u}px ${SERIF}`;
  ctx.fillStyle = '#5e574e'; ctx.textAlign = 'right';
  ctx.fillText(t('scoreSheet'), R, 7 * u);
  ctx.fillStyle = PRINT;
  ctx.fillRect(L, 8.8 * u, R - L, 0.26 * u);
  const mid = w / 2 + u;
  label(ctx, t('white'), L, 12.8 * u, 1.8 * u);
  label(ctx, t('black'), mid, 12.8 * u, 1.8 * u);
  hand(ctx, s.white, L, 18.2 * u, 5.4 * u, 1, mid - L - 3 * u);
  hand(ctx, s.black, mid, 18.2 * u, 5.4 * u, 2, R - mid);
  ctx.fillStyle = RULE;
  ctx.fillRect(L, 19.4 * u, mid - L - 3 * u, 0.15 * u);
  ctx.fillRect(mid, 19.4 * u, R - mid, 0.15 * u);
  // the opening, on its own line
  label(ctx, t('opening'), L, 24.6 * u, 1.8 * u);
  hand(ctx, s.opening || '', L + 15 * u, 25 * u, 3.6 * u, 5, R - L - 15 * u); // (openingSpan follows this)
  ctx.fillStyle = RULE;
  ctx.fillRect(L + 14 * u, 25.6 * u, R - L - 14 * u, 0.15 * u);

  // move table
  const top = TABLE_TOP * u, bottom = h - 14 * u, t0 = top + 3 * u, rh = (bottom - t0) / ROWS;
  const colN = L + 7 * u, colW = colN + (R - colN) / 2;
  label(ctx, '#', L + 3.5 * u, top + 2.2 * u, 1.8 * u, 'center');
  label(ctx, t('white'), colN + 2 * u, top + 2.2 * u, 1.8 * u);
  label(ctx, t('black'), colW + 2 * u, top + 2.2 * u, 1.8 * u);
  ctx.fillStyle = PRINT;
  ctx.fillRect(L, t0, R - L, 0.22 * u);
  ctx.fillStyle = RULE;
  for (let r = 1; r <= ROWS; r++) ctx.fillRect(L, t0 + r * rh, R - L, 0.15 * u);
  ctx.fillRect(colN, top, 0.15 * u, bottom - top);
  ctx.fillRect(colW, top, 0.15 * u, bottom - top);

  const first = s.page * ROWS, sans = s.sans || [];
  for (let r = 0; r < ROWS; r++) {
    const n = first + r, y = t0 + r * rh + rh * 0.76;
    ctx.font = `400 ${rh * 0.36}px ${SANS}`;
    ctx.fillStyle = FAINT; ctx.textAlign = 'center';
    ctx.fillText(String(n + 1), L + 3.5 * u, y - rh * 0.06);
    for (let k = 0; k < 2; k++) {
      const ply = n * 2 + k, gone = s.struck?.[ply];
      if (ply >= sans.length && !gone) continue;
      const c = cellOf(ply, w, h), x = c.x;
      if (ply === s.current) {
        // highlighter stroke
        ctx.fillStyle = 'rgba(250,206,70,0.55)';
        ctx.beginPath();
        ctx.moveTo(x - 1.2 * u, t0 + r * rh + rh * 0.16);
        ctx.lineTo(x + (R - colW) - 4 * u, t0 + r * rh + rh * 0.12);
        ctx.lineTo(x + (R - colW) - 4.6 * u, t0 + r * rh + rh * 0.92);
        ctx.lineTo(x - 0.8 * u, t0 + r * rh + rh * 0.88);
        ctx.fill();
      }
      const at = struckMoves(ctx, c, gone, ply * 3 + 11).x;
      if (ply < sans.length) hand(ctx, localSan(sans[ply]), at, c.y, c.size, ply * 3 + 10, c.maxW - (at - c.x));
    }
  }

  // footer: page, date, game, result box
  const pages = s.pages ?? pageCount(sans.length);
  if (pages > 1) {
    ctx.font = `400 ${1.8 * u}px ${SANS}`; ctx.fillStyle = FAINT; ctx.textAlign = 'left';
    ctx.fillText(t('pageOf', { n: s.page + 1, m: pages }), L, bottom + 2.6 * u);
  }
  const ly = h - 8.4 * u, vy = h - 3.4 * u, bx = R - 15 * u;
  label(ctx, t('date'), L, ly, 1.8 * u);
  hand(ctx, s.date || '', L, vy, 4.2 * u, 3, 24 * u);
  label(ctx, t('gameInfo'), L + 27 * u, ly, 1.8 * u);
  hand(ctx, s.info || '', L + 27 * u, vy, 4.2 * u, 4, bx - L - 30 * u);
  label(ctx, t('result'), bx, ly - 2.4 * u, 1.8 * u);
  ctx.strokeStyle = PRINT; ctx.lineWidth = 0.22 * u;
  ctx.strokeRect(bx, ly - 1.4 * u, R - bx, 7.4 * u);
  if (s.result) hand(ctx, s.result === '1/2-1/2' ? '½-½' : s.result, bx + 2 * u, vy, 5 * u, 7, R - bx - 3 * u);
  // the stamp goes on the last page, in the free rows under the last move (on a full page, over the footer)
  if (s.stamp && s.page === pages - 1) {
    const r = Math.floor(Math.max(0, sans.length - 1) / 2) % ROWS;
    stamp(ctx, s.stamp, w * 0.6, r < ROWS - 3 ? t0 + (r + 2.6) * rh : h - 7 * u, 9 * u);
  }
  ctx.restore();
}

// ---------- the training sheet: one puzzle, and the moves tried for it ----------
export const TRY_ROWS = 6; // lines for tries on a sheet
const TRY_TOP = 96.5, TRY_GAP = 6.4; // the first line's rule and the space between lines, in hundredths of the width
const STAMP_AT = [0.7, 0.585];

// Where each move of the tries stands: { id: { x, w, y, size, text } }. A line is one try (a long one runs on to the
// next); a move takes back nothing of its room when it is crossed out.
function tryWords(ctx, s, w) {
  const u = w / 100, size = 4.4 * u, at = {};
  ctx.font = `700 ${size}px ${HAND}`;
  s.rows.forEach((r, i) => {
    let x = 7.5 * u;
    const y = (TRY_TOP + i * TRY_GAP) * u - 1.1 * u;
    for (const e of r.entries) {
      const text = (e.num ? e.num + ' ' : '') + localSan(e.san), tw = ctx.measureText(text).width;
      at[e.id] = { x, w: tw, y, size, text };
      x += tw + size * 0.55;
    }
  });
  return at;
}

/**
 * The training sheet: the puzzle's position printed at the top, the player's tries written below.
 * s: { puzzle: true, no, white (white to move), board, played (or a quiz's question: ask), info, sheet, stamp,
 *   rows: [{ entries: [{ id, num, san, struck, hidden }] }] }: hidden moves are about to be written
 */
function drawPuzzle(ctx, w, h, s) {
  const u = w / 100, L = 6 * u, R = w - 6 * u;
  ctx.save();
  ctx.textBaseline = 'alphabetic';
  paperBackground(ctx, w, h);
  ctx.font = `600 ${3.1 * u}px ${SERIF}`;
  ctx.letterSpacing = `${0.55 * u}px`;
  ctx.fillStyle = PRINT; ctx.textAlign = 'left';
  ctx.fillText('MARBLE CHESS', L, 7 * u);
  ctx.letterSpacing = '0px';
  ctx.font = `italic 500 ${3.4 * u}px ${SERIF}`;
  ctx.fillStyle = '#5e574e'; ctx.textAlign = 'right';
  ctx.fillText(t('training'), R, 7 * u);
  ctx.fillStyle = PRINT;
  ctx.fillRect(L, 8.8 * u, R - L, 0.26 * u);
  // the puzzle's number (in Jost: the serif's old-style 1 reads as I), who is to move
  ctx.font = `500 ${4.4 * u}px ${SANS}`;
  ctx.textAlign = 'left';
  ctx.fillText(t('puzzleN', { n: s.no }), L, 16.6 * u);
  ctx.beginPath();
  ctx.arc(R - 1.3 * u, 15 * u, 1.3 * u, 0, Math.PI * 2);
  ctx.lineWidth = 0.3 * u; ctx.strokeStyle = PRINT; ctx.fillStyle = s.white ? '#fbf8f1' : PRINT;
  ctx.fill(); ctx.stroke();
  ctx.font = `500 ${2.6 * u}px ${SERIF}`;
  ctx.fillStyle = PRINT; ctx.textAlign = 'right';
  const side = t(s.white ? 'white' : 'black');
  ctx.fillText(side, R - 3.8 * u, 15.9 * u);
  label(ctx, t('toMove'), R - 5.4 * u - ctx.measureText(side).width, 15.6 * u, 1.8 * u, 'right');
  // the position, with its files and ranks
  const D = 58 * u, dx = (w - D) / 2, dy = 21 * u, q = D / 8;
  drawDiagram(ctx, dx, dy, D, s.board);
  ctx.font = `400 ${1.7 * u}px ${SANS}`;
  ctx.fillStyle = FAINT; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  for (let i = 0; i < 8; i++) {
    ctx.fillText('abcdefgh'[i], dx + i * q + q / 2, dy + D + 1.8 * u);
    ctx.fillText(String(8 - i), dx - 1.8 * u, dy + i * q + q / 2);
  }
  ctx.textBaseline = 'alphabetic';
  // what was played in the game, in print
  ctx.font = `italic 500 ${2.9 * u}px ${SERIF}`;
  ctx.fillStyle = '#5e574e'; ctx.textAlign = 'left';
  ctx.fillText(s.ask ?? `${t('playedInGame')} ${s.played}`, L, 86.5 * u, R - L); // a quiz: its question
  // the lines for the tries
  label(ctx, t('wsTries'), L, 90.6 * u, 1.8 * u);
  ctx.fillStyle = RULE;
  for (let i = 0; i < TRY_ROWS; i++) ctx.fillRect(L, (TRY_TOP + i * TRY_GAP) * u, R - L, 0.15 * u);
  const words = tryWords(ctx, s, w);
  s.rows.forEach((r, i) => r.entries.forEach((e, k) => {
    const at = words[e.id];
    if (e.hidden) return;
    if (e.struck) strikeWord(ctx, at.text, at.x, at.y, at.size, i * 13 + k * 3, at.w);
    else hand(ctx, at.text, at.x, at.y, at.size, i * 13 + k * 3, R - at.x);
  }));
  ctx.font = `400 ${1.8 * u}px ${SANS}`;
  ctx.fillStyle = FAINT; ctx.textAlign = 'left';
  ctx.fillText(s.info || '', L, h - 3.4 * u);
  // a later sheet of the same puzzle: numbered by hand in the corner, in a ring
  if (s.sheet > 1) {
    ctx.save();
    ctx.strokeStyle = ink; ctx.lineWidth = 0.35 * u;
    ctx.beginPath(); ctx.ellipse(R - 1.8 * u, h - 4.6 * u, 2.4 * u, 2.1 * u, 0.2, 0, Math.PI * 2); ctx.stroke();
    ctx.restore();
    hand(ctx, String(s.sheet), R - 2.8 * u, h - 3.3 * u, 3.6 * u, 9, 4 * u);
  }
  if (s.stamp) stamp(ctx, s.stamp, w * STAMP_AT[0], h * STAMP_AT[1], 11 * u);
  ctx.restore();
}

// The ink of one move of the tries (its id), for the pen that writes it or crosses it out.
export function trySpan(ctx, s, id, w) {
  const at = tryWords(ctx, s, w)[id];
  return at && { x0: at.x, x1: at.x + at.w, y: at.y, size: at.size, letters: at.text.length };
}

// Where the stamp lands (canvas px): [x, y, width, height], with room for its tilt.
export function stampRect(w, h) {
  const u = w / 100;
  return [w * STAMP_AT[0] - 21 * u, h * STAMP_AT[1] - 9 * u, 42 * u, 18 * u];
}

// A printed diagram of a position (0x88 board array), for archive sheets.
const GLYPH = { 1: '♟', 2: '♞', 3: '♝', 4: '♜', 5: '♛', 6: '♚' };
export function drawDiagram(ctx, x, y, size, board) {
  const q = size / 8;
  ctx.save();
  ctx.fillStyle = '#f7f4ec'; ctx.fillRect(x, y, size, size);
  ctx.fillStyle = '#c9c2b4';
  for (let r = 0; r < 8; r++) for (let f = 0; f < 8; f++) if ((r + f) % 2) ctx.fillRect(x + f * q, y + r * q, q, q);
  ctx.strokeStyle = '#2c2925'; ctx.lineWidth = Math.max(1, size / 160);
  ctx.strokeRect(x, y, size, size);
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.font = `${q * 0.86}px "Segoe UI Symbol", "DejaVu Sans", sans-serif`;
  for (let r = 0; r < 8; r++) {
    for (let f = 0; f < 8; f++) {
      const p = board[r * 16 + f];
      if (!p) continue;
      const cx = x + f * q + q / 2, cy = y + r * q + q * 0.54, g = GLYPH[p & 7] + '︎';
      // solid glyphs for both colours: white ones get a dark outline, black ones are filled dark
      ctx.lineWidth = q * 0.09; ctx.lineJoin = 'round';
      if (p & 8) { ctx.fillStyle = '#1e1b18'; ctx.fillText(g, cx, cy); } else { ctx.strokeStyle = '#1e1b18'; ctx.strokeText(g, cx, cy); ctx.fillStyle = '#fbf8f1'; ctx.fillText(g, cx, cy); }
    }
  }
  ctx.restore();
}
