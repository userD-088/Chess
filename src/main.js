// Game controller: wires rules, AI, 3D stage, clock, score sheet, sounds, archive and UI together.
import '@fontsource/cormorant-garamond/500.css';
import '@fontsource/cormorant-garamond/600.css';
import '@fontsource/cormorant-garamond/500-italic.css';
import '@fontsource/jost/300.css';
import '@fontsource/jost/400.css';
import '@fontsource/jost/500.css';
import '@fontsource/caveat/700.css';
import './style.css';
import { Vector3 } from 'three';
import { Stage, sqToWorld, TABLE_Y, ROOMS } from './three/stage.js';
import { PIECE_STYLES, PIECE_SETS, BOARD_SETS, TABLE_SETS } from './three/designs.js';
import { ChessClock, ScoreSheet, makeCup, makeBook, makeFrame, makeLamp, formatTime, CLOCK_TYPES, PENS } from './three/props.js';
import { Library } from './three/library.js';
import { Study } from './three/study.js';
import { Photo, VIEWS } from './three/photo.js';
import { loadFonts, localSan, TRY_ROWS, crowded, pageOfPly } from './paper.js';
import { Game } from './engine/game.js';
import { Position, START_FEN, BLACK, WHITE, sqName, F_CAPTURE, F_CASTLE, mFrom, mTo, mFlags, mPromo, toUci, castleSquares, fen960, fenProblem, premoveSquares, PAWN, QUEEN, ruleOf, HILL } from './engine/chess.js';
import { AI, analyseGame } from './ai.js';
import { review, judge, grade, motifOf, endingOf, hangingSquares, ERRORS } from './engine/analysis.js';
import { LEVEL_ELO, STYLES } from './engine/search.js';
import { Sound, AMBIENCES } from './sound.js';
import { loadOpenings, openingOf } from './openings.js';
import { parsePgn, typedMove, PGN_MAX_GAMES } from './pgn.js';
import { Voice, VOICES, moveWords } from './voice.js';
import { gameStats, outcome, dayKey } from './stats.js';
import { puzzles, logTries } from './training.js';
import { loadTactics, dailyPuzzle, nextPuzzle, ratePuzzle } from './tactics.js';
import { LESSONS, Task } from './school.js';
import { UI, parseTc, badgeCanvas, ARROW_STYLES } from './ui.js';
import { openBook, bookInfo, searchBooks, motifPage, openingPage, headingPage, BOOKS } from './book.js';
import { version } from '../package.json';
import { playedGame } from './book/markup.js';
import { GAMES } from './book/games.js';
import { holdCursor } from './cursors.js';
import { t, setLang, getLang } from './i18n.js';
import { PROTOCOL, QUICK, newCode, showCode, readCode, cleanName, cleanChat, hostGame, joinGame, openGames, offerGame, takeGame, keepsWord, probeRelays, diagnose, netReport, patienceOf, config as netConfig } from './online.js';
import { DEFAULT_SETTINGS, loadSettings, saveSettings, initArchive, onArchiveError, backupText, readBackup, restoreBackup, loadArchive, saveEntry, addEntries, patchEntries, deleteEntries, loadSolved, saveSolved, loadFiled, saveFiled, loadReading, saveReading, loadQuiz, saveQuiz, loadRepertoire, saveRepertoire, loadTactic, saveTactic, loadCoords, saveCoords, loadSchool, saveSchool } from './storage.js';

const settings = loadSettings();
setLang(settings.lang);
if (!window.desktop) settings.fullscreen = false; // a browser always starts windowed
else if (settings.fullscreen) window.desktop.setFullscreen(true);
const canvas = document.getElementById('scene');
const ui = new UI(document.getElementById('ui'));
// a change to the archive that could not be written is said at once, not found out later
onArchiveError((e) => { console.error(e); ui.toast(t('archiveError', { why: String(e?.message ?? e).match(/\bE[A-Z]{2,}\b/)?.[0] ?? '?' }), 9000); });
await initArchive();
let stage;
try {
  stage = new Stage(canvas);
} catch (e) {
  // no WebGL 2 (blocked or outdated graphics driver): say so instead of leaving a black window
  document.getElementById('loading').remove();
  ui.showMessage(t('noWebgl'));
  throw e;
}
const autoQuality = detectQuality();
for (const [k, list] of [['style', PIECE_STYLES], ['pieces', PIECE_SETS], ['board', BOARD_SETS], ['table', TABLE_SETS], ['clock', CLOCK_TYPES], ['pen', PENS], ['cursor', ['normal', 'system']], ['voice', VOICES],
  ['room', Object.keys(ROOMS)], ['ambience', ['off', ...Object.keys(AMBIENCES)]], ['ink', ['green', 'red', 'blue', 'yellow']]]) {
  if (!list.includes(settings[k])) settings[k] = DEFAULT_SETTINGS[k];
}
stage.design = { style: settings.style, pieces: settings.pieces, board: settings.board, table: settings.table };
applyCursor();
await Promise.all([stage.ready.then(applyRoom), loadFonts()]);
await applyQuality();
stage.covered = () => ui.layer.classList.contains('is-desk'); // archive / reader hide the table: save the GPU
const library = new Library(stage, BOOKS);
const study = new Study(stage);
const darkroom = new Photo(stage);
const clock3d = new ChessClock(stage);
const sheet = new ScoreSheet(stage);
const sound = new Sound(settings.volume);
sound.setMaterial(settings.pieces);
applyAmbience();
document.addEventListener('visibilitychange', applyAmbience);
if (settings.ambience !== 'off') sound.unlock(); // the app may play at once, a browser after the first click or key
for (const e of ['pointerdown', 'keydown']) window.addEventListener(e, () => sound.unlock(), { once: true, capture: true });
const voice = new Voice(sound, settings.voice);
loadOpenings().then(() => { if (S) drawSheet(false); }); // names appear once the table is in
clock3d.setType(settings.clock);
sheet.setPen(settings.pen);
clock3d.onTick = () => { if (settings.clockTick) sound.tick(); };
sheet.onWrite = (ms) => { if (settings.penSound) sound.write(settings.pen, ms); };
const ai = new AI();
const desktop = window.desktop; // set by the Electron preload script

let S = null; // the current session (game being played or replayed)
let pen = null; // an arrow or circle being drawn on the board (draw())
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

// ---------- quality ----------
function detectQuality() {
  const gl = stage.renderer.getContext();
  const ext = gl.getExtension('WEBGL_debug_renderer_info');
  const name = ext ? String(gl.getParameter(ext.UNMASKED_RENDERER_WEBGL)) : '';
  if (/swiftshader|llvmpipe|software|basic render/i.test(name)) return 0;
  if (/intel|uhd|iris|hd graphics|mali|adreno|powervr|radeon\(tm\) graphics|vega \d+ graphics/i.test(name) && !/arc/i.test(name)) return 1;
  return 2;
}
function applyQuality() {
  const q = settings.quality === 'auto' ? autoQuality : { low: 0, medium: 1, high: 2, ultra: 3 }[settings.quality] ?? autoQuality;
  if (q !== stage.quality) return stage.setQuality(q);
}
// Without its picture (a broken installation) the table stays in the studio.
function applyRoom() { return stage.setRoom(settings.room).catch((e) => { console.error(e); return stage.setRoom('studio'); }); }
// Rain or fire falls silent while the window is out of sight.
function applyAmbience() { sound.setAmbience(document.hidden ? 'off' : settings.ambience, settings.ambienceVolume); }
// In "auto" mode, step down once if the menu's slow orbit can't hold ~25 fps.
let slowFrames = 0;
stage.onFrame((now, dt) => {
  if (settings.quality !== 'auto' || !stage.orbiting || stage.quality === 0 || document.hidden) { slowFrames = 0; return; }
  slowFrames = dt > 0.04 ? slowFrames + 1 : Math.max(0, slowFrames - 2);
  if (slowFrames > 90) { slowFrames = 0; stage.setQuality(stage.quality - 1); }
});

// ---------- helpers ----------
const capturedOf = (game) => game.moves.filter((m) => m.captured).map((m) => m.captured);
const sans = (game) => game.moves.map((m) => m.san);
const humanTurn = () => S && S.mode !== 'replay' && !S.game.result && !S.paused && !S.busy && !S.past && !S.net?.down &&
  (S.mode === 'pvp' || S.game.turn === S.human);
// While the opponent is to move, against the computer and online, moves can be made ahead (premoves), several in a row
// (S.pre, in their order), unless the player turned them off.
const preTurn = () => settings.premoves && S && !S.blind && (S.mode === 'ai' || S.mode === 'online') && !S.game.result && !S.paused && !S.busy && !S.past &&
  !S.net?.down && S.game.turn !== S.human;
const ownsPiece = (p) => p && (p & BLACK) === (preTurn() ? S.human : S.game.turn);
// The board as the moves made ahead leave it, for choosing the next one: each piece where it was sent (a castling king
// alone, and no castling after it), whatever stands there now; each move is checked once its turn comes (playPre).
function ahead() {
  const pos = S.game.pos;
  if (!S.pre) return pos;
  const board = pos.board.slice();
  for (const p of S.pre) { board[p.to] = board[p.from]; board[p.from] = 0; }
  return { board, castling: pos.castling & (S.human ? 3 : 12), rookSq: pos.rookSq };
}
// whether the player can pick up the piece on sq (ahead of the game: on the board as the moves made ahead leave it)
const mineAt = (sq) => sq >= 0 && !!ownsPiece((preTurn() ? ahead() : S.game.pos).board[sq]);
// Where a move is shown and dropped: castling on the king's landing square when that is unambiguous, else on its rook (Chess960).
function markSq(m, moves) {
  if (!(mFlags(m) & F_CASTLE)) return mTo(m);
  const { kt } = castleSquares(m);
  return kt !== mFrom(m) && !moves.some((o) => !(mFlags(o) & F_CASTLE) && mTo(o) === kt) ? kt : mTo(m);
}
const movesTo = (moves, sq) => moves.filter((m) => markSq(m, moves) === sq);
// whether the piece on `from` can be put on sq: a legal move, or while the opponent is to move, one made ahead
const goes = (from, sq) => sq >= 0 && sq !== from && (preTurn() ? premoveSquares(ahead(), from).includes(sq) : movesTo(S.game.movesFrom(from), sq).length > 0);
// what the player chose for this game to help with; games from before 1.6 take the last choice
const assist = () => S?.entry?.setup?.assist ?? settings.setup.assist;
// the last move's squares, unless the player wants only the movement to show it, as at a real board
const lastMarks = (m) => (m && assist().showLast ? [{ sq: m.from, kind: 'last' }, { sq: m.to, kind: 'last' }] : []);
// a review takes moves too: they start a variation
const canMove = () => humanTurn() || (S?.mode === 'replay' && !S.busy && !S.promo && !S.game.result && !autoplay);

function seatColor() {
  if (!S) return WHITE;
  if (S.mode === 'ai' || S.mode === 'drill' || S.mode === 'online') return S.human;
  if (S.mode === 'replay') return S.training?.color ?? S.entry.human ?? WHITE;
  return settings.camera === 'auto' ? S.game.turn : WHITE;
}

function lookFromSeat(animate = true) {
  if (away()) return;
  const c = seatColor();
  stage.setView(c, animate);
  sheet.face(c, animate);
  decor.cert.face(c === BLACK);
}

function applyCameraMode() {
  applyControls();
  if (S) lookFromSeat();
}

// What the score sheet shows for a game: names, date, mode, moves, result and its stamp.
const startNote = (e) => [{ 960: 'chess960', custom: 'customPos' }[e.setup?.start], { hill: 'hill', '3check': 'threeCheck' }[ruleOf(e.startFen)]].filter(Boolean).map((k) => t(k)).join(' · ');

function sheetData(entry, game, current = -1) {
  const tag = (k) => (entry.tags?.[k] && entry.tags[k] !== '?' ? entry.tags[k] : ''); // an imported game's PGN tags
  const imported = entry.mode === 'import';
  const name = (color) => (imported && tag(color === WHITE ? 'White' : 'Black')) ||
    (entry.mode === 'online' && (entry.human === color ? entry.me || t('you') : entry.opponent || t('opponent'))) ||
    (entry.mode === 'ai' || entry.mode === 'drill' ? (entry.human === color ? t('you') : t(entry.mode === 'ai' ? 'computer' : entry.drill.tactic ? 'opponent' : 'dr_book')) : t(color === WHITE ? 'white' : 'black'));
  const clock = entry.clock ? `${entry.clock.base / 60000}+${entry.clock.inc / 1000}` : '';
  const info = imported ? [tag('Event') || t('imported'), startNote(entry)].filter(Boolean).join(' · ')
    : [entry.mode === 'ai' ? t('level', { n: LEVEL_ELO[entry.level] }) : entry.mode === 'drill' ? t(entry.drill.tactic ? 'tactics' : 'dr_title') : entry.mode === 'online' ? t('online') : t('twoPlayers'),
      entry.mode === 'ai' && STYLES[entry.setup?.style] && t('char_' + entry.setup.style), clock, startNote(entry)].filter(Boolean).join(' · ');
  const r = game.result;
  // black to move first: the first line starts with an ellipsis in white's column, as on a paper score sheet
  const off = game.startFen.split(' ')[1] === 'b' ? 1 : 0;
  const op = openingOf(game.startFen, game.ucis());
  return {
    id: entry.id, sheets: entry.sheets ?? 1,
    white: name(WHITE), black: name(BLACK), date: imported ? pgnDate(tag('Date')) : new Date(entry.created).toLocaleDateString(getLang()), info,
    opening: op ? `${op.eco} ${op.name}` : '',
    sans: [...(off ? ['…'] : []), ...sans(game)], current: current >= 0 ? current + off : -1,
    result: r ? r.result : '', stamp: r?.reason ? t('s_' + r.reason) : '', // an imported record may not say how it ended
    struck: entry.struck && Object.fromEntries(Object.entries(entry.struck).map(([p, l]) => [+p + off, l])),
  };
}
// a PGN date ("1858.??.??") as far as it is known
const pgnDate = (s) => { const [y, m, d] = s.split('.').map(Number); return !y ? '' : m && d ? new Date(y, m - 1, d).toLocaleDateString(getLang()) : String(y); };

const gameOf = (e) => { const g = new Game(e.startFen, e.moves); if (e.result) g.finish(e.result, e.reason); return g; };

// The sheet as it reads right now (a replay highlights the move on the board).
function sheetNow() {
  if (!S) return { white: '', black: '', date: '', info: '', opening: '', sans: [], current: -1, result: '', stamp: '' };
  if (S.training) return puzzleSheet(S);
  if (S.mode === 'replay') return sheetData(S.entry, S.full, S.game.moves.length - 1);
  return sheetData(S.entry, S.game, S.past ? S.past.moves.length - 1 : -1); // looking back: the move on the board is marked
}
const drawSheet = (animate = true) => {
  sheet.draw(sheetNow(), animate);
  if (reading) showSheetBar(); // the game goes on while reading: a new page may have started
};
sheet.onTurn = () => sound.page();
sheet.onStamp = () => sound.stamp();
sheet.onCrumple = () => sound.crumple();

// Reading the score sheet: the camera flies to the clipboard and the pages turn over its clip.
// The game goes on meanwhile (the clock runs, the computer moves), as at a real board.
let reading = null; // { pos, target, restore } to go back to
function openReader() {
  if (!S || S.promo || reading || drag || (ui.panelOpen && !S.game.result)) return;
  if (autoplay) { stopAutoplay(); showReplayHud(); }
  reading = { pos: stage.camera.position.clone(), target: stage.controls.target.clone(), restore: ui.snapshot() };
  ui.closePanel();
  S.selected = -1; S.hover = -1;
  refresh();
  stage.controls.enabled = false;
  stage.orbiting = false;
  sheet.reading = true;
  showSheetBar();
  const { pos, target } = sheet.readPose(stage.camera.aspect);
  stage.flyTo(pos, target);
}

// Leave the sheet. With `back` the camera flies back and what was showing returns; otherwise the caller moves on.
function closeReader(back = true) {
  if (!reading) return;
  const r = reading;
  reading = null;
  sheet.reading = false;
  ui.sheetBar(null);
  canvas.dataset.cursor = '';
  drawSheet();
  if (!back) { applyControls(); return; }
  stage.flyTo(r.pos, r.target).then(applyControls);
  r.restore?.();
}

function turnSheet(d) {
  if (!reading) return;
  sheet.turn(d);
  showSheetBar();
}

const showSheetBar = () => ui.sheetBar({
  page: sheet.goal, pages: sheet.pages.length, onPrev: () => turnSheet(-1), onNext: () => turnSheet(1), onClose: () => closeReader(),
});

// ---------- marks & status ----------
function refresh() {
  stage.setStars(S?.game.stars);
  if (!S) { stage.setMarks([]); return; }
  if (photo) { stage.setMarks([]); clearNotes(); return; }
  if (S.hudAbort !== undefined && S.hudAbort !== abortable()) showGameHud();
  const g = S.past || S.game, marks = lastMarks(g.moves.at(-1));
  if (S.hint) marks.push({ sq: S.hint.from, kind: 'hint' }, { sq: S.hint.to, kind: 'hint' });
  for (const p of S.pre ?? []) marks.push({ sq: p.from, kind: 'pre' }, { sq: p.to, kind: 'pre' });
  if (S.selected >= 0) {
    marks.push({ sq: S.selected, kind: 'select' });
    if (assist().showMoves && preTurn()) for (const sq of premoveSquares(ahead(), S.selected)) marks.push({ sq, kind: 'premove' });
    else if (assist().showMoves) {
      const seen = new Set(), moves = g.movesFrom(S.selected);
      for (const m of moves) {
        const sq = markSq(m, moves);
        if (seen.has(sq)) continue;
        seen.add(sq);
        marks.push({ sq, kind: mFlags(m) & F_CAPTURE || g.pos.board[sq] ? 'capture' : 'move' });
      }
    }
  }
  if (S.hover >= 0 && S.hover !== S.selected) marks.push({ sq: S.hover, kind: 'hover' });
  if (g.inCheck() && !stage.blind) marks.push({ sq: g.kingSquare(g.turn), kind: 'check' });
  if (g.pos.variant === 'hill') for (const sq of HILL) marks.push({ sq, kind: 'hill' });
  const fen = g.pos.fen();
  for (const sq of hangingNow(g, fen)) marks.push({ sq, kind: 'hanging' });
  if (S.drawn?.length && S.drawnAt !== fen) S.drawn = []; // a new position: the drawing goes
  const drawn = [...(S.drawn ?? []), ...(pen && (pen.button || pen.from !== pen.to) ? [pen] : [])]; // the one being drawn shows as it goes
  stage.setMarks(marks);
  const view = anaShown() ? S.anaView : null, style = settings.arrows;
  stage.setArrows([...(view?.arrows ?? []).filter((a) => style[a.kind] !== 'off').map((a) => ({ ...a, color: a.kind === 'better' ? GREEN : BLUE, style: style[a.kind] })),
    ...drawn.map((d) => ({ from: d.from, to: d.to, color: INK[d.color], style: d.style })),
    ...(S.pre ?? []).map((p) => ({ from: p.from, to: p.to, color: PRE, style: 'dashed' }))]);
  showBadge(view?.badge);
  updateStatus();
}

// The assist's warning: the player's pieces the opponent wins material by taking (between two players the side to
// move's), worked out once for each position.
function hangingNow(g, fen) {
  if (!assist().showHanging || S.past || S.game.result || (S.mode !== 'ai' && S.mode !== 'pvp')) return [];
  const color = S.mode === 'pvp' ? g.turn : S.human, key = fen + color;
  if (S.hangKey !== key) { S.hangKey = key; S.hang = hangingSquares(new Position(fen), color); }
  return S.hang;
}

function liveTimes() {
  if (!S || !S.clock) return null;
  const tm = [...S.times];
  if (S.running && !S.paused && !S.game.result) tm[S.game.turn ? 1 : 0] -= performance.now() - S.lastTick;
  return tm.map((x) => Math.max(0, x));
}

function updateStatus() {
  if (!S) return;
  const g = S.game;
  let text, kind = '';
  let note = null;
  if (S.mode === 'replay') text = t('analysis');
  else if (S.past) { text = t('lookingBack'); note = t('backHint', { n: S.past.moves.length, total: g.moves.length }); }
  else if (g.result) { text = resultTitle(); kind = 'over'; }
  else if (S.thinking) { text = t('thinking'); kind = 'thinking'; }
  else if (S.promo) text = t('promoteTo');
  else if (S.drill?.done) { text = S.drill.done; note = S.drill.note; }
  else {
    text = S.drill?.task ? t('sg_' + g.goal) : S.drill?.tactic ? t(g.turn === S.human ? 'tac_find' : 'opponentToMove') : S.mode === 'drill' ? t(g.turn !== S.human ? 'dr_bookMove' : S.hint || S.drill?.learn ? 'dr_playMarked' : 'dr_recall') : S.mode === 'online' && g.turn !== S.human ? t('opponentToMove')
      : S.mode === 'ai' || S.mode === 'online' ? t('yourMove') : t(g.turn === WHITE ? 'whiteToMove' : 'blackToMove');
    if (S.drill) note = S.drill.note;
    if (g.inCheck()) { text = t('check') + ' ' + text; kind = 'check'; }
  }
  const at = (S.past || g).pos, last = S.blind && g.moves.at(-1);
  if (last) note ??= t('lastMoveWas', { m: moveLabel(g.moves.length - 1) + ' ' + localSan(last.san) });
  if (at.variant === '3check') note ??= t('checksGiven', { w: at.checksBy(WHITE), b: at.checksBy(BLACK) });
  if (S.net) note = netNote(S.net) ?? note;
  const link = S.net && !S.net.down ? S.net.link : null;
  ui.setStatus({ text, kind, note, turn: g.result || S.mode === 'replay' ? null : g.turn, times: S.mode === 'replay' ? null : liveTimes(), active: S.running ? g.turn : -1,
    material: S.mode === 'drill' || S.blind ? null : material((S.past || g).pos.board), ping: link?.rtt != null ? { ms: link.rtt, relay: link.via === 'relay' } : null });
}

// The material on the board in the usual points (pawn 1, knight and bishop 3, rook 5, queen 9): [white, black].
const VALUE = [0, 1, 3, 3, 5, 9, 0];
function material(board) {
  const m = [0, 0];
  for (const p of board) if (p) m[p & BLACK ? 1 : 0] += VALUE[p & 7];
  return m;
}

function resultTitle() {
  const r = S.game.result;
  if (r.result === '1/2-1/2') return t('drawResult');
  const winner = r.result === '1-0' ? WHITE : BLACK;
  if (S.mode === 'ai' || S.mode === 'online') return winner === S.human ? t('youWin') : t('youLose');
  return t(winner === WHITE ? 'whiteWins' : 'blackWins');
}

// ---------- clock ----------
// at: when the move came in (online, a move waits while the last one is still landing)
function chargeClock(at = performance.now()) {
  if (!S.clock || !S.running || S.paused) return; // paused: pause() has charged up to then, the rest is not play
  const now = Math.max(at, S.lastTick), c = S.game.turn ? 1 : 0;
  S.times[c] -= now - S.lastTick;
  S.lastTick = now;
}

let lastHudUpdate = 0;
stage.onFrame((now) => {
  if (!S || !S.clock || S.mode === 'replay') return;
  const tm = liveTimes();
  clock3d.update(tm, S.running && !S.game.result ? S.game.turn : -1);
  if (now - lastHudUpdate > 100) { lastHudUpdate = now; updateStatus(); }
  if (!S.running || S.paused || S.game.result) return;
  const c = S.game.turn ? 1 : 0;
  if (S.net) netTick(); else if (tm[c] <= 0) return flag(S.game.turn);
  if (S.game.result) return;
  // one warning when a player's own time drops under ten seconds
  if (tm[c] < 10000 && !S.warned[c] && (S.mode === 'pvp' || S.game.turn === S.human)) { S.warned[c] = true; sound.lowTime(); }
});

function flag(color) {
  chargeClock();
  S.times[color ? 1 : 0] = 0;
  const other = color ^ BLACK;
  if (!S.game.hasMatingMaterial(other)) S.game.finish('1/2-1/2', 'timeoutDraw');
  else S.game.finish(other === WHITE ? '1-0' : '0-1', 'timeout');
  finishGame();
}

function pause() {
  if (!S || S.paused || S.mode === 'replay' || S.mode === 'online') return; // online the clock goes on, as on a real board
  chargeClock();
  S.paused = true;
}
function resume() {
  if (!S || !S.paused) return;
  S.paused = false;
  S.lastTick = performance.now();
  if (S.resumeWaiters) { S.resumeWaiters.forEach((r) => r()); S.resumeWaiters = null; }
  refresh();
}
const whenResumed = (s) => (s.paused ? new Promise((r) => (s.resumeWaiters ||= []).push(r)) : null);

// ---------- sessions ----------
const startOf = (fen, is960) => (fen.startsWith(START_FEN) ? 'standard' : is960 ? '960' : 'custom'); // whatever extra rule follows
const newId = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
function newEntry(mode, setup) {
  const human = mode === 'ai' || mode === 'online' ? (setup.color === 'random' ? (Math.random() < 0.5 ? WHITE : BLACK) : setup.color === 'black' ? BLACK : WHITE) : null;
  const tc = parseTc(setup.time);
  const clock = tc ? { base: tc[0] * 60000, inc: tc[1] * 1000 } : null;
  const from = setup.start === '960' ? fen960(Math.min(959, Math.max(0, setup.n960 | 0))) : setup.start === 'custom' && !fenProblem(setup.fen) ? setup.fen : START_FEN;
  return {
    id: newId(), mode, level: setup.level, human,
    startFen: [...from.split(' ').slice(0, 6), ...(setup.rule ? [setup.rule] : [])].join(' '), // an extra rule is the FEN's seventh field
    moves: [], result: null, reason: null, clock,
    timeLog: clock ? [[clock.base, clock.base]] : null, created: Date.now(), updated: Date.now(), setup,
  };
}

let helped = false; // how to play is said once
// net: the online opponent this game is played against
function openSession(entry, net = null) {
  leaveOnline(net);
  stopLiving();
  if (net) { match = net; net.pending = null; netTimer ||= setInterval(netTick, 250); ui.cancelDialog?.(); } // the clock is watched in the background too
  closeReader(false);
  ai.cancel();
  stopAnalysis();
  const game = entry.drill?.task ?? new Game(entry.startFen, entry.moves);
  if (entry.result) game.finish(entry.result, entry.reason);
  S = {
    mode: entry.mode, entry, game, human: entry.human, level: entry.level, clock: entry.clock,
    timeLog: entry.timeLog ? entry.timeLog.map((x) => [...x]) : null,
    times: entry.timeLog ? [...entry.timeLog.at(-1)] : null,
    running: false, lastTick: performance.now(), selected: -1, hover: -1, hint: null, busy: false, paused: false, thinking: false,
    warned: [false, false], drill: entry.drill ?? null, net, blind: !!entry.setup?.blind && !entry.result,
  };
  stage.setBlind(S.blind);
  S.running = !!S.clock && game.moves.length > 0 && !game.result;
  ui.closePanel();
  stage.orbiting = false;
  stage.setPosition(game.pos.board, capturedOf(game));
  clock3d.visible = !!S.clock;
  sheet.visible = !S.drill?.task;
  showDecor();
  clock3d.state = '';
  if (S.clock) clock3d.update(S.times, -1);
  drawSheet(false);
  applyCameraMode();
  showGameHud();
  refresh();
  sound.start();
  if (S.blind) { voice.load(); ui.toast(t('blindHelp', { m: localSan('Nf3') }), 7000); }
  else if (!helped && !S.drill?.task && !loadArchive().some((e) => e.mode !== 'import' && (e.result || e.moves.length))) { helped = true; ui.toast(t('help'), 9000); }
  maybeComputerMove();
}

function showGameHud() {
  const analysis = S.anaOpen ? (S.anaView = analysisView()) : null;
  S.hudAbort = abortable(); // refresh() swaps the button once a first move is made or taken back
  const net = S.net, live = !S.game.result && !net?.down;
  ui.showHud({
    onMenu: openPause,
    onAnalysis: assist().liveAnalysis || S.game.result ? toggleLiveAnalysis : null,
    analysis,
    onSheet: S.drill?.task ? null : openReader,
    lesson: S.drill?.task && lessonHud(),
    onUndo: net ? () => offer('takeback') : undo,
    undoLabel: net && t('askTakeback'),
    onHint: hint,
    onView: () => lookFromSeat(),
    onPhoto: S.drill || (net && live) ? null : openPhoto, // online the game goes on
    onResign: resign,
    onAbort: S.hudAbort ? abortGame : null,
    onDraw: net ? () => offer('draw') : agreeDraw,
    drawLabel: net && t('offerDraw'),
    showUndo: net ? live : assist().allowUndo && !S.game.result && S.mode !== 'drill',
    showHint: (S.mode === 'drill' || (assist().allowHints && S.mode === 'ai')) && !S.game.result,
    showDraw: (S.mode === 'pvp' || net) && live,
    showResign: live && S.mode !== 'drill',
    chat: net && chatHud(net),
    pen: penHud(),
    ...(S.blind && {
      typing: { example: localSan('Nf3'), onMove: typeMove },
      peek: { on: !stage.blind, onToggle: () => { stage.setBlind(!stage.blind); showGameHud(); refresh(); } },
    }),
  });
  stage.setInset(analysis ? panelInset() : 0);
}

function save() {
  if (!S || S.mode === 'replay' || S.mode === 'drill' || S.entry.gone) return; // gone: deleted from the archive while it was running
  const e = S.entry;
  Object.assign(e, {
    moves: S.game.ucis(), result: S.game.result?.result ?? null, reason: S.game.result?.reason ?? null,
    timeLog: S.timeLog, finalFen: S.game.pos.fen(), updated: Date.now(),
  });
  if (e.moves.length || e.result) saveEntry(e);
}

// ---------- moves ----------
// their: an online opponent's move, with the time they say they have left and when it came in
async function commitMove(uci, their = null) {
  const s = S;
  backToGame();
  s.busy = true;
  const held = s.selected; // picked up while the opponent was to move: still in hand once their move is made
  s.selected = -1; s.hint = null; s.hover = -1;
  clearNotes();
  chargeClock(their?.at);
  const mover = s.game.turn, c = mover ? 1 : 0;
  const rec = s.game.play(uci);
  if (s.clock) {
    if (s.running) s.times[c] += s.clock.inc;
    // their clock as their computer has it, but never more than the time measured here allows (plus the way there and back)
    if (their) s.times[c] = Math.min(their.left, s.times[c] + (s.running ? LAG : 0));
    s.timeLog.push([...s.times]);
    s.running = !s.game.result;
    s.lastTick = their?.at ?? performance.now();
  }
  if (s.net && !their) {
    s.net.link.send({ t: 'move', ply: s.game.moves.length - 1, uci: rec.uci, left: s.clock ? Math.max(0, Math.round(s.times[c])) : null });
    if (s.asked) ui.cancelDialog?.(); // an offer to this side lapses with its move
  }
  stage.setMarks(lastMarks(rec));
  updateStatus();
  await stage.animateMove(rec);
  if (S !== s) return;
  if (rec.rook) sound.castle(); else if (rec.captured) sound.capture(); else sound.move((s.mode === 'ai' || s.mode === 'drill' || s.mode === 'online') && mover !== s.human);
  if (rec.promo) sound.promote();
  if (s.game.inCheck() && !s.game.result) sound.check();
  if (s.clock) sound.clockPress();
  if (s.blind) voice.say(...moveWords(rec.san, rec.uci), ...(s.game.result ? [s.game.result.result] : []));
  drawSheet();
  save();
  s.busy = false;
  if (s.anaOpen) { startAnalysis(); showGameHud(); }
  if (s.game.result && !s.drill) return finishGame();
  if (s.mode === 'pvp' && settings.camera === 'auto') lookFromSeat();
  if (held >= 0 && mover !== s.human && ownsPiece(s.game.pos.board[held])) s.selected = held;
  else if (canvas.dataset.cursor === 'hold' && !drag) canvas.dataset.cursor = '';
  refresh();
  if (s.pre && humanTurn()) playPre(s); else maybeComputerMove();
}

// The first move made ahead, now that it is the player's turn: played if it is legal (a pawn reaching the end becomes a
// queen; the king onto its own rook castles), the others waiting for the turns after it; else all are dropped.
function playPre(s) {
  const [{ from, to }, ...rest] = s.pre, moves = s.game.movesFrom(from);
  const options = [...movesTo(moves, to), ...moves.filter((m) => mFlags(m) & F_CASTLE && mTo(m) === to)];
  const m = options.find((x) => mPromo(x) === QUEEN) ?? options[0];
  s.pre = m && rest.length ? rest : null;
  if (m) commitMove(toUci(m)); else refresh();
}

async function maybeComputerMove() {
  const s = S;
  if (s?.drill) return s.drill.task ? lessonStep() : s.game.result ? finishDrill() : drillStep(); // a puzzle may end in mate
  if (!s || s.mode !== 'ai' || s.game.result || s.game.turn === s.human || s.thinking) return;
  s.thinking = true;
  refresh();
  const t0 = performance.now();
  const uci = (await ai.think({
    startFen: s.game.startFen, ucis: s.game.ucis(), level: s.level, style: s.entry.setup?.style,
    clockMs: s.clock ? s.times[s.game.turn ? 1 : 0] : null, incMs: s.clock?.inc,
  }))?.uci;
  if (S !== s || !uci || !s.thinking) return;
  const wait = 500 - (performance.now() - t0);
  if (wait > 0) await sleep(wait);
  await whenResumed(s);
  if (S !== s || !s.thinking || s.game.result) return;
  s.thinking = false;
  await commitMove(uci);
}

async function tryMove(from, to) {
  const s = S;
  if (s.mode !== 'replay' && !humanTurn()) { await stage.dropBack(stage.pieces.get(from)); refresh(); return true; } // it ended meanwhile (a flag, a resignation)
  const options = movesTo(s.game.movesFrom(from), to);
  if (!options.length) return false;
  let m = options[0];
  if (options.length > 1) {
    s.busy = true;
    const promo = await choosePromotion(from, to);
    s.busy = false;
    if (S !== s) return true;
    if (!promo) { refresh(); return true; }
    m = options.find((x) => mPromo(x) === promo);
  }
  if (s.drill && !drillOk(toUci(m))) { // not the repertoire's move: the piece goes back
    s.selected = -1;
    await stage.dropBack(stage.pieces.get(from));
    refresh();
    return true;
  }
  await (s.mode === 'replay' ? explore : commitMove)(toUci(m));
  return true;
}

// Blindfold chess: a move typed in (ui.js: typeBox). false: there is no such move now.
function typeMove(text) {
  if (!humanTurn()) return false;
  const m = typedMove(S.game.pos, text, t('pieceLetters').split(' '));
  if (m) commitMove(toUci(m));
  else { ui.toast(t('typeBad', { m: text })); voice.say('no'); }
  return !!m;
}

// The pawn steps onto its promotion square and the four choices float above it.
// Resolves with the chosen piece type, or null when the player clicks elsewhere / presses Esc.
function choosePromotion(from, to) {
  const g = stage.pieces.get(from), victim = stage.pieces.get(to);
  if (victim) victim.visible = false;
  stage.hop(g, sqToWorld(to), 180, 0.25);
  stage.showPromotion(to, S.game.turn);
  return new Promise((resolve) => {
    S.promo = (type) => {
      S.promo = null;
      stage.hidePromotion();
      if (victim) victim.visible = !stage.blind;
      if (!type) stage.hop(g, sqToWorld(from), 180, 0.25);
      resolve(type);
    };
    updateStatus();
  });
}

function finishGame() {
  const s = S;
  if (s.ended) return; // a flag that fell while a move was landing: the game ends once
  s.ended = true;
  closeReader();
  backToGame();
  s.running = false;
  if (s.net) { s.net.pending = null; stopAgain(s.net); if (s.asked && s.asked.what !== 'rematch') ui.cancelDialog?.(); }
  s.thinking = false;
  s.selected = -1; s.pre = null;
  s.blind = false; stage.setBlind(false); // the board is shown again
  ai.cancel();
  save();
  showGameHud();
  refresh();
  const r = s.game.result;
  const winner = r.result === '1-0' ? WHITE : r.result === '0-1' ? BLACK : null;
  if (winner !== null && (r.reason === 'checkmate' || r.reason === 'resign')) stage.topple(s.game.kingSquare(winner ^ BLACK)).then(() => sound.topple());
  sound.end();
  setTimeout(() => { if (S === s) showGameOver(s); }, r.reason === 'checkmate' ? 1400 : 700);
}

function showGameOver(s) {
  const r = s.game.result, winner = r.result === '1-0' ? WHITE : r.result === '0-1' ? BLACK : null, net = s.net;
  ui.showGameOver({
    title: resultTitle(), subtitle: t('r_' + r.reason), stamp: t('s_' + r.reason),
    outcome: winner === null ? 'draw' : s.mode === 'ai' || net ? (winner === s.human ? 'win' : 'lose') : 'win',
    // online the opponent is asked first; once they have left, there is no one to ask
    onRematch: net ? !net.down && (() => offer('rematch')) : () => openSession(newEntry(s.mode, { ...s.entry.setup, rule: ruleOf(s.entry.startFen) })), // (1.25 kept the rule as the start)
    note: net?.down && t(net.down === 'left' ? 'opponentLeft' : 'netLost'),
    onToBook: bookOf(s) && (() => backToBook(bookOf(s))),
    onReview: () => openReplay(bookOf(s) ? { ...s.entry, book: bookOf(s) } : s.entry), // its analysis closes back to the book
    onMainMenu: goMainMenu,
    onClose: () => ui.closePanel(),
  });
  s.band = ui.render; // to draw it again when the opponent leaves
}

// ---------- actions ----------
function undo() {
  if (!S || !assist().allowUndo || S.mode === 'replay' || S.busy || S.game.result || !S.game.moves.length) return;
  return takeBack();
}

// The last move back (against the computer: back to the player's move); online, once both have agreed to it.
async function takeBack() {
  backToGame();
  ai.cancel();
  const s = S, recs = [];
  chargeClock(); // the time spent so far stays spent: a take-back gives no time back
  s.thinking = false; s.hint = null; s.selected = -1; s.pre = null;
  if (s.mode === 'ai') {
    do { const r = s.game.undo(); if (!r) break; recs.push(r); } while (s.game.turn !== s.human && s.game.moves.length);
  } else recs.push(s.game.undo());
  const n = recs.length;
  // the sheet keeps what was taken back, crossed out (or rubbed out, in pencil)
  s.entry.struck ??= {};
  const plies = recs.map((r, i) => { const ply = s.game.moves.length + n - 1 - i; (s.entry.struck[ply] ??= []).push(r.san); return ply; });
  // a cell too full of crossings-out to take another move: the page is crumpled up and copied out fresh
  if (plies.some((p) => crowded(s.entry.struck[p]))) {
    const off = s.game.startFen.split(' ')[1] === 'b' ? 1 : 0, page = pageOfPly(Math.min(...plies) + off);
    for (const p of Object.keys(s.entry.struck)) if (pageOfPly(+p + off) >= page) delete s.entry.struck[p];
    s.entry.sheets = (s.entry.sheets ?? 1) + 1;
  }
  if (S.clock) {
    S.timeLog.length = Math.max(1, S.timeLog.length - n);
    S.timeLog[S.timeLog.length - 1] = [...S.times];
    S.lastTick = performance.now();
    S.running = S.game.moves.length > 0;
  }
  forgetAnalysisAfter(S.game.moves.length);
  if (S.anaOpen) { startAnalysis(); showGameHud(); }
  drawSheet();
  save();
  s.busy = true;
  clearNotes();
  stage.setMarks([]);
  for (const r of recs) { await stage.unmove(r, { speed: 0.8 }); if (S !== s) return; }
  s.busy = false;
  stage.syncTo(s.game.pos.board, capturedOf(s.game));
  sound.move();
  if (S.mode === 'pvp' && settings.camera === 'auto') lookFromSeat();
  refresh();
  maybeComputerMove();
}

async function hint() {
  if (S?.drill) { if (humanTurn()) { S.drill.mistakes++; markNext(S); } return; } // the line's move, as after a mistake
  if (!humanTurn() || !assist().allowHints) return;
  const s = S, n = s.game.moves.length;
  s.thinking = true; updateStatus();
  const uci = (await ai.think({ startFen: s.game.startFen, ucis: s.game.ucis(), opts: { depth: 64, timeMs: 900 } }))?.uci;
  if (S !== s) return;
  s.thinking = false;
  const m = uci && s.game.moves.length === n && s.game.pos.moveFromUci(uci);
  if (m) s.hint = { from: mFrom(m), to: markSq(m, s.game.movesFrom(mFrom(m))) };
  refresh();
}

// A game the player (with two players: either of them) has not moved in yet is called off and deleted, not lost.
function abortable() {
  if (!S || S.game.result || !['ai', 'pvp', 'online'].includes(S.mode) || S.net?.down) return false;
  const first = S.game.startFen.split(' ')[1] === 'b' ? BLACK : WHITE;
  return S.game.moves.length < (S.mode === 'ai' && S.human === first ? 1 : 2);
}
async function abortGame() {
  if (!abortable() || S.busy) return;
  pause();
  const ok = await ui.confirm(t('confirmAbort'));
  resume();
  if (!ok || !abortable()) return;
  S.entry.gone = true; // the computer's first move saved it: nothing more is
  deleteEntries([S.entry.id]);
  S.net?.link.send({ t: 'abort' });
  goMainMenu();
}

async function resign() {
  if (!S || S.mode === 'replay' || S.game.result || S.busy) return;
  pause();
  const s = S, ok = await ui.confirm(t('confirmResign'));
  resume();
  if (!ok || S !== s || s.game.result || s.net?.down) return;
  const loser = s.mode === 'ai' || s.net ? s.human : s.game.turn;
  s.game.finish(loser === WHITE ? '0-1' : '1-0', 'resign');
  s.net?.link.send({ t: 'resign' });
  finishGame();
}

async function agreeDraw() {
  if (!S || S.mode !== 'pvp' || S.game.result || S.busy) return;
  pause();
  const ok = await ui.confirm(t('confirmDraw'));
  resume();
  if (!ok || !S || S.game.result) return;
  S.game.finish('1/2-1/2', 'agreement');
  finishGame();
}

// ---------- menus ----------
function latestOngoing() { return loadArchive().find((e) => !e.result && !e.trashed && e.mode !== 'import' && e.mode !== 'online'); }

function goMainMenu(view = true) {
  leaveOnline();
  endCoords();
  if (S && S.mode !== 'replay' && S.mode !== 'drill' && !S.game.result && S.game.moves.length && !S.entry?.gone) { save(); ui.toast(t('saved')); } // a drill is never saved
  closeReader(false);
  ai.cancel();
  stopAutoplay();
  stopAnalysis();
  S = null;
  voice.hush();
  stage.setBlind(false);
  ui.hideHud();
  stage.setPosition(new Position().board);
  refresh();
  clock3d.visible = false;
  sheet.visible = false; // the menu shows only the board
  showDecor();
  drawSheet(false);
  if (view) stage.setView(WHITE, true, 1200).then(() => orbit(true));
  showMainMenu();
}

function showMainMenu() {
  const ongoing = latestOngoing();
  liveBoard();
  ui.showMain({
    canContinue: !!ongoing,
    continueInfo: ongoing && `${ongoing.mode === 'ai' ? t('level', { n: LEVEL_ELO[ongoing.level] }) : t('twoPlayers')} · ${t('movesN', { n: Math.ceil(ongoing.moves.length / 2) })}`,
    onContinue: () => openSession(latestOngoing()),
    update: () => update,
    onPlay: showPlay,
    onDaily: openDaily, dailyInfo: dailyInfo(),
    onArchive: () => showArchive(showMainMenu),
    onStats: () => { ui.statsView = null; showStats(showMainMenu); },
    onTraining: showTrainingMenu,
    onBook: () => openLibrary(),
    onSettings: () => showSettings(showMainMenu),
    onQuit: desktop ? () => desktop.quit() : null,
  });
}

function showPlay() {
  liveBoard();
  ui.showMenu(t('newGame'), [
    [t('playComputer'), () => showSetup('ai', showPlay)],
    [t('twoPlayers'), () => showSetup('pvp', showPlay)],
    [t('playOnline'), () => showOnline()],
    [t('blind'), () => showSetup('ai', showPlay, 'blind'), t('blindSub')],
  ], showMainMenu);
}

function showTrainingMenu() {
  liveBoard();
  ui.showMenu(t('training'), [
    [t('tactics'), () => openTactic(), t('ratingN', { r: loadTactic().rating })],
    [t('coords'), showCoords, t('coordsSub')],
    [t('school'), showSchool, t('schoolSub')],
    [t('worksheets'), () => { cabinet = fromArchive = false; showTraining(showTrainingMenu); }, t('worksheetsSub')],
  ], showMainMenu);
}

// Behind the main menu and the lists it opens the board quietly replays the famous games out of the books, one after the
// other, until something else needs the board (stopLiving).
let living = null; // the replay that is running
const menuInset = () => -Math.round(Math.min(360, window.innerWidth * 0.22)); // most of the menu's column: the board may reach a little under it
async function liveBoard() {
  if (S || coords) return;
  stage.setInset(menuInset());
  if (living) return;
  const run = living = {}, on = () => living === run, ids = Object.keys(GAMES).sort(() => Math.random() - 0.5);
  // it waits while a page covers the board or the window is hidden
  const beat = async (ms) => { do await sleep(ms); while (on() && (document.hidden || stage.covered())); return on(); };
  for (let k = 0; on(); k++) {
    const g = playedGame(ids[k % ids.length]), game = new Game(START_FEN);
    stage.setPosition(game.pos.board);
    ui.caption([g.white, g.black, `${g.site} ${g.date.slice(0, 4)}`].join(' · '));
    if (!await beat(2600)) return;
    for (const uci of g.ucis) {
      await stage.animateMove(game.play(uci), { speed: 1.7 });
      if (!await beat(1300)) return;
    }
    if (game.result) stage.topple(game.kingSquare(game.turn));
    if (!await beat(6000)) return;
  }
}
function stopLiving() { living = null; ui.caption(null); }

function showSetup(mode, back = showMainMenu, kind = '') {
  stopLiving();
  // the 3D board shows the chosen start position; a running game (paused under the menu) gets its own back
  const preview = (fen) => { stage.setBlind(false); stage.setPosition(new Position(fen).board); stage.setMarks([]); };
  const last = settings.setup;
  ui.showSetup(mode, last, {
    onPreview: preview,
    onBack: () => {
      if (S) { const g = S.past || S.game; stage.setBlind(!!S.blind); stage.setPosition(g.pos.board, capturedOf(g)); refresh(); } else preview(START_FEN);
      back();
    },
    onStart: (setup, mode) => {
      settings.setup = { ...last, ...setup };
      saveSettings(settings);
      if (kind === 'blind') Object.assign(setup, { blind: true, assist: { ...setup.assist, showMoves: false, showHanging: false } });
      if (kind === 'openOffer') offerOpen(setup); else if (mode === 'online') hostOnline(setup); else openSession(newEntry(mode, setup));
    },
  }, kind);
}

// ---------- online ----------
// Two computers, one game. online.js finds the other one and checks what comes from it; here every move of theirs is
// checked again with the rules, and each side keeps the game in its own archive. Draws and take-backs are offered while
// the opponent is to move and answered by them: neither side can move on meanwhile, so the two games never part.
// the opponent: { link, host, call (the terms of an open game, or null), talk: in one, who wants to write freely, name, setup (the host's), pending: this side's offer, down: why the link ended, queue, chat: [{ who, text, mine }], chatOpen, unread }
let match = null;
let netTimer = 0;
const LAG = 1000; // what the opponent's clock may say beyond the time measured here: the way there and back
const GRACE = 2000; // how far past their time this side waits for the opponent's own word that it ran out
const ONLINE_ASSIST = { allowUndo: false, allowHints: false, liveAnalysis: false, showHanging: false }; // no engine at the board while it is played
const myName = () => cleanName(settings.onlineName);
const timeLeft = (s) => s.times[s.game.turn ? 1 : 0] - (s.running ? performance.now() - s.lastTick : 0); // under 0 once it ran out
const netNote = (net) => (net.again && !net.again.asked ? t('netAgain', { s: Math.max(0, Math.ceil((net.again.until - Date.now()) / 1000)) })
  : net.down ? null : net.link.state === 'unstable' ? t('netUnstable') : net.pending && t('offered_' + net.pending.what));

function showOnline(error = null, code = '') {
  const view = ui.showOnline({
    name: settings.onlineName ?? '', code, error: error && t('err_' + error),
    onName: (v) => { settings.onlineName = cleanName(v); saveSettings(settings); },
    onHost: () => showSetup('online', () => showOnline()),
    onOpen: () => showOpen(),
    onJoin: (text) => { const c = readCode(text); if (c) joinOnline(c); return !!c; },
    onCheck: () => checkRelays(view),
    onBack: showPlay,
  });
  checkRelays(view);
}

// The meeting points as seen from here, in the online menu: how many answer, how fast, and when none does, why (the
// desktop app asks its main process about names, HTTPS and certificates). The report goes along when copied.
let relayRun = 0;
async function checkRelays(view) {
  const run = ++relayRun, show = (o) => { if (run === relayRun) view(o); };
  const done = (probe, check) => {
    const diag = diagnose(probe, check);
    show({ probe, diag, report: [`Marble Chess ${version} · ${navigator.platform}`, netReport(probe, check), `diagnosis: ${diag.key}`].join('\n') });
  };
  show({ probe: null });
  const probe = await probeRelays((list) => show({ probe: list }));
  if (probe.some((r) => r.open != null) || !window.desktop?.netCheck) return done(probe, null);
  show({ probe, checking: true });
  done(probe, await window.desktop.netCheck().catch(() => null));
}

// The host waits under a new code; the guest looks for the game under the code it was given.
function hostOnline(setup) {
  const code = newCode();
  let job = null;
  const step = ui.showWaiting({ code: showCode(code), host: true, onCancel: () => { job.cancel(); showOnline(); } });
  job = hostGame(code, step, step.live);
  job.ready.then((link) => meet(link, showCode(code), setup), netFailed());
}
function joinOnline(code) {
  let job = null;
  const step = ui.showWaiting({ code: showCode(code), host: false, onCancel: () => { job.cancel(); showOnline(null, code); } });
  job = joinGame(code, step, step.live);
  job.ready.then((link) => meet(link, showCode(code)), netFailed(code));
}
const netFailed = (code) => (e) => { if (e.message !== 'cancelled') showOnline(['offline', 'nobody', 'clock', 'direct'].includes(e.message) ? e.message : 'lost', code); };

// Open games: found in a list, without a code, so played with a stranger. That means no names, the way round through the
// meeting points only (neither side learns the other's address), and quick words in the chat until both want to write
// freely. What to look out for is said before the first one, and has to be accepted.
const safety = (onOk) => ui.info(t('openWarnTitle'), t('openWarn'), onOk);
function showOpen(error = null) {
  if (!settings.openOk) return safety(() => { settings.openOk = true; saveSettings(settings); showOpen(); });
  let list = null;
  const leave = (next) => (x) => { list.close(); next(x); };
  const view = ui.showOpen({
    error: error && t('err_' + error), onSafety: () => safety(),
    onTake: leave(takeOpen), onOffer: leave(() => showSetup('online', () => showOpen(), 'openOffer')), onBack: leave(() => showOnline()),
  });
  list = openGames(view.games, view.live);
}
function offerOpen(setup) {
  const [min, inc] = parseTc(setup.time) ?? [0, 0];
  const call = { base: min * 60000, inc: inc * 1000, start: setup.start, rule: setup.rule, you: { white: 'b', black: 'w', random: 'r' }[setup.color] };
  let job = null;
  const step = ui.showWaiting({ open: true, host: true, onCancel: () => { job.cancel(); showOpen(); } });
  job = offerGame(call, step, step.live);
  job.ready.then(({ link, code }) => meet(link, code, setup, call), openFailed);
}
function takeOpen(call) {
  let job = null;
  const step = ui.showWaiting({ open: true, onCancel: () => { job.cancel(); showOpen(); } });
  job = takeGame(call, step, step.live);
  job.ready.then(({ link, code }) => meet(link, code, null, call), openFailed);
}
const openFailed = (e) => { if (e.message !== 'cancelled') showOpen(['offline', 'clock'].includes(e.message) ? e.message : 'taken'); };

// Both say hello (protocol and name); then the host sends the game it set up, and both sit down to it. call: the terms of
// an open game, which the host has to keep.
function meet(link, code, setup = null, call = null) {
  const net = { link, code: readCode(code), host: !!setup, call, talk: { mine: false, theirs: false }, name: '', setup, pending: null, down: null, again: null, queue: Promise.resolve(), chat: [], chatOpen: false, unread: 0 };
  let hello = false, over = false;
  const fail = (why) => {
    if (over) return;
    over = true;
    clearTimeout(timer);
    link.close();
    if (call) showOpen(why === 'cancelled' ? null : why === 'lost' ? 'taken' : why); // the host takes the first who comes
    else showOnline(why === 'cancelled' ? null : why);
  };
  const timer = setTimeout(() => fail('lost'), call ? 10000 : 20000);
  const start = (e) => {
    over = true;
    clearTimeout(timer);
    link.listen((m) => netMessage(net, m), (state) => netMessage(net, null, state));
    openSession(e, net);
    if (link.via === 'relay') ui.toast(t(call ? 'openHello' : 'net_viaRelay'), call ? 9000 : 6000);
    pingLink(net);
  };
  ui.showWaiting({ code, open: !!call, host: net.host, step: 'hello', onCancel: () => fail('cancelled') });
  link.send({ t: 'hello', v: PROTOCOL, name: call ? '' : myName(), goals: true }); // first: the host may hold the guest's hello already and answer it with the game
  link.listen((m) => {
    if (over) return;
    if (m.t === 'hello' && !hello) {
      if (m.v !== PROTOCOL) return fail('version');
      hello = true;
      net.name = call ? '' : cleanName(m.name);
      if (!net.host) return;
      if (setup.rule && !m.goals) return fail('version'); // before 1.25 the extra rules were not known
      const e = onlineEntry(net, setup);
      link.send(gameMessage(e));
      return start(e);
    }
    if (m.t === 'game' && hello && !net.host && (!call || keepsWord(call, m))) return start(onlineEntry(net, null, m));
    fail('bad');
  }, (state) => { if (state !== 'ok' && state !== 'unstable') fail(state === 'bad' ? 'bad' : 'lost'); });
}

// The ping in the status: there and back now and then (round through the relays less often), for as long as the link lasts.
function pingLink(net) {
  const link = net.link;
  link.onrtt = () => { if (S?.net === net) updateStatus(); };
  link.ping();
  const pinger = setInterval(() => (match === net && net.link === link && !link.over ? link.ping() : clearInterval(pinger)), link.via === 'direct' ? 3000 : 10000);
}

// The game as this side keeps it: the host's from its setup, the guest's from the host's message (under its own id).
function onlineEntry(net, setup, g = null) {
  const assist = { ...(setup ?? settings.setup).assist, ...ONLINE_ASSIST };
  const e = newEntry('online', setup ? { ...setup, assist }
    : { time: g.base ? `${g.base / 60000}+${g.inc / 1000}` : 'none', start: 'custom', fen: g.fen, rule: ruleOf(g.fen), color: g.you === 'w' ? 'white' : 'black', assist });
  if (g) e.setup.start = startOf(g.fen, g.start === '960');
  return Object.assign(e, { me: myName(), opponent: net.name, host: net.host });
}
// start: 1.25 looks there for the extra rule's name
const gameMessage = (e) => ({ t: 'game', fen: e.startFen, start: (e.setup.start === 'standard' && ruleOf(e.startFen)) || e.setup.start, base: e.clock?.base ?? 0, inc: e.clock?.inc ?? 0, you: e.human === WHITE ? 'b' : 'w' });

// What the opponent's computer says, and what becomes of the link, in the order it happens: one at a time, each once
// the board is still (a move may still be landing).
function netMessage(net, m, state = null) {
  const at = performance.now();
  net.queue = net.queue.then(async () => {
    while (match === net && S?.net === net && S.busy && !walking) await sleep(40);
    if (match !== net) return;
    if (state) netState(net, state); else if (S?.net === net) netHandle(S, net, m, at);
  }).catch((e) => console.error(e));
}

function netHandle(s, net, m, at) {
  const g = s.game, live = !g.result && !s.entry.gone && !net.down, mine = g.turn === s.human;
  const bad = () => net.link.end('bad'); // something their game never sends: the link is cut
  const won = (reason) => { g.finish(s.human === WHITE ? '1-0' : '0-1', reason); finishGame(); };
  switch (m.t) {
    case 'move':
      if (!live) return; // the game ended here first (their flag fell meanwhile)
      if (mine || m.ply !== g.moves.length || !g.pos.moveFromUci(m.uci) || (s.clock && m.left === null)) return bad();
      net.pending = null; // a move says no to an offer
      return commitMove(m.uci, { left: m.left, at });
    case 'resign': return live && won('resign');
    case 'timeout': if (live) { if (s.clock) flag(s.human ^ BLACK); else bad(); } return;
    case 'flag': // they say this side's time ran out: it did, if its own clock agrees (give or take the way over)
      if (live) { if (mine && s.running && timeLeft(s) <= GRACE) flag(s.human); else bad(); }
      return;
    case 'abort':
      if (!live) return;
      if (g.moves.length > 2) return won('resign'); // too late to call it off: that is giving up
      s.entry.gone = true;
      deleteEntries([s.entry.id]);
      ui.toast(t('opponentAborted'), 5000);
      return goMainMenu();
    case 'offer': return offered(s, net, m);
    case 'answer': return answered(s, net, m);
    case 'game': return !net.host && s.rematch && g.result && (!net.call || keepsWord({ ...net.call, you: 'r' }, m)) ? openSession(onlineEntry(net, null, m), net) : bad();
    case 'chat': return heard(net, m);
    case 'talk':
      if (!net.call) return bad();
      net.talk.theirs = m.on;
      if (m.on && !net.talk.mine && !net.talk.told && !settings.chatMuted) { net.talk.told = true; if (!net.chatOpen) { net.unread++; ui.toast(t('talkAsked'), 6000); } } // told once
      return showChat(net);
    default: return bad(); // a second hello
  }
}

// The chat: text only, a line of at most 200 signs or one of the quick words, which each side shows in its own language.
// In an open game quick words only, unless both want to write freely (each side sees to it for what it sends and shows).
const quickOnly = (net) => !!net.call && !(net.talk.mine && net.talk.theirs);
const chatHud = (net) => ({
  open: net.chatOpen, unread: net.unread, log: net.chat, quick: QUICK, muted: !!settings.chatMuted,
  onToggle: () => { net.chatOpen = !net.chatOpen; net.unread = 0; showChat(net); },
  onSend: (text) => chat(net, { text: cleanChat(text) }),
  onQuick: (say) => chat(net, { say }),
  onMute: () => { settings.chatMuted = !settings.chatMuted; saveSettings(settings); showChat(net); },
  talk: net.call && net.talk,
  onTalk: () => { if (match === net && !net.down) { net.talk.mine = !net.talk.mine; net.link.send({ t: 'talk', on: net.talk.mine }); showChat(net); } },
});
function showChat(net) { if (S?.net === net && ui.hudRender) ui.updateHud({ chat: chatHud(net) }); }
function chatLine(net, x) {
  net.chat.push(x);
  if (net.chat.length > 100) net.chat.shift();
  showChat(net);
}
// What this side says: false while the link is down, for an empty line, and beyond 6 lines in 10 s (the other side
// shows 8 at most).
function chat(net, m) {
  const now = performance.now();
  net.saidAt = (net.saidAt ?? []).filter((x) => now - x < 10000);
  if (match !== net || net.down || (!m.text && !m.say) || (m.text && quickOnly(net)) || net.saidAt.length >= 6) return false;
  net.saidAt.push(now);
  net.link.send({ t: 'chat', ...m });
  chatLine(net, { who: (!net.call && myName()) || t('you'), text: m.text || t('chat_' + m.say), mine: true });
  return true;
}
// What the other side says: not shown while hidden, nor beyond 8 lines in 10 s.
function heard(net, m) {
  const now = performance.now(), text = m.say ? t('chat_' + m.say) : cleanChat(m.text);
  net.heardAt = (net.heardAt ?? []).filter((x) => now - x < 10000);
  if (settings.chatMuted || !text || (!m.say && quickOnly(net)) || net.heardAt.push(now) > 8) return;
  const who = net.name || t('opponent');
  if (!net.chatOpen) { net.unread++; ui.toast(`${who}: ${text}`, 6000); }
  chatLine(net, { who, text, mine: false });
}

// The link was interrupted (the status says so), came back, or ended.
function netState(net, state) {
  if (match !== net) return;
  const s = S?.net === net ? S : null;
  clearTimeout(net.shaky);
  if (state === 'ok' || state === 'unstable') {
    net.brokeAt = state === 'ok' ? null : Date.now();
    // the link may come back by itself for a third of the wait, then the two look for each other anew
    if (s && net.brokeAt) net.shaky = setTimeout(() => { if (match === net && !s.game.result) net.link.end('lost'); }, patienceOf(s.clock) / 3);
    if (s) updateStatus();
    return;
  }
  net.down = state;
  if (!s) return;
  net.pending = null;
  if (s.asked) ui.cancelDialog?.();
  if (s.game.result || s.entry.gone) {
    ui.toast(t(state === 'left' ? 'opponentLeft' : 'netLost'), 5000);
    if (ui.render === s.band) showGameOver(s); // without the rematch
    refresh();
    return;
  }
  chargeClock();
  s.running = false;
  s.selected = -1;
  if (state === 'lost') return meetAgain(s, net);
  netGone(s, net);
}

// The link is gone for good: before both have moved the game is called off; later the clocks stay stopped and the player
// may claim the win or leave the game open.
function netGone(s, net) {
  const state = net.down;
  if (s.game.moves.length < 2) {
    s.entry.gone = true;
    deleteEntries([s.entry.id]);
    ui.toast(t(state === 'left' ? 'opponentAborted' : 'netLost'), 5000);
    goMainMenu();
    return;
  }
  closeReader();
  backToGame();
  showGameHud();
  refresh();
  showNetLost(s);
}

// The link broke off in the middle of a game: the two sides look for each other again under the game's code, the host
// waiting and the guest asking. The first message on the new link tells how far each game has come (resume); where one
// side lacks the other's last move, it takes it, and each clock goes on with the time its player's own computer counted,
// as with every move. After a while (patienceOf) the question comes what now (netGone); the search goes on under it, as
// one side may notice the break well after the other, and a game found again takes the question away.
const SEARCH_MS = 300000;
function meetAgain(s, net) {
  const now = Date.now(), again = net.again = { until: Math.max(now + 3000, (net.brokeAt ?? now) + patienceOf(s.clock)), asked: false, job: null, link: null };
  net.brokeAt = null;
  const live = () => net.again === again && match === net && S === s && !s.game.result;
  const fail = () => { if (net.again !== again) return; stopAgain(net); if (match === net && S === s && !s.game.result) netGone(s, net); };
  const quiet = () => {};
  const look = () => {
    if (!live()) return;
    again.job = net.host ? hostGame(net.code, quiet, quiet, !net.call) : joinGame(net.code, quiet, quiet, 60, !net.call);
    again.job.ready.then((link) => resumeOn(s, net, again, link, look), () => { if (live()) again.timer2 = setTimeout(look, 1000); });
  };
  again.timer = setInterval(() => {
    const late = Date.now() - again.until;
    if (late > SEARCH_MS) fail(); // nobody came: the question stays
    else if (late >= 0 && !again.asked) { again.asked = true; netGone(s, net); }
    else if (S === s) updateStatus();
  }, 1000);
  again.fail = fail;
  look();
  showGameHud();
  refresh();
}
function stopAgain(net) {
  const again = net.again;
  if (!again) return;
  net.again = null;
  clearInterval(again.timer);
  clearTimeout(again.timer2);
  again.job?.cancel();
  if (again.link && net.link !== again.link) again.link.close();
}
// The new link: the guest speaks first (its first message decides the host's way, as at the first meeting), the host in
// answer; then each side compares the other's game with its own.
function resumeOn(s, net, again, link, look) {
  if (net.again !== again || match !== net || S !== s || s.game.result) return link.drop();
  again.job = null;
  again.link = link;
  const g = s.game, ucis = g.ucis();
  link.send({ t: 'resume', ply: ucis.length, tail: ucis.slice(-8), times: s.clock ? s.times.map((x) => Math.max(0, Math.round(x))) : null });
  link.listen((m) => {
    if (net.again !== again) return;
    if (m.t !== 'resume') return again.fail(); // nothing else is said before
    const n = ucis.length, k = m.tail.length, same = (a, b) => a.join() === b.join();
    const theirs = m.ply === n + 1 && g.turn !== s.human && same(ucis.slice(n - k + 1), m.tail.slice(0, -1)); // their last move did not come
    const ours = m.ply === n - 1 && g.turn !== s.human && same(ucis.slice(n - 1 - k, n - 1), m.tail); // ours did not reach them
    if (!theirs && !ours && !(m.ply === n && same(ucis.slice(n - k), m.tail))) return again.fail(); // the two games have parted
    net.again = null;
    clearInterval(again.timer);
    clearTimeout(again.timer2);
    net.link = link;
    net.down = null;
    link.listen((x) => netMessage(net, x), (state) => netMessage(net, null, state));
    pingLink(net);
    if (net.call) link.send({ t: 'talk', on: net.talk.mine }); // it may have changed, or been lost, at the break
    ui.toast(t('netBack'), 4000);
    // their time as they counted it, but not more than they had when the turn began (and their increment, if they have moved since)
    if (s.clock && m.times) s.times = s.times.map((x, i) => (i === (s.human ? 1 : 0) ? x : Math.min(m.times[i], s.timeLog.at(-1)[i] + (theirs ? s.clock.inc : 0))));
    showGameHud();
    if (ui.render === s.lost) ui.closePanel(); // the question what now
    if (theirs) return commitMove(m.tail.at(-1), { left: s.clock ? s.times[s.human ? 0 : 1] : null, at: performance.now() });
    s.running = !!s.clock;
    s.lastTick = performance.now();
    refresh();
  }, (state) => {
    if (net.again !== again || state === 'ok' || state === 'unstable') return;
    again.link = null;
    if (state === 'bad' || state === 'left') return again.fail();
    look(); // the new link broke off as well: look again while there is time
  });
}

function showNetLost(s) {
  const { down, again } = s.net;
  ui.showNetLost({
    hint: t(again ? 'netLostWait' : 'netLostHint'),
    title: t(down === 'bad' ? 'netBad' : down === 'left' ? 'opponentLeft' : 'netLost'),
    onClaim: () => { if (S === s && !s.game.result) { s.game.finish(s.human === WHITE ? '1-0' : '0-1', 'abandon'); finishGame(); } },
    onLeave: () => goMainMenu(),
  });
  s.lost = ui.render;
}
// back to the game from its menu (online, once the link is gone: to the question what now)
function backFromMenu() {
  if (S?.net?.down && (!S.net.again || S.net.again.asked) && !S.game.result && !S.entry.gone) showNetLost(S);
  else { ui.closePanel(); resume(); }
}

// Online the clock never stops. This side's flag is reported as it falls; the opponent's is called once their time is
// well past without word from their computer, which would have said so itself (over an interrupted link it cannot).
function netTick() {
  const s = S;
  if (!s?.net || !s.clock || !s.running || s.game.result || s.net.down) return;
  const left = timeLeft(s);
  if (s.game.turn === s.human) { if (left <= 0) { s.net.link.send({ t: 'timeout' }); flag(s.human); } }
  else if (left <= -GRACE && s.net.link.state === 'ok') { s.net.link.send({ t: 'flag' }); flag(s.game.turn); }
}

// This side offers a draw or to take its last move back, while the opponent is to move; or another game after one.
function offer(what) {
  const s = S, net = s?.net, g = s?.game;
  if (!net || net.down || (what === 'rematch' ? !g.result || s.rematch : g.result)) return;
  if (what !== 'rematch' && (g.turn === s.human || !g.moves.length)) return ui.toast(t('offerAfterMove'));
  if (net.pending) return ui.toast(t('offered_' + net.pending.what));
  net.pending = { what, ply: g.moves.length };
  net.link.send({ t: 'offer', ...net.pending });
  ui.toast(t('offered_' + what));
  updateStatus();
}

// The opponent offers something while this side is to move: one question at a time.
async function offered(s, net, m) {
  const g = s.game;
  if (m.what === 'rematch') {
    if (!g.result || s.rematch) return;
    if (net.pending?.what === 'rematch') return startRematch(s); // both asked at once
  } else if (g.result || g.turn !== s.human || m.ply !== g.moves.length || (m.what === 'takeback' && !m.ply)) return;
  // asked again after a no, on the same move or by a stranger within ten moves: the question would only keep this side from playing
  const last = g.moves.at(-1), no = s.refused?.[m.what];
  if (no && (m.what === 'rematch' || no.last === last || (net.call && m.ply <= no.ply + 20))) return net.link.send({ t: 'answer', what: m.what, ply: m.ply, yes: false });
  if (s.asked) return;
  s.asked = m;
  const yes = await ui.confirm(t('ask_' + m.what, { name: net.name || t('theOpponent') }));
  s.asked = null;
  if (S !== s || match !== net || net.down) return;
  const ok = yes && (m.what === 'rematch' ? !!g.result && !s.rematch : !g.result && g.moves.length === m.ply); // a move of its own said no
  net.link.send({ t: 'answer', what: m.what, ply: m.ply, yes: ok });
  if (!ok) { (s.refused ??= {})[m.what] = { last, ply: m.ply }; return; }
  if (m.what === 'rematch') return startRematch(s);
  if (m.what === 'draw') { g.finish('1/2-1/2', 'agreement'); return finishGame(); }
  return takeBack();
}

function answered(s, net, m) {
  const p = net.pending;
  if (!p || p.what !== m.what || p.ply !== m.ply) return; // to an offer that has lapsed
  net.pending = null;
  updateStatus();
  if (!m.yes) return ui.toast(t('declined_' + m.what));
  if (m.what === 'rematch') return s.game.result && startRematch(s);
  if (s.game.result || s.game.moves.length !== m.ply) return;
  if (m.what === 'draw') { s.game.finish('1/2-1/2', 'agreement'); return finishGame(); }
  return takeBack();
}

// Both want another game: the host sets it up as before, with the colours changed over, and sends it.
function startRematch(s) {
  const net = s.net;
  if (s.rematch || net.down) return;
  s.rematch = true;
  net.pending = null;
  if (!net.host) return ui.toast(t('rematchSoon'));
  const e = onlineEntry(net, { ...s.entry.setup, rule: ruleOf(s.entry.startFen), color: s.human === WHITE ? 'black' : 'white' });
  net.link.send(gameMessage(e));
  openSession(e, net);
}

// Leaving the online game (for the menu, another game, a review, or the window closes): a game still being played is
// given up, and the other side hears that this one has gone.
function leaveOnline(keep = null) {
  const net = match;
  if (!net || net === keep) return;
  match = null;
  clearInterval(netTimer);
  netTimer = 0;
  stopAgain(net);
  const s = S?.net === net ? S : null;
  if (s && !s.game.result && !s.entry.gone && !net.down) {
    s.game.finish(s.human === WHITE ? '0-1' : '1-0', 'resign');
    s.ended = true;
    net.link.send({ t: 'resign' });
    save();
  }
  net.link.close();
}

// The mouse pointers of the settings: style.css draws ours or the system's own.
function applyCursor() { document.documentElement.dataset.cursors = settings.cursor; }

function showSettings(back) {
  ui.showSettings(settings, (key, value) => {
    if (key === 'fullscreen') return toggleFullscreen(value);
    settings[key] = value;
    saveSettings(settings);
    if (key === 'lang') { setLang(value); ui.refresh(); ui.busy(titleBooks()); showDecor(); if (S) { drawSheet(); if (S.mode === 'replay') showReplayHud(); else showGameHud(); refresh(); } }
    if (key === 'quality') applyQuality();
    if (key === 'style' || key === 'pieces' || key === 'board' || key === 'table') stage.setDesign({ [key]: value });
    if (key === 'pieces') { sound.unlock(); sound.setMaterial(value); sound.move(); } // a sample of the new knock
    if (key === 'clock') { clock3d.setType(value); sound.unlock(); if (value !== 'digital' && settings.clockTick) sound.tick(); }
    if (key === 'pen') { sheet.setPen(value); fitSheet(); sound.unlock(); if (settings.penSound) sound.write(value, 600); } // a sample of each
    if (key === 'room') applyRoom();
    if (key === 'ambience' || key === 'ambienceVolume') { sound.unlock(); applyAmbience(); }
    if (key === 'voice') { voice.sex = value; voice.hush(); voice.say('N', 'f3'); } // a sample
    if (key === 'volume') { sound.unlock(); sound.setVolume(value); sound.move(); }
    if (key === 'camera') applyCameraMode();
    if (key === 'cursor') applyCursor();
    if (key === 'updates') { update = null; if (value) checkUpdate(); }
    if (key === 'premoves' && S) S.pre = null;
  }, back, () => arrangeTable(() => showSettings(back)), desktop?.saveFile && { save: saveBackup, load: loadBackup }, async () => {
    const files = await Promise.all(['CREDITS', 'stockfish/README', 'stockfish/Copying'].map(async (f) => (await fetch(`./${f}.txt`)).text()));
    ui.showCredits(files.join('\n\n\n'), () => showSettings(back));
  });
}

// A backup of everything in a file the player picks, and back from one (storage.js, electron/main.cjs). After loading,
// the game starts afresh with what it holds.
async function saveBackup() {
  try {
    const file = await desktop.saveFile(backupText(), `MarbleChess-${new Date().toISOString().slice(0, 10)}.json`, t('backupSaveTitle'));
    if (file) ui.toast(t('backupSaved', { file }), 6000);
  } catch (e) { console.error(e); ui.toast(t('backupFailed'), 6000); }
}
async function loadBackup() {
  let b;
  try {
    const text = await window.desktop.backupLoad(t('backupLoadTitle'));
    if (!text) return;
    b = readBackup(text);
  } catch (e) {
    const none = e instanceof SyntaxError || e.message === 'no backup'; // the file picked is no backup
    if (!none) console.error(e);
    ui.toast(t(none ? 'backupBad' : 'backupFailed'), 6000);
    return;
  }
  const date = new Date(b.at).toLocaleDateString(getLang());
  if (!(await ui.confirm(t('backupAsk', { date, n: b.archive.length })))) return;
  await restoreBackup(b);
  location.reload();
}

// dropped: the text of a file dropped on the window, imported at once
function showArchive(back, dropped = null) {
  // the running game holds its own copy of its entry: keep it in step, or its next save would undo the change
  const change = (ids, patch) => {
    patchEntries(ids, patch);
    if (S?.entry && ids.includes(S.entry.id)) Object.assign(S.entry, patch);
  };
  ui.showArchive(loadArchive(), {
    paper: (e) => sheetData(e, gameOf(e)),
    onBack: back,
    onOpen: (e) => (e.result || e.mode === 'import' || e.mode === 'online' ? openReplay(e) : openSession(e)), // an online game is not played on alone
    onImport: importGames,
    onTraining: () => { cabinet = fromArchive = true; showTraining(() => showArchive(back)); },
    stored: (({ sheets, stored }) => sheets.filter(stored).length)(trainingSheets()),
    onMark: (ids, on) => change(ids, { marked: on }),
    onTrash: (ids) => change(ids, { trashed: Date.now() }),
    onRestore: (ids) => change(ids, { trashed: undefined }),
    onDelete: (ids) => {
      deleteEntries(ids);
      if (S?.entry && ids.includes(S.entry.id)) S.entry.gone = true;
    },
    onCopy: async (e) => {
      const pgn = pgnOf(e);
      try { await navigator.clipboard.writeText(pgn); ui.toast(t('copied')); } catch { ui.toast(pgn, 8000); }
    },
    onSavePgn: desktop?.saveFile && savePgn,
    dropped,
  });
}

const PGN_VARIANT = { 960: 'Chess960', hill: 'King of the Hill', '3check': 'Three-check' };
// A game in PGN: an imported one with its own tags, the player's own with those of its score sheet.
function pgnOf(e) {
  const g = gameOf(e), d = sheetData(e, g), op = openingOf(g.startFen, g.ucis());
  return g.pgn({
    ...(e.mode === 'import' ? e.tags : { Event: d.info, Date: new Date(e.created).toISOString().slice(0, 10).replace(/-/g, '.'), White: d.white, Black: d.black }),
    ...(PGN_VARIANT[ruleOf(e.startFen) ?? e.setup?.start] && { Variant: PGN_VARIANT[ruleOf(e.startFen) ?? e.setup.start] }),
    ...(op && { ECO: op.eco, Opening: op.name }),
  });
}
// Games as one PGN file where the player wants it (the desktop app).
// shortcut: made in one go on the main thread; fine for a few thousand games, in parts with a progress note beyond.
async function savePgn(list) {
  try {
    const file = await desktop.saveFile(list.map(pgnOf).join('\n\n'), `MarbleChess-${new Date().toISOString().slice(0, 10)}.pgn`, t('savePgnTitle'));
    if (file) ui.toast(t('pgnSaved', { file }), 6000);
  } catch (e) { console.error(e); ui.toast(t('saveFailed'), 6000); }
}

// A PGN file dropped on the window: the archive imports its games (the game, if one is on, waits paused under it; not
// in the middle of an online game, nor in the library or the study).
window.addEventListener('dragover', (e) => e.preventDefault());
window.addEventListener('drop', async (e) => {
  e.preventDefault();
  const f = e.dataTransfer?.files?.[0];
  if (!f || S?.net || lib || den || arranging || photo || coords || ui.dialogOpen) return;
  if (f.size > 20e6) return ui.toast(t('fileTooBig'));
  const text = await f.text();
  if (S && S.mode !== 'replay') { openPause(); showArchive(() => openPause(), text); } else { if (S) goMainMenu(false); showArchive(showMainMenu, text); }
});

// ---------- statistics ----------
let batch = null; // games being analysed from the statistics or training page (it stops when the page closes)
// the player's side of an analysed game's review: its ratings for the report card and certificates (kept per analysis)
const sides = new Map();
function playerSide(e) {
  if (!e.analysis?.acc) return null;
  const key = e.id + ':' + e.analysis.acc;
  if (!sides.has(key)) {
    const i = e.human === WHITE ? 0 : 1, rv = review(e.analysis.evals, e.analysis.best, e.moves, e.startFen, openingOf(e.startFen, e.moves)?.ply, e.analysis.alts);
    sides.set(key, rv.acc[i] == null ? null : { report: rv.report[i], counts: rv.counts[i], acc: rv.acc[i] });
  }
  return sides.get(key);
}
// the library's books, each with when it was read through (bookInfo: their titles), for the reading certificates
const shelfBooks = (info) => { const read = loadReading().read ?? {}; return BOOKS.filter((b) => !b.register).map((b) => ({ id: b.id, title: info[b.id].title, read: read[b.id] ?? null })); };
// the certificate on the wall, in the study and beside the board: the one hung up in the study, else the newest
const certId = (m) => (m.key === 'read' ? `read:${m.entry.book}` : m.key);
const framed = (st) => { st.cert = st.milestones.find((m) => m.entry && certId(m) === settings.frameCert) ?? st.cert; return st; };
// ---------- the study ----------
// The statistics as things on a desk and a wall unit across the table from the library (three/study.js; the paper on
// them: ui.statsThings). A thing on the desk is picked up and looked at in front of the chair, the camera walks up to
// one on the wall; Esc puts it back, then leaves. A game opened from there is replayed on the board.
let den = null; // { back, things, pos, target, fit, orbit, busy, item, hovered }
function showStats(back) {
  stopLiving();
  const stop = () => { batch?.cancel(); batch = null; };
  Promise.all([loadOpenings(), bookInfo()]).then(([, info]) => {
    const things = ui.statsThings(framed(gameStats(loadArchive(), (e) => openingOf(e.startFen, e.moves), playerSide, shelfBooks(info))), {
      progress: batch && [batch.done, batch.total],
      onAnalyse: () => {
        batch = analyseMissing((finished) => { if (finished) batch = null; showStats(back); });
        if (!batch.total) batch = null;
        showStats(back);
      },
      onStop: () => { stop(); showStats(back); },
      // a book's certificate opens the book in the library (from the menu, where the library goes back to)
      onOpen: (e) => studyToBoard(() => { if (e.book) { back(); openLibrary(e.book); } else openReplay(e); }),
      onRedraw: () => { study.refresh(); studyBar(); if (den?.item === 'calendar' && !den.busy) study.fly(study.calendar.pose(), 700); }, // a day's note under it, or none
      onPick: (key) => pickThing(key),
      onHang: (m) => { settings.frameCert = certId(m); saveSettings(settings); },
    });
    if (den) { den.things = things; study.set(things); studyBar(); } else openStudy(back, things);
  });
}

function openStudy(back, things) {
  if (den || lib || reading || arranging) return;
  den = { back, things, pos: stage.camera.position.clone(), target: stage.controls.target.clone(), fit: stage.fit, orbit: stage.orbiting, busy: true, item: null, hovered: null };
  ui.closePanel();
  ui.hideHud();
  stage.orbiting = false;
  stage.controls.enabled = false;
  stage.setInset(0);
  stage.held = true; // a new window size must not move the camera off the study
  canvas.dataset.cursor = '';
  study.set(things);
  study.show(true);
  study.fly(study.overview(), 1500).then(() => { if (!den) return; den.busy = false; study.fade(true); studyBar(); });
}

// Esc: a thing in hand goes back first, then the camera returns to the board and the menu comes back.
function leaveStudy() {
  if (!den || den.busy) return;
  if (den.item) { putThingBack(); return; }
  const d = den;
  den = null;
  batch?.cancel();
  batch = null;
  ui.studyBar(null);
  study.hover(null);
  canvas.dataset.cursor = '';
  study.fade(false);
  study.fly({ pos: d.pos, target: d.target }, 1400).then(() => {
    if (den) return;
    study.show(false);
    stage.held = false;
    if (stage.fit !== d.fit) { stage.camera.position.sub(d.target).multiplyScalar(stage.fit / d.fit).add(d.target); stage.invalidate(); }
    applyControls();
    orbit(d.orbit);
  });
  d.back();
}

// From the study to the board, where start() then opens what was asked for.
function studyToBoard(start) {
  const d = den;
  if (!d || d.busy) return;
  d.busy = true;
  batch?.cancel();
  batch = null;
  ui.studyBar(null);
  study.fade(false);
  study.fly({ pos: d.pos, target: d.target }, 1400).then(() => {
    den = null;
    study.show(false);
    stage.held = false;
    applyControls();
    start();
  });
}

async function pickThing(key) {
  if (!den || den.busy || den.item === key) return;
  den.busy = true;
  if (den.item) { ui.statsView.day = null; await study.putBack(); study.refresh(); }
  if (!den) return;
  den.item = key;
  den.hovered = null;
  study.hover(null);
  studyBar();
  await study.take(key);
  if (den) den.busy = false;
}
async function putThingBack() {
  if (!den?.item || den.busy) return;
  den.busy = true;
  den.item = null;
  ui.statsView.day = null;
  studyBar();
  await study.putBack();
  study.refresh();
  if (!den) return;
  den.busy = false;
  studyBar();
}

// the bar: the whole study (or the thing pointed at), or the thing in hand
function studyBar() {
  if (!den) return;
  const o = !den.item && den.hovered ? { ...den.things.bar(den.hovered.key), links: [] } : den.things.bar(den.item);
  ui.studyBar({ ...o, back: den.item ? [t('sx_toDesk'), putThingBack] : [t('back'), leaveStudy] });
}

function studyPointer(e, down) {
  if (den.busy) { canvas.dataset.cursor = ''; return; }
  const th = study.thingAt(e.clientX, e.clientY);
  if (down) {
    if (e.button === 2) leaveStudy();
    else if (e.button === 0 && th && th.key !== den.item) pickThing(th.key);
    else if (e.button === 0 && !th && den.item) putThingBack();
    return;
  }
  const over = th && th.key !== den.item ? th : null;
  canvas.dataset.cursor = over ? 'pointer' : '';
  if (over === den.hovered) return;
  den.hovered = over;
  study.hover(over);
  studyBar();
}

function studyKey(e) {
  if (e.key === 'Escape') { e.preventDefault(); leaveStudy(); return; }
  if (den.item && !den.busy && den.things.key(e, den.item)) e.preventDefault();
}
window.addEventListener('resize', () => {
  if (!den || den.busy) return;
  study.fly(den.item ? study.things[den.item].pose() : study.overview(), 1);
});

// ---------- PGN import ----------
// Other people's games: a section of the archive of their own, kept with their tags, replayed and analysed only.
const KEEP_TAGS = ['Event', 'Site', 'Date', 'Round', 'White', 'Black', 'WhiteElo', 'BlackElo', 'TimeControl', 'Termination'];
// how a game ended that the board does not show as over, from the Termination tag chess.com and lichess write
const ENDS = [[/time|forfeit/i, 'timeout'], [/resign/i, 'resign'], [/agree/i, 'agreement'], [/repetition/i, 'repetition'], [/50|fifty/i, 'fifty']];
const gameKey = (e) => [e.startFen, e.moves.join(' '), e.tags?.White, e.tags?.Black, e.tags?.Date].join('|');

// What came of it: { list: the games stored, dup, failed, bad: [first error, its game's number], more, full }
function importGames(text) {
  const { games, more } = parsePgn(text), now = Date.now(), seen = new Set(loadArchive().filter((e) => e.mode === 'import').map(gameKey));
  const list = [];
  let dup = 0;
  games.forEach((g, i) => {
    if (g.error) return;
    const game = new Game(g.fen, g.ucis), result = game.result?.result ?? g.result;
    const end = result && ENDS.find(([re]) => re.test(g.tags.Termination || ''))?.[1];
    const e = {
      id: now.toString(36) + i.toString(36).padStart(3, '0') + Math.random().toString(36).slice(2, 5), mode: 'import', level: null, human: null,
      startFen: g.fen, moves: g.ucis, result, reason: game.result?.reason ?? (end === 'timeout' && result === '1/2-1/2' ? 'timeoutDraw' : end || null),
      clock: null, timeLog: null, created: now, updated: now, finalFen: game.pos.fen(),
      tags: Object.fromEntries(KEEP_TAGS.filter((k) => g.tags[k]).map((k) => [k, g.tags[k].replace(/[\u0000-\u001f\u007f]/g, ' ').trim().slice(0, 80)])),
      setup: { start: startOf(g.fen, /960|fischer/i.test(g.tags.Variant || '')) },
    };
    if (seen.has(gameKey(e))) { dup++; return; }
    seen.add(gameKey(e));
    list.push(e);
  });
  const i = games.findIndex((g) => g.error), failed = games.filter((g) => g.error).length;
  const full = list.length > 0 && !addEntries(list);
  return { list: full ? [] : list, dup, failed, bad: i >= 0 ? [games[i].error, i + 1] : null, more: more && PGN_MAX_GAMES, full };
}

function openPause() {
  if (!S) return;
  closeReader();
  if (S.mode === 'replay') return closeReplay();
  pause();
  const back = () => openPause(), s = S, net = s.net;
  // online the game goes on meanwhile: no other game, archive or book, and leaving gives a running game up
  ui.showPause({
    title: net && t('menu'),
    onResume: backFromMenu,
    onToBook: bookOf(S) && (() => backToBook(bookOf(S))),
    onNewGame: !net && (() => showSetup(S.mode === 'pvp' ? 'pvp' : 'ai', back)),
    onArchive: !net && (() => showArchive(back)),
    onBook: !net && (() => openLibrary()),
    onSettings: () => showSettings(back),
    onMainMenu: net && !s.game.result && !net.down ? async () => { if (await ui.confirm(t('confirmLeave')) && S === s) goMainMenu(); } : goMainMenu,
  });
}

// ---------- photo mode ----------
// A free camera over the table, a lens and perspectives to choose from; what it sees is saved as a PNG (photo.js).
let photo = null; // { waits, pos, target, down: the press that may become a click }
function openPhoto() {
  if (away() || drag || S?.promo) return;
  const g = S.past || S.game, to = g.moves.at(-1)?.to ?? -1, seat = stage.viewColor;
  photo = { waits: !S.paused && S.mode !== 'replay' && !S.game.result, pos: stage.camera.position.clone(), target: stage.controls.target.clone() };
  if (photo.waits) pause();
  stopAutoplay();
  S.selected = S.hover = -1;
  ui.hideHud();
  stage.setInset(0);
  document.body.classList.add('photo');
  canvas.dataset.cursor = '';
  refresh();
  darkroom.open(g.pos.board[to] ? to : g.kingSquare(seat), g.kingSquare(seat === BLACK ? WHITE : BLACK), Object.values(PROPS).filter((p) => p.visible));
  photoView('gloss');
  ui.toast(t('photoHint'), 8000);
}
function photoView(view) {
  const { lens, f } = darkroom.view(view);
  ui.photoBar({
    views: Object.keys(VIEWS), view, lens, f, onView: photoView, onLens: (mm) => darkroom.set({ lens: mm }), onAperture: (n) => darkroom.set({ f: n }),
    onSave: savePhoto, onBack: closePhoto,
  });
}
async function savePhoto(onStep) {
  const name = `MarbleChess-${new Date().toISOString().slice(0, 19).replace(/[T:]/g, '-')}.png`;
  try {
    const png = await darkroom.shoot(onStep);
    let file = name;
    if (desktop?.saveFile) file = await desktop.saveFile(new Uint8Array(await png.arrayBuffer()), name, t('photoSave'));
    else { const a = Object.assign(document.createElement('a'), { href: URL.createObjectURL(png), download: name }); a.click(); URL.revokeObjectURL(a.href); }
    if (file) ui.toast(t('photoSaved', { file }), 6000);
  } catch (e) { console.error(e); ui.toast(t('saveFailed'), 6000); }
}
function closePhoto() {
  if (darkroom.shooting) return;
  const p = photo;
  darkroom.close();
  photo = null;
  ui.photoBar(null);
  document.body.classList.remove('photo');
  stage.cancelTweens();
  stage.flyTo(p.pos, p.target).then(applyControls);
  if (S.mode === 'replay') showReplayHud(); else showGameHud();
  if (p.waits) resume(); else refresh();
}

// ---------- the library ----------
// The bookcase stands beside the table. The camera goes over to it; a book is taken out, laid on the table, opened and
// read there, from the chair or up close (library.js, book.js). A running game waits meanwhile (its clock stops).
let lib = null; // { back, live (the menu's board was playing), waits, pos, target, orbit, view, zoomed, busy, hovered }
// the titles on the spines and covers, and on the book lying on the table: the one read last
let titles = null; // bookInfo, once loaded
function titleBooks() {
  return bookInfo().then((info) => {
    titles = info;
    library.setTitles(Object.fromEntries(Object.entries(info).map(([id, b]) => [id, b.title])));
    decor.books.setTitle(info[loadReading().last ?? 'basics'].title);
    ui.refresh(); // the menu names the book to read on in
  });
}

function openLibrary(bookId) {
  if (lib || den || reading || arranging || drag || S?.promo || S?.net || document.querySelector('.page.online')) return; // online a game would go on, or begin, unseen
  const live = !!living;
  stopLiving();
  const waits = !!S && !S.paused && S.mode !== 'replay' && !S.game.result;
  if (waits) pause();
  if (autoplay) stopAutoplay();
  lib = { back: ui.snapshot(), live, waits, pos: stage.camera.position.clone(), target: stage.controls.target.clone(), fit: stage.fit, orbit: stage.orbiting, busy: true };
  bookInfo().then((info) => { if (lib) lib.info = info; });
  ui.closePanel();
  ui.hideHud();
  if (S) { S.selected = -1; S.hover = -1; refresh(); }
  stage.orbiting = false;
  stage.controls.enabled = false;
  stage.setInset(0);
  stage.held = true; // a new window size must not move the camera off the books
  canvas.dataset.cursor = '';
  library.show(true);
  const b = bookId && library.books.find((x) => x.spec.id === bookId);
  if (b) { reopenBook(b); return; }
  showShelfBar();
  library.fly(library.poses().shelf, 1500).then(() => { if (lib && !lib.view) lib.busy = false; });
}

// straight to the book left open on the table (back from the board)
async function reopenBook(b) {
  library.lay(b);
  try {
    const [view] = await Promise.all([ui.busy(openBook(b.spec.id, bookActions)), library.fly(library.poses().table, 1600)]);
    if (!lib) return;
    lib.view = view;
    library.mount(view.el);
  } catch (err) {
    console.error(err);
    library.restore();
  }
  if (!lib) return;
  lib.busy = false;
  if (lib.view) showBookBar(); else showShelfBar();
}

// From a book to the board: the pages fade, the camera flies back to the board (upright again after the close-up),
// and then start() sets up the game; the book goes back to its shelf unseen.
function bookToBoard(start) {
  const l = lib;
  Object.assign(l, { busy: true, view: null, zoomed: false }); // the library takes no input on the way out
  document.body.classList.remove('close-read');
  ui.libraryBar(null);
  library.unmount();
  library.fly({ pos: l.pos, target: l.target }, 1400).then(() => {
    lib = null;
    library.restore();
    library.show(false);
    stage.held = false;
    applyControls();
    start();
  });
}
// a position of the endgame primer played out against the strongest computer; practice, not counted in the statistics
// (setup.book: the book it came from, to go back to it)
function playFromBook(fen) {
  if (!lib?.view || lib.busy) return;
  const book = lib.view.id;
  bookToBoard(() => openSession(newEntry('ai', { ...settings.setup, color: fen.split(' ')[1] === 'b' ? 'black' : 'white', level: 10, time: 'none', start: 'custom', fen, rule: '', book }))); // 2200: the expert levels think too long for practice
}
// the book a game was played out from (before 1.12 only `true`: none to go back to), or whose opening it started with
const bookOf = (s) => (typeof s?.entry.setup?.book === 'string' ? s.entry.setup.book : s?.entry.fromBook ?? null);
// back to that book, open where its ribbon lies; the menu waits behind the library
function backToBook(book) {
  goMainMenu(false);
  stage.orbiting = true;
  openLibrary(book);
}
// a famous game on the board, with the analysis beside it; closing it goes back to the page it came from
function replayFromBook(id) {
  if (!lib?.view || lib.busy) return;
  const g = playedGame(id), book = lib.view.mark.split(':')[0], game = new Game(START_FEN, g.ucis), now = Date.now();
  bookToBoard(() => openReplay({
    id: `book-${id}`, mode: 'import', level: null, human: null, startFen: START_FEN, moves: g.ucis, result: g.result, reason: game.result?.reason ?? null,
    clock: null, timeLog: null, created: now, updated: now, finalFen: game.pos.fen(), tags: { White: g.white, Black: g.black, Event: g.site, Date: g.date },
    setup: { start: 'standard' }, book,
  }));
}

// a diagram of a book on the board, with the analysis and the moves that led there; closing goes back to the page
function boardFromBook(pos, name) {
  if (!pos || !lib?.view || lib.busy) return;
  const book = lib.view.id, event = name || lib.view.doc.title, game = new Game(pos.start, pos.ucis), now = Date.now();
  bookToBoard(() => openReplay({
    id: `book-${book}-board`, mode: 'import', level: null, human: null, startFen: pos.start, moves: pos.ucis, result: null, reason: null,
    clock: null, timeLog: null, created: now, updated: now, finalFen: game.pos.fen(), tags: { Event: event },
    setup: { start: pos.start === START_FEN ? 'standard' : 'custom' }, book,
  }, null, pos.ucis.length));
}

// Esc: a book goes back on the shelf first, then the camera returns to the table.
function leaveLibrary() {
  if (!lib || lib.busy) return;
  if (lib.view) { putBookBack(); return; }
  const l = lib;
  lib = null;
  ui.libraryBar(null);
  library.hover(null);
  canvas.dataset.cursor = '';
  library.fly({ pos: l.pos, target: l.target }, 1400).then(() => {
    if (lib) return;
    library.show(false);
    stage.held = false;
    // the window may have changed meanwhile: frame the board as fitView would have
    if (stage.fit !== l.fit) { stage.camera.position.sub(l.target).multiplyScalar(stage.fit / l.fit).add(l.target); stage.invalidate(); }
    applyControls();
    orbit(l.orbit);
  });
  if (S) { if (S.mode === 'replay') showReplayHud(); else showGameHud(); refresh(); }
  l.back?.();
  if (l.live) liveBoard();
  if (l.waits) resume();
}

const showShelfBar = () => {
  const b = lib?.hovered, info = lib?.info?.[b?.spec.id], at = b && loadReading()[`${b.spec.id}:${info?.lang}`];
  ui.libraryBar({ title: info?.title ?? t('libraryPick'), sub: info && [info.subtitle, at > 0 && t('bookRibbon', { n: 2 * at })].filter(Boolean).join(' · '), onSearch: openSearch, onBack: leaveLibrary });
};
// Searching all the books from the shelf; a hit opens its book at that page (the ribbon goes there).
function openSearch() {
  if (!lib || lib.view || lib.busy) return;
  lib.search = true;
  lib.hovered = null;
  library.hover(null);
  ui.libraryBar(null);
  ui.showBookSearch({ q: lib.q ?? '', onSearch: (q) => { lib.q = q; return ui.busy(searchBooks(q)); }, onPick: pickHit, onBack: closeSearch });
}
function closeSearch() {
  if (!lib?.search) return;
  lib.search = false;
  ui.closePanel();
  showShelfBar();
}
function pickHit(hit) {
  const b = library.books.find((x) => x.spec.id === hit.book);
  if (!lib || lib.busy || !b) return;
  closeSearch();
  saveReading({ ...loadReading(), [`${hit.book}:${hit.lang}`]: Math.floor(hit.page / 2) });
  takeBook(b).then(() => lib?.view?.find(hit.page, hit.hit));
}
const showBookBar = () => {
  if (!lib?.view) return;
  const st = lib.view.status();
  ui.libraryBar({
    ...st, zoomed: lib.zoomed, onPrev: () => lib.view.flip(lib.view.cur - 1), onNext: () => lib.view.flip(lib.view.cur + 1),
    onContents: () => lib.view.contents(), onIndex: () => lib.view.index(), onZoom: () => zoomBook(), onShelf: putBookBack,
  });
};

const bookActions = {
  onTurn: () => sound.page(), onChange: () => showBookBar(), onPlay: (fen) => playFromBook(fen), onReplay: (id) => replayFromBook(id), onBoard: boardFromBook,
  onOpening: (ucis, color) => playOpening(ucis, color), records: () => openingRecords(), onQuizSeen: (tasks) => collectQuiz(tasks), onQuiz: (tasks, i) => quizFromBook(tasks, i),
  onBookPage: (id, page) => switchBook(id, page),
  repertoire: () => new Set(Object.keys(loadRepertoire())), onRepertoire: (ucis, color) => toggleRepertoire(ucis, color), onDrill: drillFromBook,
};
// From the register into a book: the register back on the shelf, that book out and open at the page (its ribbon there).
async function switchBook(id, page) {
  const b = library.books.find((x) => x.spec.id === id);
  if (!lib?.view || lib.busy || !b) return;
  const zoomed = lib.zoomed;
  saveReading({ ...loadReading(), [`${id}:${lib.view.mark.split(':')[1]}`]: Math.floor(page / 2) });
  await putBookBack();
  if (lib) await takeBook(b);
  if (zoomed && lib?.view) zoomBook(true);
}
// A book's quiz joins the training the first time it lies open on the table.
// shortcut: the question is kept in the language it was read in; look it up in the book instead if that ever matters.
const quizKey = (fen) => `quiz:${fen}`;
function collectQuiz(tasks) {
  const q = loadQuiz(), add = tasks.filter((x) => !q[quizKey(x.fen)]);
  for (const x of add) q[quizKey(x.fen)] = { ...x, at: Date.now() };
  if (add.length) saveQuiz(q);
}
// The quiz tasks of the open pages as training puzzles, from task i on; done, the board goes back to the book.
function quizFromBook(tasks, i) {
  if (!lib?.view || lib.busy) return;
  collectQuiz(tasks);
  const book = lib.view.mark.split(':')[0], all = trainingList();
  const list = tasks.map((x) => all.find((p) => p.key === quizKey(x.fen))).filter(Boolean).map((p) => ({ ...p, book }));
  if (list[i]) bookToBoard(() => openPuzzle(list, i));
}
// The player's finished games against the computer that went through an opening's moves: how many, the share of points.
function openingRecords() {
  const games = loadArchive().filter((e) => e.mode === 'ai' && e.result && !e.trashed && !e.setup?.book && e.startFen === START_FEN);
  return (line) => {
    const list = games.filter((e) => line.every((u, i) => e.moves[i] === u)), pts = list.reduce((sum, e) => sum + { w: 1, d: 0.5, l: 0 }[outcome(e)], 0);
    return { n: list.length, score: list.length && Math.round((100 * pts) / list.length) };
  };
}
// A game against the computer (as set up last) that starts with an opening's moves already played and written down.
function playOpening(ucis, color) {
  if (!lib?.view || lib.busy) return;
  const book = lib.view.id;
  bookToBoard(() => {
    const e = newEntry('ai', { ...settings.setup, color, start: 'standard', rule: '' });
    e.moves = ucis;
    e.fromBook = book; // a real game (it counts), with the way back to the lexicon
    if (e.clock) e.timeLog = ucis.concat('').map(() => [e.clock.base, e.clock.base]); // one entry per ply, as if played at once
    openSession(e);
  });
}
async function takeBook(b) {
  lib.busy = true;
  lib.hovered = null;
  library.hover(null);
  canvas.dataset.cursor = '';
  ui.libraryBar(null);
  saveReading({ ...loadReading(), last: b.spec.id });
  try {
    const [view] = await Promise.all([ui.busy(openBook(b.spec.id, bookActions)), library.takeOut(b)]);
    if (!lib) return;
    lib.view = view;
    library.mount(view.el);
  } catch (err) {
    console.error(err);
    await library.putBack();
  }
  if (!lib) return;
  lib.busy = false;
  if (lib.view) showBookBar(); else showShelfBar();
}

async function putBookBack() {
  if (!lib?.view || lib.busy) return;
  lib.busy = true;
  ui.libraryBar(null);
  if (lib.zoomed) zoomBook(false, true);
  lib.view = null;
  await library.putBack();
  titleBooks();
  if (!lib) return;
  lib.busy = false;
  showShelfBar();
}

// From the chair to straight above the pages and back.
function zoomBook(on = !lib.zoomed, force = false) {
  if (!lib?.view || (lib.busy && !force) || on === lib.zoomed) return;
  lib.zoomed = on;
  document.body.classList.toggle('close-read', on);
  library.fly(on ? library.closePose() : library.poses().table, 750);
  showBookBar();
}

function libraryPointer(e, down) {
  if (lib.busy || lib.view) { canvas.dataset.cursor = ''; return; }
  const b = library.bookAt(e.clientX, e.clientY);
  if (down) {
    if (e.button === 2) leaveLibrary(); else if (e.button === 0 && b) takeBook(b);
    return;
  }
  canvas.dataset.cursor = b ? 'pointer' : '';
  if (b === lib.hovered) return;
  lib.hovered = b;
  library.hover(b);
  showShelfBar();
}

let wheelAt = 0;
function libraryWheel(e) {
  e.preventDefault();
  if (!lib?.view || e.timeStamp - wheelAt < 350 || Math.abs(e.deltaY) < 2) return;
  wheelAt = e.timeStamp;
  zoomBook(e.deltaY < 0);
}
library.css.domElement.addEventListener('wheel', (e) => { if (lib) libraryWheel(e); }, { passive: false });
window.addEventListener('resize', () => {
  if (!lib || lib.busy) return;
  library.fly(lib.zoomed ? library.closePose() : lib.view ? library.poses().table : library.poses().shelf, 1);
});

function libraryKey(e) {
  if (lib.search) { if (e.key === 'Escape') { e.preventDefault(); closeSearch(); } return; }
  if (e.key === 'Escape') { e.preventDefault(); leaveLibrary(); return; }
  if (lib.view && !lib.busy && lib.view.key(e)) e.preventDefault();
}

// The desktop app uses the window's own fullscreen (Esc does not end it, F11 toggles); a browser uses the HTML API.
function toggleFullscreen(on = !settings.fullscreen) {
  if (desktop?.setFullscreen) return desktop.setFullscreen(on);
  if (on && !document.fullscreenElement) document.documentElement.requestFullscreen?.().catch(() => {});
  if (!on && document.fullscreenElement) document.exitFullscreen?.();
}
const setFullscreenFlag = (on) => {
  settings.fullscreen = on;
  saveSettings(settings);
  document.getElementById('fullscreen-check')?.setAttribute('aria-checked', String(on)); // F11 with the settings open
};
desktop?.onFullscreen?.(setFullscreenFlag);
document.addEventListener('fullscreenchange', () => setFullscreenFlag(!!document.fullscreenElement));

// ---------- looking back during a game ----------
// ← / → show earlier positions while the game goes on (moves wait meanwhile); → past the last move, End, Esc,
// a click on the board or any new move bring the game back.
// (counted from where the board is heading, so quick key presses add up)
const browse = (d) => S && browseTo((walking && walking.game === S.past ? walking.goal.length : (S.past || S.game).moves.length) + d);

async function browseTo(at) {
  if (!S || S.mode === 'replay' || (S.busy && !walking) || S.promo) return;
  const s = S, n = s.game.moves.length;
  at = Math.max(0, Math.min(n, at));
  if (!s.past && at === n) return;
  s.selected = -1; s.hint = null;
  s.past ??= new Game(s.game.startFen, s.game.ucis());
  await walk(s.past, s.game.ucis().slice(0, at));
  if (S !== s || !s.past) return;
  if (s.past.moves.length === s.game.moves.length) return backToGame();
  if (s.anaOpen) showGameHud();
  drawSheet();
  refresh();
}

// animate: play the moves in between (the keys and a click); a move of the game itself comes back at once
function backToGame(animate = false) {
  const s = S;
  if (!s?.past) return;
  if (animate) return browseTo(s.game.moves.length);
  if (walking?.game === s.past) { walking.abort = true; s.busy = false; }
  s.past = null;
  stage.setPosition(s.game.pos.board, capturedOf(s.game));
  if (s.anaOpen) showGameHud();
  drawSheet();
  refresh();
}

// Plays the board from the position of `game` to the one after the moves `goal`: back to where the two lines part,
// then on, every move animated and all of them in about WALK_MS. A call while a walk runs on the same game only
// changes where it goes.
const WALK_MS = 1600;
let walking = null;
function walk(game, goal) {
  if (walking?.game === game) { walking.goal = goal; return walking.done; }
  const s = S, w = walking = { game, goal };
  s.busy = true;
  clearNotes();
  w.done = (async () => {
    try {
      for (;;) {
        if (w.abort || S !== s) return;
        const have = game.ucis();
        let k = 0;
        while (k < have.length && k < w.goal.length && have[k] === w.goal[k]) k++;
        const left = have.length - k + w.goal.length - k, speed = Math.min(1, WALK_MS / (left * 300));
        if (!left) break;
        if (have.length > k) {
          const rec = game.undo();
          stage.setMarks(lastMarks(game.moves.at(-1)));
          await stage.unmove(rec, { speed });
          if (left === 1) sound.move();
        } else {
          const rec = game.play(w.goal[k]);
          stage.setMarks(lastMarks(rec));
          await stage.animateMove(rec, { fast: true, speed });
          if (left === 1 && !w.abort) { if (rec.rook) sound.castle(); else if (rec.captured) sound.capture(); else sound.move(); }
        }
      }
      stage.syncTo(game.pos.board, capturedOf(game));
    } finally {
      if (walking === w) walking = null;
      if (!w.abort && S === s) s.busy = false;
    }
  })();
  return w.done;
}

// ---------- replay ----------
let autoplay = null;
function stopAutoplay() { clearInterval(autoplay); autoplay = null; }

// training: { list, i, color, solved, peeked } opens the game at puzzle i, to find a better move than the one played
// at: the ply it opens at (a puzzle's own, or 0)
function openReplay(entry, training = null, at = training ? training.list[training.i].ply : 0) {
  leaveOnline();
  stopLiving();
  stage.setBlind(false);
  closeReader(false);
  ai.cancel();
  stopAutoplay();
  stopAnalysis();
  const full = gameOf(entry);
  S = { mode: 'replay', entry, full, game: new Game(entry.startFen, entry.moves.slice(0, at)), selected: -1, hover: -1, hint: null, busy: false, vari: null, retry: training ? at : null, training };
  if (training) Object.assign(training, { tries: [], sheet: 1, row0: 0, board: Array.from(S.game.pos.board) });
  startAnalysis();
  ui.closePanel();
  stage.orbiting = false;
  stage.setPosition(S.game.pos.board, capturedOf(S.game));
  clock3d.visible = false;
  sheet.visible = true;
  showDecor();
  drawSheet(false);
  showReplayHud();
  lookFromSeat(); // after the panel is up: the seat frames the board in the space left of it
  refresh();
}

// ---------- analysis ----------
// The engine scores every position of the game (cached with the game in the archive). The panel beside the board says
// what each move was worth and draws the better move (green) or the engine's next move (blue) on the board. In a
// review the player can try moves of their own (a variation, scored and judged as it goes) or retry a mistake; during
// a game the same panel follows the game and the moves looked back at.
let anaJob = null, anaFrame = 0, tryJob = null;
const ANA_VERSION = 3; // 2: castles are king-takes-rook UCIs (Chess960), so older best moves no longer compare equal; 3: by Stockfish, with alts
const whiteFirst = (fen) => fen.split(' ')[1] !== 'b';
const mainLine = () => (S.mode === 'replay' ? S.full : S.game);
const anaShown = () => !!S?.ana && (S.mode === 'replay' || !!S.anaOpen);

// Scores the positions of the game that have none yet; the review covers the moves scored so far. A game in progress
// gets two workers and less time per position, so the computer's own search keeps most of the CPU.
function startAnalysis() {
  const s = S, e = s.entry, live = s.mode !== 'replay', ucis = mainLine().ucis(), n = ucis.length + 1;
  const puzzle = s.training?.list[s.training.i];
  const old = e.analysis?.v >= (puzzle ? 2 : ANA_VERSION) ? e.analysis : null; // a puzzle goes by the review it was taken from
  const a = s.ana ??= { evals: [], best: [], alts: [], review: null };
  for (let i = 0; i < n; i++) if (a.evals[i] == null) { a.evals[i] = old?.evals[i] ?? null; a.best[i] = old?.best[i] ?? null; a.alts[i] = old?.alts?.[i]; }
  a.evals.length = a.best.length = a.alts.length = n;
  const dated = puzzle && old && old.v < ANA_VERSION;
  if (dated) a.evals[puzzle.ply] = null; // a try is scored by Stockfish: so must be what it is compared with
  anaJob?.cancel();
  anaJob = null;
  const plies = [];
  a.evals.forEach((v, i) => { if (v == null) plies.push(i); });
  reviewAnalysis(a, ucis, e.startFen);
  if (!plies.length) return;
  const job = anaJob = analyseGame({ startFen: e.startFen, ucis, plies }, (ply, score, best, alts) => {
    a.evals[ply] = score;
    a.best[ply] = dated ? a.best[ply] : best;
    a.alts[ply] = alts;
    reviewAnalysis(a, ucis, e.startFen);
    if (!anaFrame) anaFrame = requestAnimationFrame(() => { anaFrame = 0; if (S === s) showAnaHud(); });
  }, live ? { nodes: 250e3, timeMs: 500, workers: 2 } : {});
  job.done.then((ok) => {
    if (!ok || S !== s || anaJob !== job) return;
    anaJob = null;
    if (!dated) keepAnalysis(e, a, ucis);
    showAnaHud();
  });
}

// Keeps a finished analysis with its game. A game drawn by rule is level at the end, whatever the engine sees there.
function keepAnalysis(e, a, ucis) {
  if (e.result === '1/2-1/2' && e.reason && e.reason !== 'agreement') a.evals[ucis.length] = 0;
  reviewAnalysis(a, ucis, e.startFen);
  e.analysis = { v: ANA_VERSION, evals: [...a.evals], best: [...a.best], alts: [...a.alts], ...(a.review?.complete ? { acc: a.review.acc } : {}) };
  try { patchEntries([e.id], { analysis: e.analysis }); } catch { /* storage full: the review just isn't kept */ }
}

// Analyses the finished games of these modes that have no review yet, newest first, one after another.
// onStep(finished) after each; the scores of an interrupted game are lost, the finished ones are kept.
const unreviewed = (modes) => (e) => modes.includes(e.mode) && e.result && !e.trashed && !e.analysis?.acc && e.moves.length && !ruleOf(e.startFen); // neither the statistics nor the training use those
function analyseMissing(onStep, modes = ['ai']) {
  const todo = loadArchive().filter(unreviewed(modes));
  const run = { done: 0, total: todo.length, job: null, stopped: false, cancel() { this.stopped = true; this.job?.cancel(); } };
  (async () => {
    for (const e of todo) {
      const ucis = e.moves, n = ucis.length + 1, old = e.analysis?.v === ANA_VERSION ? e.analysis : null;
      const a = { evals: Array.from({ length: n }, (_, i) => old?.evals[i] ?? null), best: Array.from({ length: n }, (_, i) => old?.best[i] ?? null), alts: Array.from({ length: n }, (_, i) => old?.alts[i]), review: null };
      const plies = a.evals.flatMap((v, i) => (v == null ? [i] : []));
      run.job = analyseGame({ startFen: e.startFen, ucis, plies }, (ply, score, best, alts) => { a.evals[ply] = score; a.best[ply] = best; a.alts[ply] = alts; });
      if (run.stopped || !(await run.job.done) || run.stopped) return;
      keepAnalysis(e, a, ucis);
      run.done++;
      onStep(run.done === run.total);
    }
  })();
  return run;
}

// The review of the scored part: every move up to the first position without a score.
function reviewAnalysis(a, ucis, fen) {
  let k = a.evals.findIndex((v) => v == null);
  if (k < 0) k = a.evals.length;
  a.review = k > 1 ? { ...review(a.evals.slice(0, k), a.best.slice(0, k), ucis.slice(0, k - 1), fen, openingOf(fen, ucis)?.ply, a.alts), complete: k === a.evals.length } : null;
}

function stopAnalysis() {
  anaJob?.cancel();
  anaJob = null;
  tryJob?.cancel();
  clearNotes();
  stage.setInset(0);
}

// A take-back makes the scores after it worthless.
function forgetAnalysisAfter(n) {
  for (const a of [S.ana, S.entry.analysis]) if (a) { a.evals.length = Math.min(a.evals.length, n + 1); a.best.length = a.evals.length; a.alts?.splice(a.evals.length); delete a.acc; }
}

function showAnaHud() {
  if (S.mode === 'replay') showReplayHud(); else if (S.anaOpen) showGameHud();
  refresh();
}

function toggleLiveAnalysis() {
  if (!S || S.mode === 'replay' || (!S.anaOpen && !assist().liveAnalysis && !S.game.result)) return;
  S.anaOpen = !S.anaOpen;
  if (S.anaOpen) startAnalysis(); else { anaJob?.cancel(); anaJob = null; }
  showGameHud();
  lookFromSeat(); // the seat's distance follows the space the panel leaves
  refresh();
}

// "12." before white's move, "12…" before black's, counted from the game's first move number
function moveLabel(ply) {
  const fen = S.entry.startFen, k = ply + (whiteFirst(fen) ? 0 : 1);
  return `${(+fen.split(' ')[5] || 1) + Math.floor(k / 2)}${k % 2 ? '…' : '.'}`;
}
// A book page the analysis points to, found once that book is laid out (find: motifPage, openingPage): null until then,
// and the panel is drawn again. { term, label, open } with the ribbon put there; online the library stays shut.
const pageRefs = {};
function bookRef(key, find) {
  const k = `${key}:${getLang()}`, s = S;
  if (!(k in pageRefs)) { pageRefs[k] = null; find().then((r) => { pageRefs[k] = r; if (S === s) showAnaHud(); }); }
  const r = S.net ? null : pageRefs[k];
  return r && { term: r.term, label: t('bookRef', { book: r.title, p: r.page }), open: () => openPage(r) };
}
const openPage = (r) => { saveReading({ ...loadReading(), [`${r.book}:${r.lang}`]: Math.floor(r.page / 2) }); openLibrary(r.book); };
// A mistake's motif in words (a fork missed, a piece left hanging, ...) and the book page that explains it.
function motifLine(ucis, played, best, reply, before, after) {
  const m = motifOf(new Game(S.entry.startFen, ucis).pos, played, best, reply, before, after);
  if (!m) return null;
  const kind = { mated: 'mate', forked: 'fork' }[m.key] ?? m.key, r = bookRef(kind, () => motifPage(kind));
  return { text: t('mo_' + m.key, { sq: m.sq == null ? '' : sqName(m.sq), piece: m.piece ? t('pc_' + m.piece) : '' }), ref: r?.label, onRef: r?.open };
}
// Over the panel: the opening of the position on the board, or the kind of ending it is, with the page of the book on it
// (once the game is over: during it the ending's name would give a hint).
function openingLine(ucis, explain) {
  const op = openingOf(S.entry.startFen, ucis), kind = explain ? endingOf(new Game(S.entry.startFen, ucis).pos) : null;
  const end = kind && bookRef(kind, () => motifPage(kind));
  if (end) return { tag: t('partEndgame'), name: end.term[0].toLocaleUpperCase(getLang()) + end.term.slice(1), ref: end };
  return op && { tag: op.eco, name: op.name, ref: explain ? bookRef(`op:${op.name}`, () => openingPage(op.name)) : null };
}
const tryPlay = (ucis, uci) => { try { return new Game(S.entry.startFen, ucis).play(uci); } catch { return null; } };
const sanAt = (ucis, uci) => { const r = tryPlay(ucis, uci); return r ? localSan(r.san) : '?'; };
const arrowAt = (ucis, uci, kind) => { const r = uci && tryPlay(ucis, uci); return r ? { from: r.from, to: r.to, kind } : null; };
// the engine's best moves in a position, the best first: { uci, move, score, arrow } (the others' arrows are fainter)
const bestMoves = (ucis, best, score, alts) => (best ? [[best, score], ...(alts ?? [])] : []).map(([uci, x], i) => (
  { uci, move: `${moveLabel(ucis.length)} ${sanAt(ucis, uci)}`, score: x, arrow: { ...arrowAt(ucis, uci, 'next'), faint: i > 0 } }));
const GREEN = 0x4cc46a, BLUE = 0x3d9bff;
const INK = { green: 0x2f9e44, red: 0xe03131, blue: 0x1c5fd6, yellow: 0xf0a800 }; // what the player draws on the board
const PRE = 0xd2483a; // the moves made ahead (stage.js: the 'pre' marks)
// moves after which the engine's own choice is worth an arrow: everything short of the best
const SHOW_BETTER = ['excellent', 'good', ...ERRORS];

// The class of the move on the board as a badge above its piece; drawn again only when it changes.
let badgeKey = '';
function showBadge(b) {
  const key = b ? `${b.sq} ${b.kind}` : '';
  if (key === badgeKey) return;
  badgeKey = key;
  stage.setBadge(b && { sq: b.sq, canvas: badgeCanvas(b.kind) });
}
// arrows and badge go while pieces move, refresh() brings them back
function clearNotes() { stage.setArrows(); showBadge(null); }

// What the panel shows for the position on the board, and the arrow it puts there.
function analysisView() {
  const s = S, a = s.ana, live = s.mode !== 'replay', main = mainLine(), v = s.vari, fen = s.entry.startFen;
  const p = v ? v.base : (s.past || s.game).moves.length; // where the board is on the game's own line
  const ucis = main.ucis(), wf = whiteFirst(fen), d = sheetData(s.entry, main);
  const whiteMove = (ply) => (ply % 2 === 0) === wf;
  let coach, evalNow, next = [], better = null, badge = null;
  if (v) {
    // the player's own line: its newest move judged against the engine's view of the position before it
    const i = s.game.moves.length - v.base, ply = v.base + i - 1, vu = s.game.ucis(), last = s.game.moves.at(-1);
    const before = i === 1 ? a.evals[v.base] : v.evals[i - 1], after = v.evals[i], best = i === 1 ? a.best[v.base] : v.best[i - 1];
    const kind = before == null || after == null ? 'pending' : grade(before, after, whiteMove(ply), last.uci === best);
    const first = s.retry === v.base && i === 1, tr = s.training, hide = first && tr && !tr.solved && !tr.peeked;
    coach = {
      kind, white: whiteMove(ply), retry: first && !tr?.peeked, shown: first && tr?.peeked, move: `${moveLabel(ply)} ${localSan(last.san)}`,
      // a puzzle's wrong try keeps the answer to itself: no better move, no green arrow, until solved or shown
      better: SHOW_BETTER.includes(kind) && best && !hide ? `${moveLabel(ply)} ${sanAt(vu.slice(0, -1), best)}` : null,
      change: kind === 'pending' ? null : [before, after],
      line: s.game.moves.slice(v.base).map((m, k) => (k === 0 || whiteMove(v.base + k) ? moveLabel(v.base + k) + ' ' : '') + localSan(m.san)).join(' '),
      motif: ERRORS.includes(kind) && !hide && (!live || s.game.result) ? motifLine(vu.slice(0, -1), last.uci, best, v.best[i], before, after) : null,
    };
    evalNow = after;
    if (!s.game.result) next = bestMoves(vu, v.best[i], v.evals[i], s.training ? null : v.alts[i]);
    if (coach.better) better = arrowAt(vu.slice(0, -1), best, 'better');
    if (kind !== 'pending') badge = { sq: last.to, kind };
  } else if (s.retry === p && !live) {
    coach = { kind: 'retry', white: whiteMove(p), quiz: s.entry.mode === 'quiz' };
    evalNow = a.evals[p];
  } else {
    const rv = a.review, known = p > 0 && !!rv && p - 1 < rv.classes.length, kind = known ? rv.classes[p - 1] : 'pending';
    coach = p === 0 ? { kind: 'start' } : {
      kind, white: whiteMove(p - 1),
      move: `${moveLabel(p - 1)} ${localSan(main.moves[p - 1].san)}`,
      better: SHOW_BETTER.includes(kind) && a.best[p - 1] && a.best[p - 1] !== ucis[p - 1] ? `${moveLabel(p - 1)} ${sanAt(ucis.slice(0, p - 1), a.best[p - 1])}` : null,
      change: known ? [a.evals[p - 1], a.evals[p]] : null,
      // what it was about, and where a book explains it; not during a game, where it would tell the next move
      motif: known && ERRORS.includes(kind) && !s.training && (!live || s.game.result) ? motifLine(ucis.slice(0, p - 1), ucis[p - 1], a.best[p - 1], a.best[p], a.evals[p - 1], a.evals[p]) : null,
    };
    evalNow = a.evals[p];
    const over = p === ucis.length && !!main.result;
    // during a game the engine's move stays hidden until asked for
    if (!over && (!live || s.showBest === p)) next = bestMoves(ucis.slice(0, p), a.best[p], a.evals[p], a.alts[p]);
    if (coach.better) better = arrowAt(ucis.slice(0, p - 1), a.best[p - 1], 'better');
    if (known) badge = { sq: main.moves[p - 1].to, kind };
  }
  const jump = live ? browseTo : replayJump;
  return {
    live, ply: p, sans: main.moves.map((m) => localSan(m.san)), firstNo: +fen.split(' ')[5] || 1, wf,
    opening: openingLine(v ? s.game.ucis() : ucis.slice(0, p), !live || !!s.game.result),
    evals: a.evals, review: a.review, progress: a.evals.filter((x) => x != null).length / a.evals.length,
    by: a.alts.some(Boolean) ? 'Stockfish 19' : null, names: [d.white, d.black], eval: evalNow, coach, next, arrows: [better, ...next.map((x) => x.arrow)].filter(Boolean), badge,
    onTry: live ? null : (uci) => { if (canMove()) explore(uci); },
    arrowStyle: settings.arrows, onArrowStyle: (kind) => {
      const k = ARROW_STYLES.indexOf(settings.arrows[kind]);
      settings.arrows = { ...settings.arrows, [kind]: ARROW_STYLES[(k + 1) % ARROW_STYLES.length] };
      saveSettings(settings);
      showAnaHud();
    },
    tip: !live && !v && s.retry == null ? t('tryHint') : null,
    onJump: jump,
    // one move back or on; in a variation back through its own moves
    onPrevMove: (v ? s.game.moves.length : p) > 0 ? () => (live ? browseTo(p - 1) : replayStep(-1)) : null,
    onNextMove: !v && p < ucis.length ? () => (live ? browseTo(p + 1) : replayStep(1)) : null,
    onRetry: !live && ERRORS.includes(coach.kind) ? retry : null,
    onSolution: s.training ? (!s.training.solved && !s.training.peeked ? showSolution : null) : coach.kind === 'retry' ? () => replayJump(p + 1) : null,
    onBackToGame: v && !s.training ? () => replayJump(v.base) : null,
    training: s.training && trainingView(s),
    // a finished game's review opens on the report; going through the moves shows them
    tab: live || s.training ? 'moves' : s.anaTab ?? 'report',
    onTab: live || s.training ? null : (k) => { s.anaTab = k; showReplayHud(); },
    onShowBest: live && assist().allowHints && !next.length && a.best[p] && !(p === ucis.length && main.result) ? () => { s.showBest = p; showAnaHud(); } : null,
    onClose: live ? toggleLiveAnalysis : null,
  };
}

// by layout, not on screen: the panel may still be sliding in
const panelInset = () => { const el = document.querySelector('.analysis:not(.leave)'); return el ? Math.round(innerWidth - el.offsetLeft) : 0; };
window.addEventListener('resize', () => { if (S?.mode === 'replay' || S?.anaOpen) stage.setInset(panelInset()); else if (living) stage.setInset(menuInset()); });

function showReplayHud() {
  const view = S.anaView = analysisView();
  ui.showHud({
    onMenu: closeReplay, onSheet: openReader, onView: () => lookFromSeat(), onPhoto: S.training ? null : openPhoto, showResign: false, analysis: view,
    training: view.training, pen: penHud(),
    replay: !S.training && {
      ply: S.vari ? S.vari.base : S.game.moves.length, total: S.full.moves.length, playing: !!autoplay,
      onFirst: () => replayJump(0), onPrev: () => replayStep(-1), onNext: () => replayStep(1),
      onLast: () => replayJump(S.full.moves.length), onClose: closeReplay,
      onToggle: () => {
        if (autoplay) stopAutoplay();
        else {
          if (S.vari) replayJump(S.vari.base);
          if (S.game.moves.length >= S.full.moves.length) replayJump(0);
          autoplay = setInterval(() => { if (!S || S.mode !== 'replay' || S.game.moves.length >= S.full.moves.length) { stopAutoplay(); if (S?.mode === 'replay') showReplayHud(); } else replayStep(1); }, 1300);
        }
        showReplayHud();
      },
    },
  });
  stage.setInset(panelInset());
}

// One move on or back, from where the board is heading (a variation steps back through its own moves).
function replayStep(d) {
  if (!S || S.mode !== 'replay' || (S.busy && !walking)) return;
  const s = S, line = walking ? walking.goal : s.game.ucis(), n = line.length;
  s.anaTab = 'moves';
  if (d > 0 && !s.vari && n < s.full.moves.length) { s.retry = null; return replayWalk(s.entry.moves.slice(0, n + 1)); }
  if (d < 0 && n) {
    if (s.vari && n - 1 <= s.vari.base) s.vari = null;
    if (!s.vari && s.retry !== n - 1) s.retry = null;
    return replayWalk(line.slice(0, -1));
  }
}

function replayJump(n) {
  if (!S || S.mode !== 'replay' || (S.busy && !walking)) return;
  S.anaTab = 'moves';
  S.vari = null;
  S.retry = null;
  return replayWalk(S.entry.moves.slice(0, n));
}

async function replayWalk(goal) {
  const s = S;
  await walk(s.game, goal);
  if (S !== s || walking) return;
  drawSheet();
  showReplayHud();
  refresh();
}

// A move the player makes in a review: the game's own next move just steps on; any other starts (or extends) a
// variation, which the engine scores so the move can be judged.
async function explore(uci) {
  const s = S;
  s.selected = -1; s.hover = -1;
  s.anaTab = 'moves';
  if (!s.vari && s.retry == null && s.full.moves[s.game.moves.length]?.uci === uci) return replayStep(1);
  s.vari ??= { base: s.game.moves.length, evals: [], best: [], alts: [] };
  s.busy = true;
  const rec = s.game.play(uci);
  stage.setMarks(lastMarks(rec));
  clearNotes();
  await stage.animateMove(rec, { fast: true });
  if (S !== s) return;
  if (rec.rook) sound.castle(); else if (rec.captured) sound.capture(); else sound.move();
  s.busy = false;
  if (s.training) drawSheet(); // the try is written down
  showReplayHud();
  refresh();
  const i = s.game.moves.length - s.vari.base, ucis = s.game.ucis();
  tryJob?.cancel();
  let r;
  tryJob = analyseGame({ startFen: s.entry.startFen, ucis, plies: [ucis.length] }, (_, ...got) => { r = got; });
  if (!(await tryJob.done) || S !== s || !s.vari || s.game.ucis().join() !== ucis.join()) return; // moved on meanwhile
  [s.vari.evals[i], s.vari.best[i], s.vari.alts[i]] = r;
  if (s.training && i === 1) checkPuzzle(s);
  showReplayHud();
  refresh();
}

// After a mistake: back to the position before it, to look for a better move there (no arrows meanwhile). After a
// poor try in a variation: take that try back.
function retry() {
  const s = S;
  if (s.busy) return;
  if (s.vari) {
    const first = s.game.moves.length - s.vari.base === 1;
    replayStep(-1);
    if (first) s.retry = s.game.moves.length;
  } else {
    const p = s.game.moves.length - 1;
    replayJump(p);
    s.retry = p;
  }
  showReplayHud();
  refresh();
}

// a game replayed from a book goes back to that book, open on the reading table (the menu waits behind the library)
function closeReplay() {
  stopAutoplay();
  const book = S?.entry.book;
  if (book) backToBook(book); else goMainMenu();
}

// ---------- training ----------
// Positions from the player's own games where they went wrong, to find a better move: the review's retry. They come
// six to a worksheet; a puzzle opens with the others of its sheet to go on to. A first try the review calls best or
// good solves the puzzle (unless the solution was shown first).
const SHEET = 6;
const DUE_AFTER = 3 * 864e5; // a puzzle solved with help comes back three days later, to be solved alone
// the sheet last looked at in the folder (at first the earliest with an open puzzle) and in the cabinet, where the
// sheets solved alone throughout lie and those put there by hand; whether the cabinet is open, and whether the sheets
// were opened from the archive (which Back returns to)
let sheetAt = null, cabinetAt = null, cabinet = false, fromArchive = false;
// every puzzle, numbered as on the sheets
function trainingList() {
  const all = puzzles(loadArchive(), loadQuiz());
  all.forEach((p, i) => { p.no = i + 1; });
  return all;
}
// the puzzles on their sheets; done: solved alone throughout, stored: in the cabinet (done, or put there by hand)
function trainingSheets() {
  const all = trainingList(), solved = loadSolved(), filed = loadFiled();
  const sheets = Array.from({ length: Math.ceil(all.length / SHEET) }, (_, k) => all.slice(k * SHEET, k * SHEET + SHEET));
  const done = (s) => s.length === SHEET && s.every((p) => solved[p.key] && !solved[p.key].help);
  return { all, solved, filed, sheets, done, stored: (s) => done(s) || s.every((p) => filed[p.key]) };
}
function showTraining(back) {
  const { all, solved, filed, sheets, done, stored } = trainingSheets();
  const due = (p) => !!solved[p.key]?.help && Date.now() - solved[p.key].at >= DUE_AFTER;
  const open = (p) => !solved[p.key] || due(p);
  const shown = sheets.map((_, k) => k).filter((k) => stored(sheets[k]) === cabinet);
  if (cabinet && !shown.length) { cabinet = false; return showTraining(back); } // the last one taken out
  let at = cabinet ? cabinetAt : sheetAt;
  if (!shown.includes(at)) at = shown.find((k) => sheets[k].some(open)) ?? shown[0] ?? 0;
  const go = (k) => { if (cabinet) cabinetAt = k; else sheetAt = k; };
  go(at);
  const sheet = shown.includes(at) ? sheets[at] : [], days = sheet.map((p) => p.created), pos = shown.indexOf(at);
  const next = cabinet ? null : [...shown.slice(pos), ...shown.slice(0, pos)].flatMap((k) => sheets[k]).find(open); // from this sheet on
  const stop = () => { batch?.cancel(); batch = null; };
  const play = (k, i) => { stop(); go(k); openPuzzle(sheets[k], i); };
  const neighbour = () => shown[pos + 1] ?? shown[pos - 1] ?? null; // shown once this sheet has gone to the other side
  const rep = Object.values(loadRepertoire()), dueNow = drillList();
  ui.showTraining({
    repertoire: {
      n: rep.length, due: dueNow.length,
      next: rep.length && !dueNow.length ? new Intl.RelativeTimeFormat(getLang(), { numeric: 'auto' }).format(Math.max(1, Math.round((Math.min(...rep.map((x) => x.due)) - Date.now()) / 864e5)), 'day') : null,
      onDrill: rep.length ? () => { stop(); openDrill(dueNow.length ? dueNow : drillList(true), 0, !dueNow.length); } : null, // none due: practice, the dates stay
      onLexicon: () => { stop(); openLibrary('openings'); },
    },
    cabinet, archive: fromArchive, page: at, sheets: shown.map((k) => ({ k, n: sheets[k].filter((p) => !open(p)).length, size: sheets[k].length })),
    stored: sheets.filter(stored).length, filed: sheet.length > 0 && !done(sheet),
    total: all.length, solved: all.filter((p) => solved[p.key]).length, helped: all.filter((p) => solved[p.key]?.help).length, due: all.filter(due).length,
    items: sheet.map((p, i) => ({ no: p.no, fen: p.fen, white: p.white, stars: p.stars, sign: p.sign, solved: !open(p), help: !!solved[p.key]?.help, due: due(p), onOpen: () => play(at, i) })),
    quiz: sheet.some((p) => p.sol), dates: sheet.length ? new Intl.DateTimeFormat(getLang(), { day: 'numeric', month: 'long', year: 'numeric' }).formatRange(Math.min(...days), Math.max(...days)).replace(/\s*[–—]\s*/g, '-') : null, // a plain hyphen, as written by hand
    unanalysed: loadArchive().filter(unreviewed(TRAIN_MODES)).length, progress: batch && [batch.done, batch.total],
    onPage: (k) => { go(k); sound.page(); showTraining(back); },
    onNext: next ? () => play(Math.floor((next.no - 1) / SHEET), (next.no - 1) % SHEET) : null,
    // a sheet put away by hand, or taken out again (one solved alone throughout stays in the cabinet)
    onFile: !cabinet && sheet.length ? () => { saveFiled({ ...filed, ...Object.fromEntries(sheet.map((p) => [p.key, Date.now()])) }); go(neighbour()); showTraining(back); } : null,
    onRestore: cabinet && sheet.length && !done(sheet) ? () => { const f = { ...filed }; for (const p of sheet) delete f[p.key]; saveFiled(f); go(neighbour()); showTraining(back); } : null,
    onCabinet: (on) => { cabinet = on; sound.page(); showTraining(back); },
    onAnalyse: () => { batch = analyseMissing((finished) => { if (finished) batch = null; showTraining(back); }, TRAIN_MODES); if (!batch.total) batch = null; showTraining(back); },
    onStop: () => { stop(); showTraining(back); },
    onBack: () => { stop(); if (cabinet && !fromArchive) { cabinet = false; showTraining(back); } else back(); },
  });
}
const TRAIN_MODES = ['ai', 'pvp', 'online'];

// a quiz task (sol) is set up as a game of its own, opened from the book (book) or the sheet
function openPuzzle(list, i) {
  const p = list[i], entry = p?.sol ? { id: p.key, mode: 'quiz', startFen: p.fen, moves: [], result: null, created: p.created, book: p.book } : p && loadArchive().find((e) => e.id === p.id);
  if (!entry) return list.length > 1 && p ? openPuzzle(list.filter((x) => x !== p), Math.min(i, list.length - 2)) : endTraining();
  openReplay(entry, { list, i, color: p.white ? WHITE : BLACK, solved: false, peeked: false });
}
function endTraining() { const book = S?.entry.book; closeReplay(); fromArchive = false; if (!book) showTraining(showTrainingMenu); }

function checkPuzzle(s) {
  const tr = s.training, p = tr.list[tr.i], v = s.vari;
  if (tr.peeked || tr.solved || v.base !== p.ply) return;
  const uci = s.game.moves[v.base].uci;
  // a quiz wants its own solutions: up a rook, any move keeps the win, but the question asks for the mate
  if (p.sol ? !p.sol.includes(uci) : uci !== s.ana.best[v.base] && judge(s.ana.evals[v.base], v.evals[1], p.white)) return;
  tr.solved = true;
  saveSolved({ ...loadSolved(), [p.key]: Date.now() });
  const first = tr.tries.at(-1)?.find((e) => !e.struck && e.j === 0);
  if (first) first.ok = true; // the solving move is never crossed out
  drawSheet(); // the stamp
}

// ---------- the opening trainer ----------
// Openings put into the repertoire from the lexicon (to play with white or with black) are asked move by move, the
// other side's moves played from the book. A new line is shown first, its moves marked, and asked right after. Played
// through without a mistake or a hint it comes back later each time (a day, three, a week, two, a month, two); a
// mistake brings it back tomorrow, as a puzzle solved with help comes back in the training.
const DRILL_DAYS = [0, 1, 3, 7, 14, 30, 60];
async function toggleRepertoire(ucis, color) {
  const r = loadRepertoire(), key = `${color}:${ucis.join(' ')}`;
  if (r[key]) delete r[key];
  else {
    await loadOpenings();
    const op = openingOf(START_FEN, ucis);
    r[key] = { key, color, ucis, eco: op?.eco ?? '', name: op?.name ?? '', box: -1, due: Date.now() };
  }
  saveRepertoire(r);
}
// from the lexicon: the line into the repertoire (unless it is in it) and asked at once; one not due yet only as practice
async function drillFromBook(ucis, color) {
  const l = lib, key = `${color}:${ucis.join(' ')}`;
  if (!l?.view || l.busy) return;
  const book = l.view.id;
  l.busy = true; // one click: a second one would take the line out again
  if (!loadRepertoire()[key]) await toggleRepertoire(ucis, color);
  const x = loadRepertoire()[key];
  bookToBoard(() => openDrill([x], 0, x.box >= 0 && x.due > Date.now(), book));
}
// the lines due now, the longest waiting first (all: every line, the soonest due first)
const drillList = (all = false) => Object.values(loadRepertoire()).filter((x) => all || x.due <= Date.now()).sort((a, b) => a.due - b.due);
// practice: asked again at once, the line's next date stays as it is
// (book: the lexicon it was started from, to go back to it)
function openDrill(list, i, practice = false, book = null) {
  const x = list[i], now = Date.now();
  if (!x) return endDrill();
  openSession({ id: 'drill', mode: 'drill', level: null, human: x.color === 'black' ? BLACK : WHITE, startFen: START_FEN, moves: [], result: null, reason: null,
    clock: null, timeLog: null, created: now, updated: now, setup: { start: 'standard', book: book ?? false }, drill: { line: x, note: `${x.eco} ${x.name}`, list, i, mistakes: 0, learn: x.box < 0 && !practice, practice } });
}
function endDrill() { goMainMenu(); fromArchive = false; showTraining(showTrainingMenu); }
const markNext = (s) => { const m = s.game.pos.moveFromUci(s.drill.task ? s.game.solve()[0] : s.drill.line.ucis[s.game.moves.length]); s.hint = { from: mFrom(m), to: markSq(m, s.game.movesFrom(mFrom(m))) }; refresh(); updateStatus(); };
// after every move: the book plays the other side's, a new line marks the player's, the end of the line ends it
async function drillStep() {
  const s = S, n = s.game.moves.length, line = s.drill.line.ucis;
  if (n >= line.length) return finishDrill();
  if (s.game.turn === s.human) { if (s.drill.learn) markNext(s); return; }
  await sleep(s.drill.tactic && !n ? 1100 : 450); // a puzzle's position is looked at first
  await whenResumed(s);
  if (S === s && s.game.moves.length === n) await commitMove(line[n]);
}
// the player's move: the line's own, or a mistake (and the line's move marked, to be played now)
function drillOk(uci) {
  if (S.drill.task) return taskOk(uci);
  const s = S, m = s.game.pos.moveFromUci(s.drill.line.ucis[s.game.moves.length]);
  if (uci === toUci(m) || (s.drill.tactic && mates(uci))) return true;
  s.drill.mistakes++;
  if (s.drill.tactic) { ui.toast(t('tac_wrong')); sound.illegal(); return false; } // to be found, not shown: the hint does that
  ui.toast(t('dr_wrong', { move: `${moveLabel(s.game.moves.length)} ${localSan(s.game.pos.san(m, s.game.legalMoves()))}` }), 3500);
  sound.illegal();
  markNext(s);
  return false;
}
// in a puzzle any mate will do, not only the one of the solution
const mates = (uci) => new Game(S.game.pos.fen(), [uci]).result?.reason === 'checkmate';
function finishDrill() {
  if (S.drill.tactic) return finishTactic();
  const s = S, d = s.drill, r = loadRepertoire(), x = r[d.line.key] ?? d.line, clean = !d.learn && !d.mistakes;
  d.done = d.learn ? t('dr_learnt') : d.mistakes ? t('dr_mistakes', { n: d.mistakes }) : t('dr_clean');
  s.busy = true; // the line is through: no more moves, hints or looking back
  updateStatus();
  const days = d.practice ? null : d.learn ? 0 : clean ? DRILL_DAYS[Math.min(DRILL_DAYS.length - 1, Math.max(0, x.box) + 1)] : 1;
  if (days != null && r[x.key]) {
    r[x.key] = { ...x, box: d.learn ? 0 : clean ? Math.min(DRILL_DAYS.length - 1, Math.max(0, x.box) + 1) : 0, due: Date.now() + days * 864e5 };
    saveRepertoire(r);
  }
  const next = d.practice ? d.list.slice(d.i + 1) : drillList();
  const when = days == null ? null : new Intl.RelativeTimeFormat(getLang(), { numeric: 'auto' }).format(days, 'day');
  setTimeout(() => {
    if (S !== s) return;
    ui.showDrillDone({
      ok: clean || d.learn, title: d.done,
      subtitle: [`${x.eco} ${x.name}`, when && t('dr_back', { d: when })].filter(Boolean).join(' · '),
      onNext: next.length ? () => openDrill(next, 0, d.practice, bookOf(s)) : null, onAgain: () => openDrill([x], 0, !d.learn, bookOf(s)),
      toBook: !!bookOf(s), onBack: bookOf(s) ? () => backToBook(bookOf(s)) : endDrill, onClose: () => ui.closePanel(),
    });
  }, 500);
}

// ---------- tactics puzzles ----------
// They run like a line of the opening trainer, whose moves are the solution. The first try counts for the puzzle rating,
// a puzzle seen before is practice.
const today = () => dayKey(Date.now()), yesterday = () => dayKey(new Date().setHours(12) - 864e5); // from noon: the days the clocks change are 23 and 25 hours long
const tacticsMenu = () => { goMainMenu(); showTrainingMenu(); };
async function openTactic(p = null, back = tacticsMenu) {
  const { rating, seen } = loadTactic(), puzzle = p ?? nextPuzzle(await loadTactics(), rating, seen), now = Date.now();
  if (!puzzle) return ui.toast(t('tac_none'));
  const white = puzzle.fen.split(' ')[1] === 'b'; // the first move is the opponent's
  openSession({ id: 'drill', mode: 'drill', level: null, human: white ? WHITE : BLACK, startFen: puzzle.fen, moves: [], result: null, reason: null,
    clock: null, timeLog: null, created: now, updated: now, setup: { start: 'custom', assist: { ...settings.setup.assist, showMoves: true, liveAnalysis: false } },
    drill: { tactic: puzzle, line: puzzle, note: `${t(white ? 'whiteToMove' : 'blackToMove')} · ${t('ratingN', { r: rating })}`, mistakes: 0, back } });
}
async function openDaily() {
  const list = await loadTactics();
  if (list.length) openTactic(dailyPuzzle(list, today()), goMainMenu); else ui.toast(t('tac_none'));
}
function dailyInfo() {
  const { day, streak } = loadTactic(), on = day === today(), row = streak > 1 && (on || day === yesterday()) && t('dailyStreak', { n: streak });
  return [t(on ? 'solved' : 'dailyOpen'), row].filter(Boolean).join(' · ');
}
async function finishTactic() {
  const s = S, d = s.drill, p = d.tactic, st = loadTactic(), rated = !st.seen.includes(p.id), before = st.rating;
  d.done = t(d.mistakes ? 'tac_late' : 'solved');
  s.busy = true;
  if (rated) { st.rating = ratePuzzle(before, st.seen.length, p.rating, !d.mistakes); st.seen.push(p.id); }
  if (p.id === dailyPuzzle(await loadTactics(), today()).id && st.day !== today()) { st.streak = st.day === yesterday() ? st.streak + 1 : 1; st.day = today(); }
  saveTactic(st);
  if (S !== s) return;
  if (!d.mistakes) sound.promote();
  const diff = st.rating - before;
  d.note = [rated ? `${t('ratingN', { r: st.rating })} (${diff < 0 ? '−' : '+'}${Math.abs(diff)})` : t('ratingN', { r: st.rating }), t('tac_puzzle', { r: p.rating })].join(' · ');
  updateStatus();
  setTimeout(() => {
    if (S === s) ui.showDrillDone({
      ok: !d.mistakes, title: d.done, subtitle: d.note, labels: ['nextPuzzle', d.back === goMainMenu ? 'mainMenu' : 'training'],
      onNext: () => openTactic(), onAgain: () => openTactic(p, d.back), onBack: () => d.back(), onClose: () => ui.closePanel(),
    });
  }, 700);
}

// ---------- the chess school ----------
// A lesson (school.js) runs like a line of the opening trainer, one task after the other. A move that misses the task is
// not played; what a lesson took more than needed (moves, wrong tries, hints) costs it stars, and its best is kept.
const PIECE_LESSONS = ['pawn', 'knight', 'bishop', 'rook', 'queen', 'king'];
const lessonTitle = (l) => t(PIECE_LESSONS.includes(l.id) ? `pc_${PIECE_LESSONS.indexOf(l.id) + 1}` : 'sc_' + l.id);
const starsOf = (n) => '★'.repeat(n) + '☆'.repeat(3 - n);
const schoolMenu = () => { goMainMenu(); showSchool(); };
function showSchool() {
  liveBoard();
  const done = loadSchool();
  ui.showMenu(t('school'), LESSONS.map((l, i) => [lessonTitle(l), () => openLesson(i), starsOf(done[l.id] ?? 0)]), showTrainingMenu);
}
function openLesson(i, k = 0, extra = 0) {
  const task = new Task(LESSONS[i], k), now = Date.now();
  openSession({ id: 'drill', mode: 'drill', level: null, human: WHITE, startFen: task.startFen, moves: [], result: null, reason: null, clock: null, timeLog: null, created: now, updated: now,
    setup: { start: 'custom', assist: { ...settings.setup.assist, showMoves: true, liveAnalysis: false } },
    drill: { task, i, k, extra, mistakes: 0, note: lessonTitle(LESSONS[i]) } });
}
function lessonHud() {
  const { i, k } = S.drill, l = LESSONS[i];
  return { text: t('sch_' + l.id), n: k + 1, m: l.tasks.length, onBook: () => headingPage(...l.book).then(openPage), onEnd: schoolMenu };
}
function taskOk(uci) {
  if (S.game.right(uci)) return true;
  S.drill.mistakes++;
  ui.toast(t(new Game(S.game.pos.fen(), [uci]).result?.reason === 'stalemate' ? 'sc_patt' : 'tac_wrong'));
  sound.illegal();
  return false;
}
async function lessonStep() {
  const s = S, { i, k, extra, mistakes } = s.drill, g = s.game, l = LESSONS[i], last = g.moves.at(-1);
  if (g.before && !last) {
    await sleep(1100);
    await whenResumed(s);
    if (S === s) commitMove(g.before);
    return;
  }
  if (g.stars.length && last && (last.piece & 7) === PAWN && !(g.solve()?.length <= g.par)) { // it ran past a star: only a new queen could still fetch it
    s.busy = true;
    ui.toast(t('sc_stuck'));
    await sleep(1400);
    if (S === s) openLesson(i, k, extra + mistakes + 1);
    return;
  }
  if (!g.solved()) return;
  s.busy = true;
  sound.promote();
  await sleep(1000);
  if (S !== s) return;
  const more = extra + mistakes + (g.many ? g.moves.length - g.par : 0);
  if (k + 1 < l.tasks.length) return openLesson(i, k + 1, more);
  const stars = more ? (more < 4 ? 2 : 1) : 3, done = loadSchool();
  ui.updateHud({ lesson: null });
  saveSchool({ ...done, [l.id]: Math.max(stars, done[l.id] ?? 0) });
  ui.showDrillDone({
    ok: true, title: t('sc_done'), subtitle: `${lessonTitle(l)} · ${starsOf(stars)}`, labels: ['sc_next', 'school'],
    onNext: LESSONS[i + 1] && (() => openLesson(i + 1)), onAgain: () => openLesson(i), onBack: schoolMenu, onClose: schoolMenu,
  });
}

// ---------- coordinate training ----------
// A minute to click the squares named, on an empty board; the voice says them too. The best result for each side is kept.
let coords = null; // { side, sq, right, wrong, end, timer }
const COORDS_MS = 60000;
const coordsMenu = () => { goMainMenu(); showCoords(); };
function showCoords() {
  liveBoard();
  const best = loadCoords();
  ui.showMenu(t('coords'), ['white', 'black', 'random'].map((side) => [t(side), () => startCoords(side), t('coordsBest', { n: best[side] ?? 0 })]), showTrainingMenu);
}
async function startCoords(side) {
  const color = side === 'black' || (side === 'random' && Math.random() < 0.5) ? BLACK : WHITE;
  const c = coords = { side, sq: -1, right: 0, wrong: 0 };
  stopLiving();
  ui.closePanel();
  applyControls();
  stage.orbiting = false;
  stage.setPosition(new Int8Array(128));
  stage.setMarks([]);
  stage.setInset(0);
  clock3d.visible = true;
  clock3d.update([COORDS_MS, COORDS_MS], -1);
  const labels = () => {
    stage.labels.visible = settings.coordLabels;
    stage.invalidate();
    ui.showHud({
      onMenu: coordsMenu, onView: () => stage.setView(color),
      peek: { on: settings.coordLabels, label: t('coordLabels'), onToggle: () => { settings.coordLabels = !settings.coordLabels; saveSettings(settings); labels(); } },
    });
  };
  labels();
  ui.setStatus({ text: t('coords') });
  ui.toast(t('coordsHelp'), 5000);
  await Promise.all([stage.setView(color, true), voice.load()]);
  if (coords !== c) return;
  c.end = performance.now() + COORDS_MS;
  c.timer = setInterval(coordsTick, 100);
  nextCoord();
}
function nextCoord() {
  const last = coords.sq;
  while (coords.sq === last) coords.sq = Math.floor(Math.random() * 8) * 16 + Math.floor(Math.random() * 8);
  voice.hush();
  voice.say(sqName(coords.sq));
  coordsTick();
}
function coordsTick() {
  const left = Math.max(0, coords.end - performance.now());
  clock3d.update([left, left], left ? 0 : -1);
  ui.setStatus({ kind: 'coords', text: sqName(coords.sq), note: `${t('coordsHits', { n: coords.right })} · ${formatTime(left)}` });
  if (left) return;
  const { side, right, wrong } = endCoords(), best = loadCoords(), record = right > (best[side] ?? 0);
  if (record) saveCoords({ ...best, [side]: right });
  sound.end();
  ui.showDrillDone({
    ok: record, title: t('coordsHits', { n: right }), labels: [null, 'training'],
    subtitle: [record ? t('coordsNew') : t('coordsBest', { n: best[side] }), t('dr_mistakes', { n: wrong })].join(' · '),
    onAgain: () => startCoords(side), onBack: tacticsMenu, onClose: coordsMenu,
  });
}
function endCoords() {
  const c = coords;
  if (!c) return null;
  coords = null;
  clearInterval(c.timer);
  voice.hush();
  stage.labels.visible = true;
  stage.setMarks([]);
  canvas.dataset.cursor = '';
  return c;
}
function coordsPress(e) {
  const sq = e.button === 0 && coords.end ? stage.pickBoard(e.clientX, e.clientY)?.sq ?? -1 : -1;
  if (sq < 0) return;
  const right = sq === coords.sq;
  stage.setMarks([{ sq, kind: right ? 'right' : 'wrong' }]);
  clearTimeout(coords.flash);
  coords.flash = setTimeout(() => { if (coords) stage.setMarks([]); }, 350);
  if (right) { coords.right++; sound.move(); nextCoord(); } else { coords.wrong++; sound.illegal(); }
}

// ---------- the training sheet on the clipboard ----------
// The puzzle's position, and under it every move tried from there: a line to each try (a long one runs on), the moves
// taken back crossed out. A full sheet is crumpled up; the fresh one goes on with the try in hand.
const TRY_PLIES = 6; // moves to a line
function puzzleSheet(s) {
  const tr = s.training, p = tr.list[tr.i], v = trainingView(s);
  logTries(tr.tries, s.vari?.base === p.ply ? s.game.moves.slice(p.ply).map((m) => m.san) : []);
  const rows = tr.tries.flatMap((line, k) => Array.from({ length: Math.ceil(line.length / TRY_PLIES) }, (_, a) => ({ k, entries: line.slice(a * TRY_PLIES, (a + 1) * TRY_PLIES) })));
  if (rows.length > tr.row0 + TRY_ROWS) {
    const own = rows.filter((r) => r.k === rows.at(-1).k).length;
    tr.row0 = own <= TRY_ROWS ? rows.length - own : rows.length - 1;
    tr.sheet++;
  }
  return {
    puzzle: true, key: p.key, no: p.no, white: p.white, board: tr.board, sheet: tr.sheet, played: v.played, ask: v.ask, info: v.info,
    stamp: tr.solved ? t(tr.help ? 'withHelp' : 'solved') : '',
    rows: rows.slice(tr.row0, tr.row0 + TRY_ROWS).map((r) => ({
      entries: r.entries.map((e, i) => {
        const num = moveLabel(p.ply + e.j); // white's moves are numbered, black's only at the start of a line
        return { id: e.id, san: e.san, struck: e.struck, num: num.endsWith('.') || i === 0 ? num : '' };
      }),
    })),
  };
}

// The engine's move at the puzzle, played as a try that no longer counts.
async function showSolution() {
  const s = S, p = s.training.list[s.training.i], best = p.sol?.[0] ?? s.ana.best[p.ply];
  if (!best || s.busy) return;
  const tr = s.training;
  tr.peeked = true;
  // looking up the solution ends the puzzle: it counts as solved with help (a puzzle solved alone before stays so)
  const was = loadSolved()[p.key];
  tr.solved = true; tr.help = !was || !!was.help;
  if (tr.help) saveSolved({ ...loadSolved(), [p.key]: { at: Date.now(), help: true } });
  await replayJump(p.ply); // the walk back has to end before the solution is played
  if (S !== s || s.game.moves.length !== p.ply) return; // the player went elsewhere meanwhile
  s.retry = p.ply;
  await explore(best);
  if (S === s) drawSheet(); // the stamp
}

function trainingView(s) {
  const tr = s.training, p = tr.list[tr.i], e = s.entry;
  return {
    n: tr.i + 1, m: tr.list.length, no: p.no, sheet: Math.ceil(p.no / SHEET), solved: tr.solved, help: tr.help,
    // a quiz: its question and its book in place of the game and what was played in it
    info: p.sol ? p.from : [new Date(e.created).toLocaleDateString(getLang()), e.mode === 'ai' ? t('level', { n: LEVEL_ELO[e.level] }) : t(e.mode === 'online' ? 'online' : 'twoPlayers')].join(' · '),
    played: !p.sol && `${moveLabel(p.ply)} ${localSan(s.full.moves[p.ply].san)}${p.kind === 'blunder' ? '??' : '?'}`, ask: p.ask,
    back: t(p.book ? 'toBook' : 'toSheet'),
    onPrev: tr.i > 0 ? () => openPuzzle(tr.list, tr.i - 1) : null,
    onNext: tr.i + 1 < tr.list.length ? () => openPuzzle(tr.list, tr.i + 1) : null,
    onEnd: endTraining,
  };
}

// ---------- the table: where the clock, the sheet and the extras stand ----------
// layout: { [prop]: [x, z, turn, shown] (the lamp: and lit) }, missing props stand where LAYOUT puts them
const decor = { cup: makeCup(stage), books: makeBook(stage), cert: makeFrame(stage), lamp: makeLamp(stage, true) };
titleBooks();
const PROPS = { clock: clock3d.group, sheet: sheet.group, ...decor };
const LAYOUT = { clock: [7.7, 0, 0, true], sheet: [-7.65, 0, 0, true], cup: [7.9, 3.4, 0.5, false], books: [-8.6, -4.6, 0.25, false], cert: [8.6, -4.9, -0.3, false], lamp: [8.1, -2.4, 0.75, false, true] };
const HALF = { clock: [1.2, 0.62], sheet: [1.27, 1.95], cup: [1.15], books: [1.2, 1.8], cert: [1.3, 0.75], lamp: [1.0] }; // footprint half sizes (one: round)
// the quill's inkwell stands beyond the clipboard's top edge: the sheet takes more room, and must still fit where it is
function fitSheet() {
  HALF.sheet[1] = settings.pen === 'quill' ? 2.62 : 1.95;
  const [x, z, r] = layoutOf('sheet'), [cx, cz] = clampProp('sheet', x, z, r);
  if (cx !== x || cz !== z) { setLayout('sheet', { 0: cx, 1: cz }); applyLayout(); }
}
const layoutOf = (k) => settings.layout?.[k] ?? LAYOUT[k];
let arranging = null; // { back, pos, target, orbit, clock, sheet, drag }
for (const g of Object.values(decor)) { g.visible = false; stage.scene.add(g); }

function applyLayout() {
  for (const [k, g] of Object.entries(PROPS)) {
    const [x, z, r] = layoutOf(k);
    g.position.set(x, TABLE_Y, z);
    if (k === 'sheet') sheet.baseRot = r; else g.rotation.y = r;
  }
  sheet.face(arranging ? WHITE : seatColor(), false);
  decor.cert.face(!arranging && seatColor() === BLACK);
  decor.lamp.place();
  showDecor();
}
// the extras stand on the table in games and reviews (the menu shows only the board)
function showDecor() {
  for (const k in decor) decor[k].visible = (!!S || !!arranging) && layoutOf(k)[3];
  decor.lamp.light(decor.lamp.visible && layoutOf('lamp')[4] !== false);
  if (decor.cert.visible) Promise.all([loadOpenings(), bookInfo()]).then(([, info]) => { // the reviews behind some certificates mark the opening's moves
    const m = framed(gameStats(loadArchive(), undefined, playerSide, shelfBooks(info))).cert;
    decor.cert.setCert({ head: t('st_cert'), title: t(m ? 'ms_' + m.key : 'st_certOpen', { book: m?.book }), awarded: t('st_awarded'),
      date: m && new Date(m.entry.created).toLocaleDateString(getLang(), { day: 'numeric', month: 'long', year: 'numeric' }) });
  });
  stage.invalidate();
}
function setLayout(k, patch) {
  settings.layout = { ...settings.layout, [k]: Object.assign([...layoutOf(k)], patch) };
  saveSettings(settings);
}
// the lamp on or off: a click on it, in a game or while arranging (where a drag moves it), or the bar's switch
function switchLamp() {
  setLayout('lamp', { 4: layoutOf('lamp')[4] === false });
  showDecor();
  sound.toggle();
  if (arranging) showArrangeBar();
}

// Keeps a prop on the table and clear of the board and the captured pieces beside it: [x, z].
function clampProp(k, x, z, r) {
  const [hx, hz = hx] = HALF[k], c = Math.abs(Math.cos(r)), sn = Math.abs(Math.sin(r));
  const ex = HALF[k].length > 1 ? c * hx + sn * hz : hx, ez = HALF[k].length > 1 ? sn * hx + c * hz : hx;
  x = Math.max(-11.5 + ex, Math.min(11.5 - ex, x));
  z = Math.max(-7.5 + ez, Math.min(7.5 - ez, z));
  const kx = 6.35 + ex, kz = 4.95 + ez;
  if (Math.abs(x) < kx && Math.abs(z) < kz) {
    if (kx - Math.abs(x) < kz - Math.abs(z)) x = Math.sign(x || 1) * kx; else z = Math.sign(z || 1) * kz;
  }
  return [x, z];
}

// Arranging: the camera looks down on the table; props are dragged around and turned with the wheel.
function arrangeTable(back) {
  closeReader(false);
  ui.closePanel();
  ui.hideHud();
  arranging = { back, pos: stage.camera.position.clone(), target: stage.controls.target.clone(), orbit: stage.orbiting, clock: clock3d.group.visible, sheet: sheet.group.visible };
  stage.orbiting = false;
  stage.controls.enabled = false;
  stage.setInset(0);
  clearNotes();
  clock3d.visible = true;
  sheet.visible = true;
  applyLayout();
  stage.flyTo(new Vector3(0, 21, 11.5), new Vector3(0, TABLE_Y, 0.6));
  showArrangeBar();
}

function showArrangeBar() {
  ui.arrangeBar({
    items: Object.keys(decor).map((k) => ({ key: k, label: t('decor_' + k), on: layoutOf(k)[3] })),
    light: layoutOf('lamp')[3] ? { on: layoutOf('lamp')[4] !== false, onToggle: switchLamp } : null,
    onToggle: (k) => { setLayout(k, { 3: !layoutOf(k)[3] }); showDecor(); showArrangeBar(); },
    onReset: () => { delete settings.layout; saveSettings(settings); applyLayout(); showArrangeBar(); },
    onDone: endArrange,
  });
}

function endArrange() {
  const a = arranging;
  if (!a) return;
  arranging = null;
  ui.arrangeBar(null);
  canvas.dataset.cursor = '';
  clock3d.visible = a.clock;
  sheet.visible = a.sheet;
  applyLayout();
  stage.flyTo(a.pos, a.target).then(() => { applyControls(); orbit(a.orbit); });
  if (S) { if (S.mode === 'replay') showReplayHud(); else showGameHud(); refresh(); }
  a.back();
}

const propAt = (x, y) => {
  const meshes = [];
  for (const [k, g] of Object.entries(PROPS)) if (g.visible) g.traverse((m) => { if (m.isMesh) { m.userData.prop = k; meshes.push(m); } });
  return stage.hit(x, y, meshes)?.userData.prop ?? null;
};

function arrangeDown(e) {
  const k = e.button === 0 ? propAt(e.clientX, e.clientY) : null, p = k && stage.pickBoard(e.clientX, e.clientY, TABLE_Y);
  if (!p) return;
  const [x, z] = layoutOf(k);
  arranging.drag = { k, dx: x - p.x, dz: z - p.z };
  canvas.setPointerCapture(e.pointerId);
  canvas.dataset.cursor = 'grabbing';
}

function arrangeMove(e) {
  const d = arranging.drag;
  if (!d) { canvas.dataset.cursor = propAt(e.clientX, e.clientY) ? 'grab' : ''; return; }
  const p = stage.pickBoard(e.clientX, e.clientY, TABLE_Y);
  if (!p) return;
  [d.x, d.z] = clampProp(d.k, p.x + d.dx, p.z + d.dz, layoutOf(d.k)[2]);
  PROPS[d.k].position.set(d.x, TABLE_Y, d.z);
  if (d.k === 'lamp') decor.lamp.place();
  stage.invalidate();
}

function arrangeUp() {
  const d = arranging.drag;
  arranging.drag = null;
  canvas.dataset.cursor = 'grab';
  if (d.x == null) { if (d.k === 'lamp') switchLamp(); return; } // clicked, not moved
  setLayout(d.k, { 0: d.x, 1: d.z });
  sound.prop(d.k);
}

function arrangeTurn(e) {
  const k = !arranging.drag && propAt(e.clientX, e.clientY);
  if (!k || e.timeStamp - (arranging.wheel || 0) < 120 || Math.abs(e.deltaY) < 2) return;
  arranging.wheel = e.timeStamp;
  const [x, z, r] = layoutOf(k), nr = r + Math.sign(e.deltaY) * Math.PI / 12;
  setLayout(k, { 0: clampProp(k, x, z, nr)[0], 1: clampProp(k, x, z, nr)[1], 2: nr });
  applyLayout();
}

// ---------- input ----------
let drag = null;
// While the pen at the top right is on, a drag on the board draws an arrow from square to square instead of turning the
// view, and a right click circles a square; a left click plays as always. In the colour and style chosen beside the pen,
// with Shift red, with Ctrl blue. The same again takes it away, a left click on the board takes all, and so does a move.
// pen: the one being drawn ({ from, to, color, style, button, down: the press }); S.drawn: those on the position S.drawnAt.
function draw({ from, to, color, style }) {
  const list = S.drawn ?? [], i = list.findIndex((d) => d.from === from && d.to === to), p = { from, to, color, style };
  if (i < 0) list.push(p); else if (list[i].color === color && list[i].style === style) list.splice(i, 1); else list[i] = p;
  S.drawn = list;
  S.drawnAt = (S.past || S.game).pos.fen();
}
function penHud() {
  const set = (patch) => { Object.assign(settings, patch); saveSettings(settings); ui.updateHud({ pen: penHud() }); };
  return {
    on: settings.draw, color: settings.ink, style: settings.arrows.own, inks: INK,
    onToggle: () => { set({ draw: !settings.draw }); if (S && !settings.draw) { S.drawn = []; refresh(); } },
    onColor: (ink) => set({ ink }),
    onStyle: (own) => set({ arrows: { ...settings.arrows, own } }),
  };
}
let penHint = false; // said once that the pen is off
canvas.addEventListener('pointerdown', (e) => {
  sound.unlock();
  if (arranging) return arrangeDown(e);
  if (photo) { photo.down = e; return; }
  if (lib) return libraryPointer(e, true);
  if (den) return studyPointer(e, true);
  if (coords) return coordsPress(e);
  if (reading) {
    // click the open page to turn it, the turned pile to turn back; anywhere off the clipboard (or right-click) goes back
    const part = e.button === 0 ? sheet.partAt(e.clientX, e.clientY) : null;
    if (part === 'open') turnSheet(1); else if (part === 'turned') turnSheet(-1); else if (part !== 'clipboard') closeReader();
    return;
  }
  if (S?.promo) { S.promo(e.button === 0 ? stage.promotionAt(e.clientX, e.clientY) : null); return; }
  const sq = S && (e.button === 0 || e.button === 2) ? stage.pickBoard(e.clientX, e.clientY)?.sq ?? -1 : -1;
  if (S && e.button === 2) { S.selected = -1; S.pre = null; }
  if (sq >= 0 && settings.draw) {
    pen = { from: sq, to: sq, color: e.shiftKey ? 'red' : e.ctrlKey ? 'blue' : settings.ink, style: settings.arrows.own, button: e.button, down: e };
    stage.controls.enabled = false;
    canvas.setPointerCapture(e.pointerId);
  } else if (sq >= 0 && e.button === 2 && !penHint) { penHint = true; ui.toast(t('penOff'), 5000); }
  if (pen || e.button === 2) { if (S) refresh(); return; }
  press(e, !S?.blind);
});

// A press on the board or a thing on the table. pull: a piece pressed on can be dragged (not with the pen, which draws then).
function press(e, pull = true) {
  if (S?.past && e.button === 0 && stage.pickBoard(e.clientX, e.clientY)?.sq >= 0) { backToGame(true); return; }
  if (e.button === 0 && S?.drawn?.length && stage.pickBoard(e.clientX, e.clientY)?.sq >= 0) { S.drawn = []; refresh(); }
  if (e.button === 0 && S && stage.hits(e.clientX, e.clientY, sheet.hitTargets)) { openReader(); return; }
  if (e.button === 0 && decor.books.visible && stage.hits(e.clientX, e.clientY, decor.books.hitTargets)) { openLibrary(); return; }
  if (e.button === 0 && decor.lamp.visible && stage.hits(e.clientX, e.clientY, decor.lamp.hitTargets)) { switchLamp(); return; }
  const pre = preTurn();
  if (e.button !== 0 || !(pre || canMove()) || ui.dialogOpen) return;
  const piece = stage.pickPiece(e.clientX, e.clientY);
  const boardSq = stage.pickBoard(e.clientX, e.clientY)?.sq ?? -1;
  const legalTo = (sq) => S.selected >= 0 && goes(S.selected, sq);
  const moveTo = (sq) => {
    if (pre) { S.pre = [...(S.pre ?? []), { from: S.selected, to: sq }]; S.selected = -1; canvas.dataset.cursor = ''; return refresh(); }
    stage.controls.enabled = false;
    tryMove(S.selected, sq).finally(applyControls);
  };
  // priority: move onto the clicked piece (capture, castle onto the own rook, or ahead onto an own piece that may be taken
  // first) > pick up an own piece > move to the clicked square > own piece on that square
  if (piece && legalTo(piece.userData.sq)) return moveTo(piece.userData.sq);
  let sq = piece && mineAt(piece.userData.sq) ? piece.userData.sq : -1;
  if (sq < 0 && legalTo(boardSq)) return moveTo(boardSq);
  if (sq < 0 && mineAt(boardSq)) sq = boardSq;
  if (sq >= 0) {
    // its figure is dragged, unless a move made ahead sent the piece there: then it is picked up by a click alone
    const g = stage.pieces.get(sq), real = g && ownsPiece(g.userData.piece) && !S.pre?.some((p) => p.to === sq);
    const wasSelected = S.selected === sq;
    if (!(real && pull) && wasSelected) { S.selected = -1; refresh(); return; }
    S.selected = sq;
    if (!S.drill) S.hint = null; // the trainer's mark stays until its move is played
    if (!stage.blind) { // the hand would show which piece it holds
      canvas.style.setProperty('--cur-hold', holdCursor((pre ? ahead() : S.game.pos).board[sq]));
      canvas.dataset.cursor = 'hold';
    }
    refresh();
    if (!real || !pull) return;
    stage.controls.enabled = false;
    drag = { g, from: sq, x0: e.clientX, y0: e.clientY, active: false, wasSelected };
    canvas.setPointerCapture(e.pointerId);
    return;
  }
  if (S.blind && boardSq >= 0) { if (S.selected >= 0) voice.say('no'); else sound.illegal(); } // nothing of theirs there, or it cannot go there
  if (S.selected >= 0 || S.pre) { S.selected = -1; S.pre = null; refresh(); } // a click elsewhere takes back the moves made ahead
}

canvas.addEventListener('pointermove', (e) => {
  if (arranging) return arrangeMove(e);
  if (photo) return;
  if (lib) return libraryPointer(e, false);
  if (den) return studyPointer(e, false);
  if (coords) { canvas.dataset.cursor = stage.pickBoard(e.clientX, e.clientY)?.sq >= 0 ? 'pointer' : ''; return; }
  if (pen) {
    if (!(e.buttons & (pen.button || 1))) { pen = null; applyControls(); refresh(); return; } // the button came up where the board did not hear it
    const sq = stage.pickBoard(e.clientX, e.clientY)?.sq ?? -1;
    if (sq >= 0 && sq !== pen.to) { pen.to = sq; refresh(); }
    return;
  }
  if (drag) {
    if (stage.pieces.get(drag.from) !== drag.g) return; // taken by the opponent's move that came in meanwhile
    if (!drag.active && Math.hypot(e.clientX - drag.x0, e.clientY - drag.y0) > 6) drag.active = true;
    if (drag.active) {
      const p = stage.pickBoard(e.clientX, e.clientY, 0.45);
      if (p) {
        stage.dragTo(drag.g, Math.max(-4.6, Math.min(4.6, p.x)), Math.max(-4.6, Math.min(4.6, p.z)));
        const hov = goes(drag.from, p.sq) ? p.sq : -1;
        if (hov !== S.hover) { S.hover = hov; refresh(); }
      }
    }
    return;
  }
  if (S?.promo) {
    const type = stage.promotionAt(e.clientX, e.clientY);
    stage.hoverPromotion(type);
    canvas.dataset.cursor = type ? 'pointer' : '';
    return;
  }
  if (reading) {
    const part = sheet.partAt(e.clientX, e.clientY);
    canvas.dataset.cursor = (part === 'open' && sheet.goal < sheet.pages.length - 1) || part === 'turned' ? 'pointer' : '';
    return;
  }
  if (e.buttons || !S) return;
  // an open hand over a piece that can be picked up, the hand holding the piece picked up (over a square it can go to too)
  const piece = canMove() || preTurn() ? stage.pickPiece(e.clientX, e.clientY) : null, sq = piece?.userData.sq, held = S.selected >= 0;
  canvas.dataset.cursor = piece && mineAt(sq) && sq !== S.selected && !(held && goes(S.selected, sq)) ? 'grab'
    : stage.hits(e.clientX, e.clientY, sheet.hitTargets) ? 'zoom'
    : [decor.books, decor.lamp].some((g) => g.visible && stage.hits(e.clientX, e.clientY, g.hitTargets)) ? 'pointer' : held ? 'hold'
    : settings.draw && stage.pickBoard(e.clientX, e.clientY)?.sq >= 0 ? 'draw' : '';
});

canvas.addEventListener('pointerup', async (e) => {
  if (arranging?.drag) return arrangeUp();
  if (photo) { if (e.button === 0 && photo.down && Math.hypot(e.clientX - photo.down.clientX, e.clientY - photo.down.clientY) < 5) darkroom.focusAt(e.clientX, e.clientY); return; }
  if (pen && e.button === pen.button) {
    const p = pen;
    pen = null;
    applyControls();
    if (!S) return;
    if (p.button === 0 && p.from === p.to) return press(p.down, false);
    draw(p);
    refresh();
    return;
  }
  if (!drag) return;
  const d = drag;
  drag = null;
  S.hover = -1;
  if (stage.pieces.get(d.from) !== d.g) { S.selected = -1; refresh(); } // taken by the opponent's move meanwhile
  else if (d.active) {
    const p = stage.pickBoard(e.clientX, e.clientY, 0.45);
    if (p && goes(d.from, p.sq) && preTurn()) { S.pre = [...(S.pre ?? []), { from: d.from, to: p.sq }]; S.selected = -1; refresh(); await stage.dropBack(d.g); }
    else if (p && goes(d.from, p.sq)) await tryMove(d.from, p.sq);
    else {
      await stage.dropBack(d.g);
      if (p && p.sq !== d.from) sound.illegal();
      refresh();
    }
  } else if (d.wasSelected) { S.selected = -1; refresh(); }
  canvas.dataset.cursor = S?.selected >= 0 ? 'hold' : '';
  applyControls();
});
canvas.addEventListener('contextmenu', (e) => e.preventDefault());
let lastWheel = 0;
canvas.addEventListener('wheel', (e) => {
  if (arranging) { e.preventDefault(); return arrangeTurn(e); }
  if (lib) return libraryWheel(e);
  if (!reading) return;
  e.preventDefault();
  if (e.timeStamp - lastWheel > 300 && Math.abs(e.deltaY) > 2) { lastWheel = e.timeStamp; turnSheet(Math.sign(e.deltaY)); }
}, { passive: false });

// The camera is away from the board: at the study, the books, the score sheet or above the table. A flight back from one
// of them ends after the next may have begun: neither the controls nor the menu's slow turn may come back on then. In
// coordinate training it stands still too.
const away = () => !!(den || lib || reading || arranging || coords || photo);
function applyControls() { stage.controls.enabled = settings.camera !== 'fixed' && !away(); }
function orbit(on) { stage.orbiting = on && !S && !away(); }

window.addEventListener('keydown', (e) => {
  sound.unlock();
  if (e.key === 'F11') { e.preventDefault(); toggleFullscreen(); return; }
  if (e.target instanceof HTMLInputElement && e.key !== 'Escape') return; // typing a FEN or number: Ctrl+Z, A, arrows stay in the field
  if (arranging) { if (e.key === 'Escape') endArrange(); return; }
  if (photo) { if (e.key === 'Escape') closePhoto(); return; }
  if (lib) return libraryKey(e);
  if (den) return studyKey(e);
  if (coords) { if (e.key === 'Escape') coordsMenu(); return; }
  if (ui.dialogOpen) { if (e.key === 'Escape') ui.cancelDialog(); return; }
  if (reading) {
    const d = { ArrowLeft: -1, ArrowUp: -1, PageUp: -1, ArrowRight: 1, ArrowDown: 1, PageDown: 1 }[e.key];
    if (d) { e.preventDefault(); turnSheet(d); } else if (e.key === 'Escape') closeReader();
    return;
  }
  if (ui.keys?.(e)) { e.preventDefault(); return; }
  if (e.key === 'Escape') {
    if (S?.promo) return S.promo(null);
    if (S?.pre) { S.pre = null; refresh(); return; }
    if (S?.past && !ui.panelOpen) return backToGame(true);
    if (S?.vari) return S.training ? retry() : replayJump(S.vari.base);
    if (S?.training) return endTraining();
    if (S?.retry != null) { S.retry = null; showReplayHud(); refresh(); return; }
    if (S && S.mode === 'replay') return closeReplay();
    if (S && ui.panelOpen && !S.game.result) { backFromMenu(); return; }
    if (S && !ui.panelOpen) return openPause();
  }
  if (S && S.mode === 'replay' && !S.training) {
    if (e.key === 'ArrowRight') replayStep(1);
    if (e.key === 'ArrowLeft') replayStep(-1);
    if (e.key === 'Home') replayJump(0);
    if (e.key === 'End') replayJump(S.full.moves.length);
  } else if (S && !ui.panelOpen) {
    if (e.key === 'ArrowLeft') browse(-1);
    if (e.key === 'ArrowRight') browse(1);
    if (e.key === 'Home') browse(-Infinity);
    if (e.key === 'End') backToGame(true);
    if (e.key.toLowerCase() === 'a' && !e.ctrlKey && !e.metaKey && !e.altKey) toggleLiveAnalysis();
  }
  if (S && (e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'z') undo();
});

document.addEventListener('visibilitychange', () => {
  if (document.hidden && S && S.mode !== 'replay' && !S.net && !S.game.result && S.clock && S.running && !ui.panelOpen && !arranging && !lib) openPause();
});

// ---------- a newer version ----------
// Once per start the latest release on GitHub is looked up (unless turned off in the settings); a newer one shows in the menu.
const RELEASES = 'https://github.com/userD-088/Chess/releases/';
let update = null; // { version, url }
const newer = (a, b) => { const d = a.findIndex((x, i) => x !== b[i]); return d >= 0 && a[d] > b[d]; };
async function checkUpdate() {
  try {
    const r = await fetch('https://api.github.com/repos/userD-088/Chess/releases/latest', { signal: AbortSignal.timeout(10000) });
    const { tag_name: tag, html_url: url } = r.ok ? await r.json() : {};
    const v = /^v(\d+)\.(\d+)\.(\d+)/.exec(tag ?? '')?.slice(1).map(Number);
    if (!v || !newer(v, version.split('.').map(Number)) || typeof url !== 'string' || !url.startsWith(RELEASES) || !settings.updates) return;
    update = { version: v.join('.'), url };
    ui.refresh();
  } catch { /* offline: no note */ }
}

// ---------- start ----------
fitSheet();
applyLayout();
clock3d.visible = false;
sheet.visible = false;
stage.setPosition(new Position().board);
drawSheet();
stage.orbiting = true;
showMainMenu();
if (settings.updates) checkUpdate();
// the start screen (index.html) fades once the table's first frame is drawn (its shaders compile behind it)
requestAnimationFrame(() => requestAnimationFrame(() => document.getElementById('loading').classList.add('done')));

// Closing the window leaves the game (and gives it up). Round through the relays the goodbye takes a moment to seal and
// send: the window waits a second for it, then closes (Electron closes without asking once nothing holds it).
window.addEventListener('beforeunload', (e) => {
  const round = match?.link.via === 'relay' && !match.down;
  leaveOnline();
  if (!round) return;
  e.preventDefault();
  e.returnValue = '';
  setTimeout(() => window.close(), 1000);
});

// test/debug hook (used by automated UI tests)
window.__mc = { netConfig, get match() { return match; }, library, study, get den() { return den; }, pickThing, openLibrary, leaveLibrary, get lib() { return lib; }, stage, ui, sheet, clock3d, sound, get session() { return S; }, settings, commitMove: (u) => commitMove(u), explore: (u) => explore(u), openSession, newEntry, goMainMenu, openReader, closeReader, turnSheet, openReplay, arrangeTable, endArrange, decor };
