// Settings and the game archive, kept in localStorage (persisted by Electron in the user's profile folder).
import { START_FEN } from './engine/chess.js';

const SETTINGS_KEY = 'marblechess.settings.v1';
const ARCHIVE_KEY = 'marblechess.archive.v1';

export const DEFAULT_SETTINGS = {
  lang: 'en', quality: 'auto', camera: 'free', volume: 0.7, penSound: true, clockTick: true, fullscreen: false,
  showMoves: true, showLast: true, allowUndo: false, allowHints: false,
  style: 'classic', pieces: 'marble', board: 'marble', table: 'walnut', clock: 'digital', pen: 'ballpoint',
  setup: { color: 'white', level: 4, time: 'none', start: 'standard', n960: 518, fen: START_FEN },
};
// before 1.5 the table's surface came with the board design
const TABLE_OF_BOARD = { wood: 'felt', tournament: 'cloth', glass: 'slate' };

const read = (key, fallback) => {
  try { const v = JSON.parse(localStorage.getItem(key)); return v ?? fallback; } catch { return fallback; }
};

export function loadSettings() {
  const s = read(SETTINGS_KEY, {});
  return { ...DEFAULT_SETTINGS, table: TABLE_OF_BOARD[s.board] ?? 'walnut', ...s, setup: { ...DEFAULT_SETTINGS.setup, ...(s.setup || {}) } };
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
    // storage full: drop the oldest finished games rather than losing the current one
    const keep = all.slice(0, Math.max(10, Math.floor(all.length * 0.8)));
    localStorage.setItem(ARCHIVE_KEY, JSON.stringify(keep));
  }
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
