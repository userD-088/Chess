// Settings and the game archive, kept in localStorage (persisted by Electron in the user's profile folder).
import { START_FEN } from './engine/chess.js';

const SETTINGS_KEY = 'marblechess.settings.v1';
const ARCHIVE_KEY = 'marblechess.archive.v1';

// what a game helps with: chosen for each game in the new-game dialog, the last choice is kept for the next
const ASSIST = { showMoves: true, showLast: true, allowUndo: false, allowHints: false, liveAnalysis: true };
export const DEFAULT_SETTINGS = {
  lang: 'en', quality: 'auto', camera: 'free', volume: 0.7, penSound: true, clockTick: true, fullscreen: false, updates: true, cursor: 'normal', cursorChess: 2, cursor3d: 6, // pieces as the engine numbers them
  style: 'classic', pieces: 'marble', board: 'marble', table: 'walnut', clock: 'digital', pen: 'ballpoint',
  arrows: { better: 'solid', next: 'dashed' }, // how the analysis draws the better and the next move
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
    ...DEFAULT_SETTINGS, table: TABLE_OF_BOARD[s.board] ?? 'walnut', ...s,
    setup: { ...DEFAULT_SETTINGS.setup, ...(s.setup || {}), assist: { ...ASSIST, ...old, ...s.setup?.assist } },
  };
}
export const saveSettings = (s) => localStorage.setItem(SETTINGS_KEY, JSON.stringify(s));

// shortcut: whole archive is one JSON array in localStorage (~2 KB per game, room for thousands); move to files if it ever gets huge.
export const loadArchive = () => read(ARCHIVE_KEY, []);

export function saveEntry(entry) {
  const all = loadArchive().filter((e) => e.id !== entry.id);
  all.unshift(entry);
  all.sort((a, b) => b.updated - a.updated);
  try {
    localStorage.setItem(ARCHIVE_KEY, JSON.stringify(all));
  } catch {
    // storage full: drop imported games first, then the oldest own ones, rather than losing the current one
    const own = all.filter((e) => e.mode !== 'import');
    const keep = [...own, ...all.filter((e) => e.mode === 'import')].slice(0, Math.max(10, Math.floor(all.length * 0.8)));
    localStorage.setItem(ARCHIVE_KEY, JSON.stringify(keep));
  }
}

// Imported games go in only while the archive stays well under the storage limit (about 5 million characters), so
// there is always room left for the player's own games. False when they do not fit.
const IMPORT_BUDGET = 3_000_000;
export function addEntries(list) {
  const text = JSON.stringify([...list, ...loadArchive()]);
  if (text.length > IMPORT_BUDGET) return false;
  try { localStorage.setItem(ARCHIVE_KEY, text); return true; } catch { return false; }
}

// Set fields on several games without moving them (a field set to undefined is dropped by JSON).
export function patchEntries(ids, patch) {
  const set = new Set(ids);
  localStorage.setItem(ARCHIVE_KEY, JSON.stringify(loadArchive().map((e) => (set.has(e.id) ? { ...e, ...patch } : e))));
}

export function deleteEntries(ids) {
  const set = new Set(ids);
  localStorage.setItem(ARCHIVE_KEY, JSON.stringify(loadArchive().filter((e) => !set.has(e.id))));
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
const READING_KEY = 'marblechess.reading.v1';
export const loadReading = () => read(READING_KEY, {});
export const saveReading = (r) => localStorage.setItem(READING_KEY, JSON.stringify(r));
