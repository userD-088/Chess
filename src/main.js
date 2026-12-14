// Game controller: wires rules, AI, 3D stage, clock, score sheet, sounds, archive and UI together.
import '@fontsource/cormorant-garamond/500.css';
import '@fontsource/cormorant-garamond/600.css';
import '@fontsource/cormorant-garamond/500-italic.css';
import '@fontsource/jost/300.css';
import '@fontsource/jost/400.css';
import '@fontsource/jost/500.css';
import '@fontsource/caveat/700.css';
import './style.css';
import { Stage, sqToWorld } from './three/stage.js';
import { PIECE_SETS, BOARD_SETS } from './three/designs.js';
import { ChessClock, ScoreSheet } from './three/props.js';
import { loadFonts, localSan } from './paper.js';
import { Game } from './engine/game.js';
import { Position, START_FEN, BLACK, WHITE, F_CAPTURE, mTo, mFlags, mPromo, sqFromName } from './engine/chess.js';
import { AI, analyseGame } from './ai.js';
import { review } from './engine/analysis.js';
import { Sound } from './sound.js';
import { UI, parseTc } from './ui.js';
import { t, setLang, getLang } from './i18n.js';
import { loadSettings, saveSettings, loadArchive, saveEntry, patchEntries, deleteEntries } from './storage.js';

const settings = loadSettings();
setLang(settings.lang);
if (!window.desktop) settings.fullscreen = false; // a browser always starts windowed
else if (settings.fullscreen) window.desktop.setFullscreen(true);
const canvas = document.getElementById('scene');
const ui = new UI(document.getElementById('ui'));
let stage;
try {
  stage = new Stage(canvas);
} catch (e) {
  // no WebGL 2 (blocked or outdated graphics driver): say so instead of leaving a black window
  ui.showMessage(t('noWebgl'));
  throw e;
}
const autoQuality = detectQuality();
if (!PIECE_SETS.includes(settings.pieces)) settings.pieces = 'marble';
if (!BOARD_SETS.includes(settings.board)) settings.board = 'marble';
stage.design = { pieces: settings.pieces, board: settings.board };
await Promise.all([stage.ready, loadFonts()]);
await applyQuality();
stage.covered = () => ui.layer.classList.contains('is-desk'); // archive / reader hide the table: save the GPU
const clock3d = new ChessClock(stage);
const sheet = new ScoreSheet(stage);
const sound = new Sound(settings.volume);
const ai = new AI();
const desktop = window.desktop; // set by the Electron preload script

let S = null; // the current session (game being played or replayed)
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
  const q = settings.quality === 'auto' ? autoQuality : { low: 0, medium: 1, high: 2 }[settings.quality];
  if (q !== stage.quality) return stage.setQuality(q);
}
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
const humanTurn = () => S && S.mode !== 'replay' && !S.game.result && !S.paused && !S.busy && !S.past &&
  (S.mode === 'pvp' || S.game.turn === S.human);
const ownsPiece = (p) => p && (p & BLACK) === S.game.turn;

function seatColor() {
  if (!S) return WHITE;
  if (S.mode === 'ai') return S.human;
  if (S.mode === 'replay') return S.entry.human ?? WHITE;
  return settings.camera === 'auto' ? S.game.turn : WHITE;
}

function lookFromSeat(animate = true) {
  if (reading) return; // the camera is at the score sheet
  const c = seatColor();
  stage.setView(c, animate);
  sheet.face(c, animate);
}

function applyCameraMode() {
  stage.controls.enabled = settings.camera !== 'fixed';
  if (S) lookFromSeat();
}

// What the score sheet shows for a game: names, date, mode, moves, result and its stamp.
function sheetData(entry, game, current = -1) {
  const name = (color) => entry.mode === 'ai' ? (entry.human === color ? t('you') : t('computer')) : t(color === WHITE ? 'white' : 'black');
  const clock = entry.clock ? `${entry.clock.base / 60000}+${entry.clock.inc / 1000}` : '';
  const info = [entry.mode === 'ai' ? t('level', { n: entry.level }) : t('twoPlayers'), clock].filter(Boolean).join(' · ');
  const r = game.result;
  return {
    white: name(WHITE), black: name(BLACK), date: new Date(entry.created).toLocaleDateString(getLang()), info,
    sans: sans(game), current, result: r ? r.result : '', stamp: r ? t('s_' + r.reason) : '',
  };
}

const gameOf = (e) => { const g = new Game(e.startFen, e.moves); if (e.result) g.finish(e.result, e.reason); return g; };

// The sheet as it reads right now (a replay highlights the move on the board).
function sheetNow() {
  if (!S) return { white: '', black: '', date: '', info: '', sans: [], current: -1, result: '', stamp: '' };
  return S.mode === 'replay' ? sheetData(S.entry, S.full, S.game.moves.length - 1) : sheetData(S.entry, S.game);
}
const drawSheet = (animate = true) => {
  sheet.draw(sheetNow(), animate);
  if (reading) showSheetBar(); // the game goes on while reading: a new page may have started
};
sheet.onTurn = () => sound.page();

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
  stage.flyTo(r.pos, r.target).then(() => { if (!reading) applyControls(); });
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
  if (!S) { stage.setMarks([]); return; }
  const g = S.past || S.game, marks = [];
  const last = g.moves.at(-1);
  if (last) marks.push({ sq: last.from, kind: 'last' }, { sq: last.to, kind: 'last' });
  if (S.hint) marks.push({ sq: S.hint.from, kind: 'hint' }, { sq: S.hint.to, kind: 'hint' });
  if (S.selected >= 0) {
    marks.push({ sq: S.selected, kind: 'select' });
    if (settings.showMoves) {
      const seen = new Set();
      for (const m of g.movesFrom(S.selected)) {
        if (seen.has(mTo(m))) continue;
        seen.add(mTo(m));
        marks.push({ sq: mTo(m), kind: mFlags(m) & F_CAPTURE ? 'capture' : 'move' });
      }
    }
  }
  if (S.hover >= 0 && S.hover !== S.selected) marks.push({ sq: S.hover, kind: 'hover' });
  if (g.inCheck()) marks.push({ sq: g.kingSquare(g.turn), kind: 'check' });
  stage.setMarks(marks);
  const best = S.mode === 'replay' && !g.result && S.ana?.best[g.moves.length];
  stage.setArrow(best ? { from: sqFromName(best.slice(0, 2)), to: sqFromName(best.slice(2, 4)) } : null);
  updateStatus();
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
  else {
    text = S.mode === 'ai' ? t('yourMove') : t(g.turn === WHITE ? 'whiteToMove' : 'blackToMove');
    if (g.inCheck()) { text = t('check') + ' ' + text; kind = 'check'; }
  }
  ui.setStatus({ text, kind, note, turn: g.result || S.mode === 'replay' ? null : g.turn, times: S.mode === 'replay' ? null : liveTimes(), active: S.running ? g.turn : -1 });
}

function resultTitle() {
  const r = S.game.result;
  if (r.result === '1/2-1/2') return t('drawResult');
  const winner = r.result === '1-0' ? WHITE : BLACK;
  if (S.mode === 'ai') return winner === S.human ? t('youWin') : t('youLose');
  return t(winner === WHITE ? 'whiteWins' : 'blackWins');
}

// ---------- clock ----------
function chargeClock() {
  if (!S.clock || !S.running) return;
  const now = performance.now(), c = S.game.turn ? 1 : 0;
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
  if (tm[c] <= 0) return flag(S.game.turn);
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
  if (!S || S.paused || S.mode === 'replay') return;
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
function newEntry(mode, setup) {
  const human = mode === 'ai' ? (setup.color === 'random' ? (Math.random() < 0.5 ? WHITE : BLACK) : setup.color === 'black' ? BLACK : WHITE) : null;
  const tc = parseTc(setup.time);
  const clock = tc ? { base: tc[0] * 60000, inc: tc[1] * 1000 } : null;
  return {
    id: Date.now().toString(36) + Math.random().toString(36).slice(2, 6), mode, level: setup.level, human,
    startFen: START_FEN, moves: [], result: null, reason: null, clock,
    timeLog: clock ? [[clock.base, clock.base]] : null, created: Date.now(), updated: Date.now(), setup,
  };
}

function openSession(entry) {
  closeReader(false);
  ai.cancel();
  stopAnalysis();
  const game = new Game(entry.startFen, entry.moves);
  if (entry.result) game.finish(entry.result, entry.reason);
  S = {
    mode: entry.mode, entry, game, human: entry.human, level: entry.level, clock: entry.clock,
    timeLog: entry.timeLog ? entry.timeLog.map((x) => [...x]) : null,
    times: entry.timeLog ? [...entry.timeLog.at(-1)] : null,
    running: false, lastTick: performance.now(), selected: -1, hover: -1, hint: null, busy: false, paused: false, thinking: false,
    warned: [false, false],
  };
  S.running = !!S.clock && game.moves.length > 0 && !game.result;
  ui.closePanel();
  stage.orbiting = false;
  stage.setPosition(game.pos.board, capturedOf(game));
  clock3d.visible = !!S.clock;
  sheet.visible = true;
  clock3d.state = '';
  if (S.clock) clock3d.update(S.times, -1);
  drawSheet(false);
  applyCameraMode();
  showGameHud();
  refresh();
  sound.start();
  if (!loadArchive().some((e) => e.result || e.moves.length)) ui.toast(t('help'), 9000);
  maybeComputerMove();
}

function showGameHud() {
  ui.showHud({
    onMenu: openPause,
    onSheet: openReader,
    onUndo: undo,
    onHint: hint,
    onView: () => lookFromSeat(),
    onResign: resign,
    onDraw: agreeDraw,
    showUndo: settings.allowUndo && !S.game.result,
    showHint: settings.allowHints && S.mode === 'ai' && !S.game.result,
    showDraw: S.mode === 'pvp' && !S.game.result,
    showResign: !S.game.result,
  });
}

function save() {
  if (!S || S.mode === 'replay' || S.entry.gone) return; // gone: deleted from the archive while it was running
  const e = S.entry;
  Object.assign(e, {
    moves: S.game.ucis(), result: S.game.result?.result ?? null, reason: S.game.result?.reason ?? null,
    timeLog: S.timeLog, finalFen: S.game.pos.fen(), updated: Date.now(),
  });
  if (e.moves.length || e.result) saveEntry(e);
}

// ---------- moves ----------
async function commitMove(uci) {
  const s = S;
  backToGame();
  s.busy = true;
  s.selected = -1; s.hint = null; s.hover = -1;
  chargeClock();
  const mover = s.game.turn;
  const rec = s.game.play(uci);
  if (s.clock) {
    if (s.running) s.times[mover ? 1 : 0] += s.clock.inc;
    s.timeLog.push([...s.times]);
    s.running = !s.game.result;
    s.lastTick = performance.now();
  }
  stage.setMarks([{ sq: rec.from, kind: 'last' }, { sq: rec.to, kind: 'last' }]);
  updateStatus();
  await stage.animateMove(rec);
  if (S !== s) return;
  if (rec.rook) sound.castle(); else if (rec.captured) sound.capture(); else sound.move(s.mode === 'ai' && mover !== s.human);
  if (rec.promo) sound.promote();
  if (s.game.inCheck() && !s.game.result) sound.check();
  if (s.clock) sound.clockPress();
  drawSheet();
  save();
  s.busy = false;
  if (s.game.result) return finishGame();
  if (s.mode === 'pvp' && settings.camera === 'auto') lookFromSeat();
  refresh();
  maybeComputerMove();
}

async function maybeComputerMove() {
  const s = S;
  if (!s || s.mode !== 'ai' || s.game.result || s.game.turn === s.human || s.thinking) return;
  s.thinking = true;
  refresh();
  const t0 = performance.now();
  const uci = await ai.think({ startFen: s.game.startFen, ucis: s.game.ucis(), level: s.level });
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
  const options = s.game.movesFrom(from).filter((m) => mTo(m) === to);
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
  const sq = (x) => 'abcdefgh'[x & 7] + (8 - (x >> 4));
  await commitMove(sq(from) + sq(to) + (mPromo(m) ? ' pnbrqk'[mPromo(m)] : ''));
  return true;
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
      if (victim) victim.visible = true;
      if (!type) stage.hop(g, sqToWorld(from), 180, 0.25);
      resolve(type);
    };
    updateStatus();
  });
}

function finishGame() {
  closeReader();
  backToGame();
  const s = S;
  s.running = false;
  s.thinking = false;
  s.selected = -1;
  ai.cancel();
  save();
  showGameHud();
  refresh();
  const r = s.game.result;
  const winner = r.result === '1-0' ? WHITE : r.result === '0-1' ? BLACK : null;
  if (winner !== null && (r.reason === 'checkmate' || r.reason === 'resign')) stage.topple(s.game.kingSquare(winner ^ BLACK)).then(() => sound.topple());
  const outcome = winner === null ? 'draw' : s.mode === 'ai' ? (winner === s.human ? 'win' : 'lose') : 'win';
  sound.end();
  setTimeout(() => {
    if (S !== s) return;
    ui.showGameOver({
      title: resultTitle(), subtitle: t('r_' + r.reason), outcome, stamp: t('s_' + r.reason),
      onRematch: () => openSession(newEntry(s.mode, { ...s.entry.setup })),
      onReview: () => openReplay(s.entry),
      onMainMenu: goMainMenu,
      onClose: () => ui.closePanel(),
    });
  }, r.reason === 'checkmate' ? 1400 : 700);
}

// ---------- actions ----------
function undo() {
  if (!settings.allowUndo || !S || S.mode === 'replay' || S.busy || S.game.result || !S.game.moves.length) return;
  backToGame();
  ai.cancel();
  S.thinking = false; S.hint = null; S.selected = -1;
  let n = 0;
  if (S.mode === 'ai') {
    do { if (!S.game.undo()) break; n++; } while (S.game.turn !== S.human && S.game.moves.length);
  } else { S.game.undo(); n = 1; }
  if (S.clock) {
    S.timeLog.length = Math.max(1, S.timeLog.length - n);
    S.times = [...S.timeLog.at(-1)];
    S.lastTick = performance.now();
    S.running = S.game.moves.length > 0;
  }
  stage.setPosition(S.game.pos.board, capturedOf(S.game));
  sound.move();
  drawSheet();
  save();
  if (S.mode === 'pvp' && settings.camera === 'auto') lookFromSeat();
  refresh();
  maybeComputerMove();
}

async function hint() {
  if (!settings.allowHints || !humanTurn()) return;
  const s = S, n = s.game.moves.length;
  s.thinking = true; updateStatus();
  const uci = await ai.think({ startFen: s.game.startFen, ucis: s.game.ucis(), opts: { depth: 64, timeMs: 900 } });
  if (S !== s) return;
  s.thinking = false;
  if (uci && s.game.moves.length === n) s.hint = { from: sqFromName(uci.slice(0, 2)), to: sqFromName(uci.slice(2, 4)) };
  refresh();
}

async function resign() {
  if (!S || S.mode === 'replay' || S.game.result || S.busy) return;
  pause();
  const ok = await ui.confirm(t('confirmResign'));
  resume();
  if (!ok || !S || S.game.result) return;
  const loser = S.mode === 'ai' ? S.human : S.game.turn;
  S.game.finish(loser === WHITE ? '0-1' : '1-0', 'resign');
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
function latestOngoing() { return loadArchive().find((e) => !e.result && !e.trashed); }

function goMainMenu() {
  if (S && S.mode !== 'replay' && !S.game.result && S.game.moves.length) { save(); ui.toast(t('saved')); }
  closeReader(false);
  ai.cancel();
  stopAutoplay();
  stopAnalysis();
  S = null;
  ui.hideHud();
  stage.setPosition(new Position().board);
  stage.setMarks([]);
  clock3d.visible = false;
  sheet.visible = false; // the menu shows only the board
  drawSheet(false);
  stage.setView(WHITE, true, 1200).then(() => { if (!S) stage.orbiting = true; });
  showMainMenu();
}

function showMainMenu() {
  const ongoing = latestOngoing();
  ui.showMain({
    canContinue: !!ongoing,
    continueInfo: ongoing && `${ongoing.mode === 'ai' ? t('level', { n: ongoing.level }) : t('twoPlayers')} · ${t('movesN', { n: Math.ceil(ongoing.moves.length / 2) })}`,
    onContinue: () => openSession(latestOngoing()),
    onComputer: () => showSetup('ai'),
    onFriend: () => showSetup('pvp'),
    onArchive: () => showArchive(showMainMenu),
    onSettings: () => showSettings(showMainMenu),
    onQuit: desktop ? () => desktop.quit() : null,
  });
}

function showSetup(mode, back = showMainMenu) {
  ui.showSetup(mode, settings.setup, {
    onBack: back,
    onStart: (setup) => {
      settings.setup = { ...settings.setup, ...setup };
      saveSettings(settings);
      openSession(newEntry(mode, setup));
    },
  });
}

function showSettings(back) {
  ui.showSettings(settings, (key, value) => {
    if (key === 'fullscreen') return toggleFullscreen(value);
    settings[key] = value;
    saveSettings(settings);
    if (key === 'lang') { setLang(value); ui.refresh(); if (S) { drawSheet(); refresh(); } }
    if (key === 'quality') applyQuality();
    if (key === 'pieces' || key === 'board') stage.setDesign({ [key]: value });
    if (key === 'volume') { sound.unlock(); sound.setVolume(value); sound.move(); }
    if (key === 'camera') applyCameraMode();
    if (key === 'showMoves') refresh();
    if ((key === 'allowUndo' || key === 'allowHints') && S && S.mode !== 'replay') showGameHud();
  }, back);
}

function showArchive(back) {
  // the running game holds its own copy of its entry: keep it in step, or its next save would undo the change
  const change = (ids, patch) => {
    patchEntries(ids, patch);
    if (S?.entry && ids.includes(S.entry.id)) Object.assign(S.entry, patch);
  };
  ui.showArchive(loadArchive(), {
    paper: (e) => sheetData(e, gameOf(e)),
    onBack: back,
    onOpen: (e) => (e.result ? openReplay(e) : openSession(e)),
    onMark: (ids, on) => change(ids, { marked: on }),
    onTrash: (ids) => change(ids, { trashed: Date.now() }),
    onRestore: (ids) => change(ids, { trashed: undefined }),
    onDelete: (ids) => {
      deleteEntries(ids);
      if (S?.entry && ids.includes(S.entry.id)) S.entry.gone = true;
    },
    onCopy: async (e) => {
      const g = gameOf(e);
      const d = sheetData(e, g);
      const pgn = g.pgn({ Event: d.info, Date: new Date(e.created).toISOString().slice(0, 10).replace(/-/g, '.'), White: d.white, Black: d.black });
      try { await navigator.clipboard.writeText(pgn); ui.toast(t('copied')); } catch { ui.toast(pgn, 8000); }
    },
  });
}

function openPause() {
  if (!S) return;
  closeReader();
  if (S.mode === 'replay') return closeReplay();
  pause();
  const back = () => openPause();
  ui.showPause({
    onResume: () => { ui.closePanel(); resume(); },
    onNewGame: () => showSetup(S.mode === 'pvp' ? 'pvp' : 'ai', back),
    onArchive: () => showArchive(back),
    onSettings: () => showSettings(back),
    onMainMenu: goMainMenu,
  });
}

// The desktop app uses the window's own fullscreen (Esc does not end it, F11 toggles); a browser uses the HTML API.
function toggleFullscreen(on = !settings.fullscreen) {
  if (desktop?.setFullscreen) return desktop.setFullscreen(on);
  if (on && !document.fullscreenElement) document.documentElement.requestFullscreen?.().catch(() => {});
  if (!on && document.fullscreenElement) document.exitFullscreen?.();
}
const setFullscreenFlag = (on) => { settings.fullscreen = on; saveSettings(settings); };
desktop?.onFullscreen?.(setFullscreenFlag);
document.addEventListener('fullscreenchange', () => setFullscreenFlag(!!document.fullscreenElement));

// ---------- looking back during a game ----------
// ← / → show earlier positions while the game goes on (moves wait meanwhile); → past the last move, End, Esc,
// a click on the board or any new move bring the game back.
function browse(d) {
  if (!S || S.mode === 'replay' || S.busy || S.promo) return;
  const n = S.game.moves.length, at = Math.max(0, Math.min(n, (S.past ? S.past.moves.length : n) + d));
  if (at === n) return backToGame();
  S.past = new Game(S.game.startFen, S.game.ucis().slice(0, at));
  S.selected = -1; S.hint = null;
  stage.setPosition(S.past.pos.board, capturedOf(S.past));
  refresh();
}

function backToGame() {
  if (!S?.past) return;
  S.past = null;
  stage.setPosition(S.game.pos.board, capturedOf(S.game));
  refresh();
}

// ---------- replay ----------
let autoplay = null;
function stopAutoplay() { clearInterval(autoplay); autoplay = null; }

function openReplay(entry) {
  closeReader(false);
  ai.cancel();
  stopAutoplay();
  stopAnalysis();
  const full = new Game(entry.startFen, entry.moves);
  S = { mode: 'replay', entry, full, game: new Game(entry.startFen), selected: -1, hover: -1, hint: null, busy: false };
  startAnalysis();
  ui.closePanel();
  stage.orbiting = false;
  stage.setPosition(S.game.pos.board);
  clock3d.visible = false;
  sheet.visible = true;
  drawSheet(false);
  showReplayHud();
  lookFromSeat(); // after the panel is up: the seat frames the board in the space left of it
  refresh();
}

// ---------- analysis ----------
// The engine scores every position of the game (cached in the archive entry); the review panel, the eval graph and
// the arrow of the engine's move follow the replay.
let anaJob = null, anaFrame = 0;
const ANA_VERSION = 1;

function startAnalysis() {
  const e = S.entry, n = e.moves.length + 1;
  const cached = e.analysis?.v === ANA_VERSION && e.analysis.evals.length === n;
  const a = S.ana = { evals: cached ? e.analysis.evals : Array(n).fill(null), best: cached ? e.analysis.best : Array(n).fill(null), count: cached ? n : 0, review: null };
  if (cached) { a.review = review(a.evals, a.best, e.moves); return; }
  const session = S;
  anaJob = analyseGame({ startFen: e.startFen, ucis: e.moves }, (ply, score, best) => {
    a.evals[ply] = score;
    a.best[ply] = best;
    a.count++;
    if (!anaFrame) anaFrame = requestAnimationFrame(() => { anaFrame = 0; if (S === session) { showReplayHud(); refresh(); } });
  });
  anaJob.done.then((ok) => {
    if (!ok) return;
    anaJob = null;
    // a game drawn by rule is level at the end, whatever the engine sees there
    if (e.result === '1/2-1/2' && e.reason !== 'agreement') a.evals[n - 1] = 0;
    a.review = review(a.evals, a.best, e.moves);
    e.analysis = { v: ANA_VERSION, evals: a.evals, best: a.best, acc: a.review.acc };
    try { patchEntries([e.id], { analysis: e.analysis }); } catch { /* storage full: the review just isn't kept */ }
    if (S === session) { showReplayHud(); refresh(); }
  });
}

function stopAnalysis() {
  anaJob?.cancel();
  anaJob = null;
  stage.setArrow(null);
  stage.setInset(0);
}

// the review panel's data for the position on the board
function analysisView() {
  const a = S.ana, p = S.game.moves.length, moves = S.full.moves, d = sheetData(S.entry, S.full);
  const sanOf = (ply, uci) => localSan(new Game(S.entry.startFen, S.entry.moves.slice(0, ply)).play(uci).san);
  const j = p > 0 ? a.review?.judgements[p - 1] : null;
  return {
    ply: p, sans: moves.map((m) => localSan(m.san)), evals: a.evals, review: a.review, progress: a.count / a.evals.length,
    names: [d.white, d.black], judgement: j, wasBest: p > 0 && !!a.review?.best[p - 1],
    better: j && a.best[p - 1] ? sanOf(p - 1, a.best[p - 1]) : null,
    suggestion: a.best[p] && !S.game.result ? sanOf(p, a.best[p]) : null,
    onJump: (n) => replayJump(n),
  };
}

const panelInset = () => { const el = document.querySelector('.analysis'); return el ? Math.round(innerWidth - el.getBoundingClientRect().left) : 0; };
window.addEventListener('resize', () => { if (S?.mode === 'replay') stage.setInset(panelInset()); });

function showReplayHud() {
  ui.showHud({
    onMenu: closeReplay, onSheet: openReader, onView: () => lookFromSeat(), showResign: false, analysis: analysisView(),
    replay: {
      ply: S.game.moves.length, total: S.full.moves.length, playing: !!autoplay,
      onFirst: () => replayJump(0), onPrev: () => replayStep(-1), onNext: () => replayStep(1),
      onLast: () => replayJump(S.full.moves.length), onClose: closeReplay,
      onToggle: () => {
        if (autoplay) stopAutoplay();
        else {
          if (S.game.moves.length >= S.full.moves.length) replayJump(0);
          autoplay = setInterval(() => { if (!S || S.mode !== 'replay' || S.game.moves.length >= S.full.moves.length) { stopAutoplay(); if (S?.mode === 'replay') showReplayHud(); } else replayStep(1); }, 1300);
        }
        showReplayHud();
      },
    },
  });
  stage.setInset(panelInset());
}

async function replayStep(d) {
  if (!S || S.mode !== 'replay' || S.busy) return;
  const g = S.game;
  if (d > 0 && g.moves.length < S.full.moves.length) {
    S.busy = true;
    const rec = g.play(S.full.moves[g.moves.length].uci);
    stage.setMarks([{ sq: rec.from, kind: 'last' }, { sq: rec.to, kind: 'last' }]);
    await stage.animateMove(rec, { fast: true });
    if (rec.rook) sound.castle(); else if (rec.captured) sound.capture(); else sound.move();
    S.busy = false;
  } else if (d < 0 && g.moves.length) {
    g.undo();
    stage.setPosition(g.pos.board, capturedOf(g));
  } else return;
  drawSheet();
  showReplayHud();
  refresh();
}

function replayJump(n) {
  if (!S || S.mode !== 'replay' || S.busy) return;
  S.game = new Game(S.entry.startFen, S.entry.moves.slice(0, n));
  stage.setPosition(S.game.pos.board, capturedOf(S.game));
  drawSheet();
  showReplayHud();
  refresh();
}

function closeReplay() { stopAutoplay(); goMainMenu(); }

// ---------- input ----------
let drag = null;
canvas.addEventListener('pointerdown', (e) => {
  sound.unlock();
  if (reading) {
    // click the open page to turn it, the turned pile to turn back; anywhere off the clipboard (or right-click) goes back
    const part = e.button === 0 ? sheet.partAt(e.clientX, e.clientY) : null;
    if (part === 'open') turnSheet(1); else if (part === 'turned') turnSheet(-1); else if (part !== 'clipboard') closeReader();
    return;
  }
  if (S?.promo) { S.promo(e.button === 0 ? stage.promotionAt(e.clientX, e.clientY) : null); return; }
  if (S?.past && e.button === 0 && stage.pickBoard(e.clientX, e.clientY)?.sq >= 0) { backToGame(); return; }
  if (e.button === 2 && S) { S.selected = -1; refresh(); return; }
  if (e.button === 0 && S && stage.hits(e.clientX, e.clientY, sheet.hitTargets)) { openReader(); return; }
  if (e.button !== 0 || !humanTurn() || ui.dialogOpen) return;
  const piece = stage.pickPiece(e.clientX, e.clientY);
  const boardSq = stage.pickBoard(e.clientX, e.clientY)?.sq ?? -1;
  const legalTo = (sq) => S.selected >= 0 && sq >= 0 && S.game.movesFrom(S.selected).some((m) => mTo(m) === sq);
  const moveTo = (sq) => { stage.controls.enabled = false; tryMove(S.selected, sq).finally(applyControls); };
  // priority: capture the clicked enemy piece > pick up an own piece > move to the clicked square > own piece on that square
  if (piece && !ownsPiece(piece.userData.piece) && legalTo(piece.userData.sq)) return moveTo(piece.userData.sq);
  let own = piece && ownsPiece(piece.userData.piece) ? piece : null;
  if (!own && legalTo(boardSq)) return moveTo(boardSq);
  if (!own && boardSq >= 0 && ownsPiece(S.game.pos.board[boardSq])) own = stage.pieces.get(boardSq);
  if (own) {
    const sq = own.userData.sq;
    stage.controls.enabled = false;
    const wasSelected = S.selected === sq;
    S.selected = sq;
    S.hint = null;
    refresh();
    drag = { g: own, from: sq, x0: e.clientX, y0: e.clientY, active: false, wasSelected };
    canvas.setPointerCapture(e.pointerId);
    return;
  }
  if (S.selected >= 0) { S.selected = -1; refresh(); }
});

canvas.addEventListener('pointermove', (e) => {
  if (drag) {
    if (!drag.active && Math.hypot(e.clientX - drag.x0, e.clientY - drag.y0) > 6) { drag.active = true; canvas.dataset.cursor = 'grabbing'; }
    if (drag.active) {
      const p = stage.pickBoard(e.clientX, e.clientY, 0.45);
      if (p) {
        stage.dragTo(drag.g, Math.max(-4.6, Math.min(4.6, p.x)), Math.max(-4.6, Math.min(4.6, p.z)));
        const hov = S.game.movesFrom(drag.from).some((m) => mTo(m) === p.sq) ? p.sq : -1;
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
  const piece = humanTurn() ? stage.pickPiece(e.clientX, e.clientY) : null;
  canvas.dataset.cursor = piece && ownsPiece(piece.userData.piece) ? 'grab' : stage.hits(e.clientX, e.clientY, sheet.hitTargets) ? 'zoom' : '';
});

canvas.addEventListener('pointerup', async (e) => {
  if (!drag) return;
  const d = drag;
  drag = null;
  canvas.dataset.cursor = '';
  S.hover = -1;
  if (d.active) {
    const p = stage.pickBoard(e.clientX, e.clientY, 0.45);
    if (p && p.sq >= 0 && p.sq !== d.from && S.game.movesFrom(d.from).some((m) => mTo(m) === p.sq)) {
      await tryMove(d.from, p.sq);
    } else {
      await stage.dropBack(d.g);
      if (p && p.sq !== d.from) sound.illegal();
      refresh();
    }
  } else if (d.wasSelected) { S.selected = -1; refresh(); }
  applyControls();
});
canvas.addEventListener('contextmenu', (e) => e.preventDefault());
let lastWheel = 0;
canvas.addEventListener('wheel', (e) => {
  if (!reading) return;
  e.preventDefault();
  if (e.timeStamp - lastWheel > 300 && Math.abs(e.deltaY) > 2) { lastWheel = e.timeStamp; turnSheet(Math.sign(e.deltaY)); }
}, { passive: false });

function applyControls() { stage.controls.enabled = settings.camera !== 'fixed'; }

window.addEventListener('keydown', (e) => {
  sound.unlock();
  if (e.key === 'F11') { e.preventDefault(); toggleFullscreen(); return; }
  if (ui.dialogOpen) { if (e.key === 'Escape') ui.cancelDialog(); return; }
  if (reading) {
    const d = { ArrowLeft: -1, ArrowUp: -1, PageUp: -1, ArrowRight: 1, ArrowDown: 1, PageDown: 1 }[e.key];
    if (d) { e.preventDefault(); turnSheet(d); } else if (e.key === 'Escape') closeReader();
    return;
  }
  if (ui.keys?.(e)) { e.preventDefault(); return; }
  if (e.key === 'Escape') {
    if (S?.promo) return S.promo(null);
    if (S?.past && !ui.panelOpen) return backToGame();
    if (S && S.mode === 'replay') return closeReplay();
    if (S && ui.panelOpen && !S.game.result) { ui.closePanel(); resume(); return; }
    if (S && !ui.panelOpen) return openPause();
  }
  if (S && S.mode === 'replay') {
    if (e.key === 'ArrowRight') replayStep(1);
    if (e.key === 'ArrowLeft') replayStep(-1);
    if (e.key === 'Home') replayJump(0);
    if (e.key === 'End') replayJump(S.full.moves.length);
  } else if (S && !ui.panelOpen) {
    if (e.key === 'ArrowLeft') browse(-1);
    if (e.key === 'ArrowRight') browse(1);
    if (e.key === 'Home') browse(-Infinity);
    if (e.key === 'End') backToGame();
  }
  if (S && (e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'z') undo();
});

document.addEventListener('visibilitychange', () => {
  if (document.hidden && S && S.mode !== 'replay' && !S.game.result && S.clock && S.running && !ui.panelOpen) openPause();
});

// ---------- start ----------
clock3d.visible = false;
sheet.visible = false;
stage.setPosition(new Position().board);
drawSheet();
stage.orbiting = true;
showMainMenu();

// test/debug hook (used by automated UI tests)
window.__mc = { stage, ui, sheet, clock3d, sound, get session() { return S; }, settings, commitMove: (u) => commitMove(u), openSession, newEntry, goMainMenu, openReader, closeReader, turnSheet, openReplay };
