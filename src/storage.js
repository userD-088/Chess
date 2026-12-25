// Settings and the game archive. Settings, training and the like are kept in localStorage (persisted by Electron in the
// user's profile folder). The archive grows with every game: in the desktop app it is a file of its own in that folder
// (electron/main.cjs), read once at the start and written again after each change; in a plain browser (npm run dev) it
// stays in localStorage.
import { START_FEN, fenProblem } from './engine/chess.js';

const SETTINGS_KEY = 'marblechess.settings.v1';
const ARCHIVE_KEY = 'marblechess.archive.v1';

// what a game helps with: chosen for each game in the new-game dialog, the last choice is kept for the next
const ASSIST = { showMoves: true, showLast: true, showHanging: true, allowUndo: false, allowHints: false, liveAnalysis: true };
export const DEFAULT_SETTINGS = {
  lang: 'en', quality: 'auto', camera: 'free', volume: 0.7, penSound: true, clockTick: true, fullscreen: false, updates: true, cursor: 'normal', premoves: true,
  style: 'classic', pieces: 'marble', board: 'marble', table: 'walnut', clock: 'digital', pen: 'ballpoint',
  arrows: { better: 'solid', next: 'dashed', own: 'solid' }, // how the analysis draws the better and the next move, and the pen the player's
  draw: false, ink: 'green', // the pen that draws on the board: on, its colour
  room: 'studio', ambience: 'off', ambienceVolume: 0.5, // where the table stands and what sounds there
  voice: 'f', coordLabels: true, // the voice; the letters and numbers on the frame during coordinate training
  setup: { color: 'white', level: 4, style: 'balanced', time: 'none', start: 'standard', n960: 518, fen: START_FEN, assist: ASSIST },
};
// before 1.5 the table's surface came with the board design
const TABLE_OF_BOARD = { wood: 'felt', tournament: 'cloth', glass: 'slate' };

const read = (key, fallback) => {
  try { const v = JSON.parse(localStorage.getItem(key)); return v ?? fallback; } catch { return fallback; }
};

export function loadSettings() {
  const s = read(SETTINGS_KEY, {}), old = {};
  // before 1.6 the assists were general settings
  for (const k in ASSIST) if (s?.[k] !== undefined) { old[k] = s[k]; delete s[k]; }
  return {
    ...DEFAULT_SETTINGS, table: TABLE_OF_BOARD[s.board] ?? 'walnut', ...s, arrows: { ...DEFAULT_SETTINGS.arrows, ...s.arrows },
    setup: { ...DEFAULT_SETTINGS.setup, ...(s.setup || {}), assist: { ...ASSIST, ...old, ...s.setup?.assist } },
  };
}
export const saveSettings = (s) => localStorage.setItem(SETTINGS_KEY, JSON.stringify(s));

// shortcut: the whole archive is one JSON text, written whole after each change (~2 KB per game); split it into a file
// per month should writing it ever take too long.
let disk = globalThis.desktop?.archive, archiveText = null; // the desktop app: the archive file's text, as written last
let onFail = console.error;
export const onArchiveError = (fn) => { onFail = fn; };
const getArchive = () => (disk ? archiveText : localStorage.getItem(ARCHIVE_KEY));
function setArchive(text) {
  if (!disk) return localStorage.setItem(ARCHIVE_KEY, text);
  archiveText = text;
  return disk.write(text).catch(onFail);
}
export function loadArchive() {
  try { return JSON.parse(getArchive()) ?? []; } catch { return []; }
}

// At the start: the archive file. At the first start with it (1.23) the archive moves there from localStorage; should
// both hold games (after going back to an older version and forth again), the games of both are kept.
export async function initArchive() {
  if (!disk) return;
  try { archiveText = (await disk.read()) ?? '[]'; }
  catch (e) { disk = null; onFail(e); return; } // unreadable now: this time games go to localStorage, and into the file at the next start
  const old = localStorage.getItem(ARCHIVE_KEY);
  if (old === null) return;
  let games = [];
  try { games = JSON.parse(old) ?? []; } catch { /* nothing readable to move */ }
  archiveText = JSON.stringify(mergeGames(loadArchive(), games));
  try { await disk.write(archiveText); localStorage.removeItem(ARCHIVE_KEY); } catch (e) { onFail(e); }
}

// Two archives as one: every game of both, and of a game in both its later state.
function mergeGames(a, b) {
  const by = new Map();
  for (const e of [...a, ...b]) if (!(by.get(e.id)?.updated >= e.updated)) by.set(e.id, e);
  return [...by.values()].sort((x, y) => y.updated - x.updated);
}

export function saveEntry(entry) {
  const all = loadArchive().filter((e) => e.id !== entry.id);
  all.unshift(entry);
  all.sort((a, b) => b.updated - a.updated);
  try {
    setArchive(JSON.stringify(all));
  } catch {
    // storage full: drop imported games first, then the oldest own ones, rather than losing the current one
    const own = all.filter((e) => e.mode !== 'import');
    const keep = [...own, ...all.filter((e) => e.mode === 'import')].slice(0, Math.max(10, Math.floor(all.length * 0.8)));
    setArchive(JSON.stringify(keep));
  }
}

// Imported games go in only while the archive stays well under what it can hold, so there is always room left for the
// player's own games: localStorage holds about 5 million characters; the file holds more, but it is read and written
// whole after each change. False when they do not fit.
const IMPORT_BUDGET = 3_000_000, FILE_BUDGET = 12_000_000;
export function addEntries(list) {
  const text = JSON.stringify([...list, ...loadArchive()]);
  if (text.length > (disk ? FILE_BUDGET : IMPORT_BUDGET)) return false;
  try { setArchive(text); return true; } catch { return false; }
}

// Set fields on several games without moving them (a field set to undefined is dropped by JSON).
export function patchEntries(ids, patch) {
  const set = new Set(ids);
  setArchive(JSON.stringify(loadArchive().map((e) => (set.has(e.id) ? { ...e, ...patch } : e))));
}

export function deleteEntries(ids) {
  const set = new Set(ids);
  setArchive(JSON.stringify(loadArchive().filter((e) => !set.has(e.id))));
}

// Training: when each puzzle (game id:ply) was first solved.
const TRAINING_KEY = 'marblechess.training.v1';
export const loadSolved = () => read(TRAINING_KEY, {});
export const saveSolved = (solved) => localStorage.setItem(TRAINING_KEY, JSON.stringify(solved));
// the training sheets put in the cabinet by hand: { puzzle key: when }
const FILED_KEY = 'marblechess.filed.v1';
export const loadFiled = () => read(FILED_KEY, {});
export const saveFiled = (filed) => localStorage.setItem(FILED_KEY, JSON.stringify(filed));

// Quiz tasks from the books, since they were first open on the table: { 'quiz:FEN': { fen, sol, ask, from, at } }.
const QUIZ_KEY = 'marblechess.quiz.v1';
export const loadQuiz = () => read(QUIZ_KEY, {});
export const saveQuiz = (q) => localStorage.setItem(QUIZ_KEY, JSON.stringify(q));

// The library: where each book's ribbon lies ({ 'id:lang': spread }), which book was read last (last: id), the spreads
// seen of each (seen: { 'id:lang': [spread, …] }) and when a book was read through (read: { id: time }).
// the opening trainer's lines: { [key]: { key, color, ucis, eco, name, box, due } } (main.js)
const REPERTOIRE_KEY = 'marblechess.repertoire.v1';
export const loadRepertoire = () => read(REPERTOIRE_KEY, {});
export const saveRepertoire = (r) => localStorage.setItem(REPERTOIRE_KEY, JSON.stringify(r));

// The tactics puzzles: the rating, the puzzles seen (their ids), the last day the puzzle of the day was solved and how
// many days in a row by then.
const TACTIC_KEY = 'marblechess.tactics.v1';
export const loadTactic = () => ({ rating: 1200, seen: [], day: '', streak: 0, ...read(TACTIC_KEY, {}) });
export const saveTactic = (x) => localStorage.setItem(TACTIC_KEY, JSON.stringify(x));

// The coordinate training's best result for each side looked from ({ white, black, random }), and the chess school's
// stars for each lesson done ({ id: 1 to 3 }).
const COORDS_KEY = 'marblechess.coords.v1', SCHOOL_KEY = 'marblechess.school.v1';
export const loadCoords = () => read(COORDS_KEY, {});
export const saveCoords = (x) => localStorage.setItem(COORDS_KEY, JSON.stringify(x));
export const loadSchool = () => read(SCHOOL_KEY, {});
export const saveSchool = (x) => localStorage.setItem(SCHOOL_KEY, JSON.stringify(x));
const READING_KEY = 'marblechess.reading.v1';
export const loadReading = () => read(READING_KEY, {});
export const saveReading = (r) => localStorage.setItem(READING_KEY, JSON.stringify(r));

// A backup: everything the game keeps (settings, archive, training, quiz tasks, repertoire, reading) in one text.
const KEYS = [SETTINGS_KEY, TRAINING_KEY, FILED_KEY, QUIZ_KEY, REPERTOIRE_KEY, READING_KEY, TACTIC_KEY, COORDS_KEY, SCHOOL_KEY];
export const backupText = () => JSON.stringify({
  app: 'Marble Chess', backup: 1, at: Date.now(), archive: loadArchive(),
  data: Object.fromEntries(KEYS.map((k) => [k, read(k, null)]).filter(([, v]) => v)),
});

// A backup's text read back: { at, archive, data }, its games those that look like games. Throws if it is none.
const UCI = /^[a-h][1-8][a-h][1-8][nbrq]?$/;
export function readBackup(text) {
  const b = JSON.parse(text);
  if (b?.app !== 'Marble Chess' || !Array.isArray(b.archive) || !b.data || typeof b.data !== 'object') throw new Error('no backup');
  const game = (e) => typeof e?.id === 'string' && Number.isFinite(e.created) && Number.isFinite(e.updated) && Array.isArray(e.moves) &&
    e.moves.every((m) => typeof m === 'string' && UCI.test(m)) && (e.startFen === undefined || !fenProblem(e.startFen));
  return { at: +b.at || 0, archive: b.archive.filter(game), data: b.data };
}

// Puts a backup over what is there: its games join the archive (of a game in both, the later state stays); of the rest
// its values win, and what only this computer has stays.
const plain = (v) => v !== null && typeof v === 'object' && !Array.isArray(v);
const merge = (a, b) => (plain(a) && plain(b) ? { ...a, ...Object.fromEntries(Object.entries(b).map(([k, v]) => [k, merge(a[k], v)])) } : b);
export function restoreBackup(b) {
  for (const k of KEYS) if (plain(b.data[k])) localStorage.setItem(k, JSON.stringify(merge(read(k, {}), b.data[k])));
  return setArchive(JSON.stringify(mergeGames(loadArchive(), b.archive)));
}
