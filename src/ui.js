// HTML overlay: menus, in-game HUD, dialogs, score-sheet reader, paper archive, replay controls. Pure DOM, no framework.
// Look: editorial. Serif display type, small-caps sans labels, hairlines, sharp corners, no glass or glow.
import { t, LANGS, getLang } from './i18n.js';
import { Position, BLACK, WHITE, KING, ROOK, START_FEN, fen960, fenProblem } from './engine/chess.js';
import { drawPaper, drawDiagram, pageCount, pageOfPly, PAPER_RATIO } from './paper.js';
import { PIECE_STYLES, PIECE_SETS, BOARD_SETS, TABLE_SETS } from './three/designs.js';
import { formatTime, CLOCK_TYPES, PENS } from './three/props.js';
import { ROOMS } from './three/stage.js';
import { AMBIENCES } from './sound.js';
import { VOICES } from './voice.js';
import { winPercent, formatEval, evalWords, eloFor, ERRORS } from './engine/analysis.js';
import { LEVEL_ELO } from './engine/search.js';
import { diagram, defs } from './book/markup.js';
import { outcome } from './stats.js';

export function h(tag, props = {}, ...kids) {
  const el = document.createElement(tag);
  for (const [k, v] of Object.entries(props || {})) {
    if (k.startsWith('on')) el.addEventListener(k.slice(2).toLowerCase(), v);
    else if (k === 'class') el.className = v;
    else if (k === 'html') el.innerHTML = v;
    else if (v !== false && v != null) el.setAttribute(k, v === true ? '' : v);
  }
  for (const kid of kids.flat(Infinity)) if (kid != null && kid !== false) el.append(kid instanceof Node ? kid : String(kid));
  return el;
}

const svg = (d) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
const ICON = {
  menu: svg('<path d="M3.5 8.5h17M3.5 15.5h17"/>'),
  sheet: svg('<path d="M6.5 3h8l4 4v14h-12z"/><path d="M14.5 3v4h4M9.5 11.5h6M9.5 15h6"/>'),
  undo: svg('<path d="M9 14 4 9l5-5"/><path d="M4 9h10.5a5.5 5.5 0 0 1 0 11H11"/>'),
  hint: svg('<path d="M9 18h6M10 21.5h4M12 2.5a6.5 6.5 0 0 0-3.7 11.9V16h7.4v-1.6A6.5 6.5 0 0 0 12 2.5z"/>'),
  view: svg('<path d="M3.5 12a8.5 8.5 0 1 0 2.6-6.1L3.5 8.5"/><path d="M3.5 3.5v5h5"/>'),
  flag: svg('<path d="M5 21.5V4M5 4.5h12.5l-2.2 4.2 2.2 4.3H5"/>'),
  first: svg('<path d="M6 5v14M18 6l-8 6 8 6z"/>'),
  prev: svg('<path d="M16 6l-8 6 8 6z"/>'),
  next: svg('<path d="M8 6l8 6-8 6z"/>'),
  last: svg('<path d="M18 5v14M6 6l8 6-8 6z"/>'),
  play: svg('<path d="M7 5l12 7-12 7z"/>'),
  pause: svg('<path d="M8 5v14M16 5v14"/>'),
  close: svg('<path d="M6 6l12 12M18 6 6 18"/>'),
  left: svg('<path d="M15 3.5 6.5 12l8.5 8.5"/>'),
  right: svg('<path d="M9 3.5l8.5 8.5L9 20.5"/>'),
  tick: svg('<path d="M5 12.5l4.5 4.5L19 7.5"/>'),
  chart: svg('<path d="M3.5 20.5h17"/><path d="M4.5 16l4.5-5.5 4 3.5 6.5-8"/>'),
  chat: svg('<path d="M4 5h16v10.5h-8.5L7 19.5v-4H4z"/>'),
  eye: svg('<path d="M2.5 12S6 5.8 12 5.8 21.5 12 21.5 12 18 18.2 12 18.2 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="2.8"/>'),
  camera: svg('<path d="M3.5 7.5h4L9.1 5h5.8l1.6 2.5h4v11.5h-17z"/><circle cx="12" cy="13" r="3.5"/>'),
  pen: svg('<path d="M4 20l1.2-4.6L16.6 4a1.9 1.9 0 0 1 2.7 0l.7.7a1.9 1.9 0 0 1 0 2.7L8.6 18.8z"/><path d="M14.6 6l3.4 3.4"/>'),
};

// The move classes: a coloured badge each (glyphs of our own), a name, and a line on what the class means.
const mark = (d) => `<svg viewBox="0 0 16 16" fill="currentColor">${d}</svg>`;
const MARK = {
  brilliant: '!!', great: '!', inaccuracy: '?!', mistake: '?', miss: '×', blunder: '??', start: '◇', pending: '…', retry: '↺',
  best: mark('<path d="M8 1.4l1.95 4.2 4.6.5-3.45 3.1 1 4.55L8 11.4l-4.1 2.35 1-4.55L1.45 6.1l4.6-.5z"/>'),
  excellent: mark('<path d="M8 1.3c.55 3.5 1.7 5.4 6.7 6.7-5 1.3-6.15 3.2-6.7 6.7C7.45 11.2 6.3 9.3 1.3 8 6.3 6.7 7.45 4.8 8 1.3z"/>'),
  good: mark('<path d="M3.2 8.6l3.1 3L12.8 4.8" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"/>'),
  book: mark('<path d="M1.8 3.6c2-.7 3.9-.5 5.6.7v9.2c-1.7-1.1-3.6-1.3-5.6-.7zM14.2 3.6c-2-.7-3.9-.5-5.6.7v9.2c1.7-1.1 3.6-1.3 5.6-.7z"/>'),
};
const CLASS_LABEL = { best: 'bestMove', good: 'coachGood', book: 'bookMove' };
const classLabel = (k) => t(CLASS_LABEL[k] || k);
// the worksheet's own marks: a printed star for the difficulty, and the trainer's pencil tick on a solved puzzle
const STAR = '<svg viewBox="0 0 10 10"><path d="M5 .7l1.25 2.75 3 .33-2.24 2.03.62 2.96L5 7.27 2.37 8.77l.62-2.96L.75 3.78l3-.33z"/></svg>';
// a little jitter for marks drawn by hand
const jit = (i) => (Math.sin(i * 12.9898 + 4.1) * 43758.5453 % 1) * 1.4;
// a chess mark from a mean of 1 (best) to 6: the signs of the move annotations, the same in every language
const MARKS = ['!!', '!', '!?', '?!', '?', '??'];
const markOf = (g) => Math.min(6, Math.max(1, Math.round(g)));
const gradeText = (g) => (g == null ? '·' : MARKS[markOf(g) - 1]);
const TICK = '<svg viewBox="0 0 44 34"><path d="M3.5 18.5c3.2 1.4 6.6 5.4 9.6 11.6 2.4-6.3 9-17 27.2-26.4" fill="none" stroke="currentColor" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const NOTABLE = ['brilliant', 'great', 'inaccuracy', 'mistake', 'miss', 'blunder']; // marked in the move list and graph
const badge = (k, small) => {
  const g = MARK[k] ?? '', el = h('span', { class: 'badge k-' + k + (small ? ' sm' : ''), 'aria-hidden': 'true' });
  if (g.startsWith('<svg')) el.innerHTML = g; else el.textContent = g;
  return el;
};
// How the analysis draws its arrows on the board, and a small picture of each for the panel and the settings.
export const ARROW_STYLES = ['solid', 'dashed', 'dotted', 'pulse', 'off'];
const arrowIcon = (style) => `<svg viewBox="0 0 26 10" class="arr arr-${style}"><path d="M1.5 5h15" stroke="currentColor" stroke-width="2.2" ${
  { dashed: 'stroke-dasharray="4 2.6"', dotted: 'stroke-dasharray="0.1 3.5" stroke-linecap="round" stroke-width="2.6"' }[style] ?? ''}/><path d="M16 1.2L24.5 5 16 8.8z" fill="currentColor"/>${
  style === 'off' ? '<path d="M5 9.5L21 .5" stroke="currentColor" stroke-width="1.2"/>' : ''}</svg>`;
// The same badge as a picture for the 3D board, with a light rim so it stands out on dark and light squares.
export function badgeCanvas(k) {
  const c = document.createElement('canvas'), x = c.getContext('2d'), S = 128, g = MARK[k];
  c.width = c.height = S;
  x.fillStyle = getComputedStyle(document.documentElement).getPropertyValue('--' + k).trim() || '#5f5a52';
  x.shadowColor = 'rgba(0, 0, 0, 0.5)'; x.shadowBlur = 10; x.shadowOffsetY = 3;
  x.beginPath(); x.arc(S / 2, S / 2, S / 2 - 12, 0, Math.PI * 2); x.fill();
  x.shadowColor = 'transparent';
  x.strokeStyle = 'rgba(255, 253, 247, 0.92)'; x.lineWidth = 5; x.stroke();
  x.fillStyle = x.strokeStyle = '#0b0b0c';
  if (g.startsWith('<svg')) {
    x.translate(S / 2 - 28, S / 2 - 28); x.scale(3.5, 3.5); // the 16-unit glyph
    const p = new Path2D(/ d="([^"]+)"/.exec(g)[1]);
    if (g.includes('stroke=')) { x.lineWidth = 2.3; x.lineCap = x.lineJoin = 'round'; x.stroke(p); } else x.fill(p);
  } else {
    x.font = `700 ${g.length > 1 ? 50 : 60}px Jost, sans-serif`; x.letterSpacing = '-3px';
    x.textAlign = 'center'; x.textBaseline = 'middle';
    x.fillText(g, S / 2, S / 2 + 3);
  }
  return c;
}

// A time control is 'none' or 'minutes+increment' (seconds per move), e.g. '3+2'.
export const parseTc = (s) => { const m = /^(\d+)\+(\d+)$/.exec(s || ''); return m ? [+m[1], +m[2]] : null; };
const TC_GROUPS = [['tcBullet', ['1+0', '2+1']], ['tcBlitz', ['3+0', '3+2', '5+0']], ['tcRapid', ['10+0', '10+5', '15+10']], ['tcClassical', ['30+0', '30+20']]];
const MINUTES = [1, 2, 3, 4, 5, 6, 8, 10, 12, 15, 20, 25, 30, 40, 45, 60, 90, 120, 180];
const INCREMENTS = [0, 1, 2, 3, 5, 8, 10, 15, 20, 30, 45, 60];
// named by the expected game length (base + 40 moves of increment), as chess sites do
const tcBand = ([m, i]) => { const est = m * 60 + 40 * i; return t(est < 180 ? 'tcBullet' : est < 480 ? 'tcBlitz' : est < 1500 ? 'tcRapid' : 'tcClassical'); };

const levelBand = (n) => t(n <= 3 ? 'diff1' : n <= 6 ? 'diff2' : n <= 8 ? 'diff3' : 'diff4');
const resultText = (r) => r.replace('1/2-1/2', '½-½');
const matches = (e, f) => f === 'all' || (f === 'marked' ? !!e.marked : (f === 'ongoing') === !e.result);

export class UI {
  constructor(root) {
    this.root = root;
    this.layer = h('div', { class: 'layer hidden' });
    this.hudEl = h('div', { class: 'hud hidden' });
    this.toastEl = h('div', { class: 'toast', role: 'status' });
    this.dialogEl = h('div', { class: 'dialog-layer hidden' });
    this.busyEl = h('div', { class: 'busy', role: 'status' });
    this.captionEl = h('div', { class: 'caption' });
    root.append(this.captionEl, this.hudEl, this.layer, this.dialogEl, this.toastEl, this.busyEl);
    this.render = null;
    this.keys = null;
  }

  // Re-render whatever is showing (used after a language change).
  refresh() {
    if (this.render) this.render();
    if (this.hudRender) this.hudRender();
  }

  // kind: 'veil': left column over the dimmed scene · 'band': strip at the bottom, the scene stays usable
  // · 'desk': full screen. keys(e) may handle a keydown and return true.
  panel(build, kind = 'veil', keys = null) {
    this.keys = keys;
    this.render = () => {
      this.observer?.disconnect();
      this.layer.className = 'layer is-' + kind;
      this.layer.replaceChildren(...[build()].flat().filter(Boolean));
    };
    this.render();
  }

  closePanel() {
    this.observer?.disconnect();
    this.render = null;
    this.keys = null;
    this.layer.replaceChildren();
    this.layer.className = 'layer hidden';
  }

  get panelOpen() { return !!this.render; }

  // What is showing now, as a function that puts it back (the reader opens over the game-over card).
  snapshot() {
    const { render, keys } = this;
    return render && (() => { this.keys = keys; this.render = render; render(); });
  }

  // ---------- main menu ----------
  showMain({ canContinue, continueInfo, onContinue, update, onPlay, onDaily, dailyInfo, onTraining, onBook, onArchive, onStats, onSettings, onQuit }) {
    this.panel(() => {
      const n = counter();
      return h('div', { class: 'page main' },
        h('div', { class: 'overline' }, t('tagline')),
        h('h1', { class: 'title brand' }, 'Marble', h('br'), h('em', {}, 'Chess')),
        h('nav', { class: 'items' },
          canContinue && item(n(), t('continueGame'), onContinue, continueInfo),
          item(n(), t('newGame'), onPlay),
          item(n(), t('daily'), onDaily, dailyInfo),
          item(n(), t('training'), onTraining),
          item(n(), t('book'), onBook),
          item(n(), t('archive'), onArchive),
          item(n(), t('statistics'), onStats),
          item(n(), t('settings'), onSettings)),
        // a newer release: its page opens in the browser (electron/main.cjs lets only that out)
        update() && h('a', { class: 'update-note', href: update().url, target: '_blank', rel: 'noopener' }, t('updateNote', { v: update().version })),
        onQuit && h('button', { class: 'link quit', onclick: onQuit }, t('quit')));
    });
  }

  // What a line of the main menu opens: a list of its own, items as [label, onclick, sub], and the way back below it.
  showMenu(title, items, onBack) {
    this.panel(() => {
      const n = counter();
      return h('div', { class: 'page main' },
        h('div', { class: 'overline' }, 'Marble Chess'),
        h('h1', { class: 'title' }, title),
        h('nav', { class: 'items' + (items.length > 8 ? ' many' : '') }, items.map(([label, onclick, sub]) => item(n(), label, onclick, sub))),
        h('button', { class: 'link quit', onclick: onBack }, t('back')));
    }, 'veil', escTo(onBack));
  }

  // The game the board replays behind the menu, named in the corner (null: none).
  caption(text) { this.captionEl.textContent = text ?? ''; this.captionEl.classList.toggle('on', !!text); }

  // Shown instead of the menu when the game cannot run (no WebGL 2).
  showMessage(text) {
    this.panel(() => h('div', { class: 'page' },
      h('div', { class: 'overline' }, t('tagline')),
      h('h1', { class: 'title brand' }, 'Marble', h('br'), h('em', {}, 'Chess')),
      h('p', { class: 'message' }, text)));
  }

  // ---------- new game setup ----------
  // cb.onPreview(fen) shows the chosen start position on the 3D board
  // kind: 'blind' (blindfold chess), which asks for the opponent here too, '' a usual game
  showSetup(mode, setup, cb, kind = '') {
    const { onStart, onBack, onPreview } = cb, s = { ...setup, assist: { ...setup.assist } };
    if (fenProblem(s.fen || '')) s.fen = START_FEN; // settings come from storage
    if (!Object.hasOwn(RULES, s.rule)) s.rule = '';
    const again = (m, x = s) => this.showSetup(m, x, cb, kind);
    if (s.start === '960') s.n960 = roll960(); // a fresh shuffle for every new game; the number field picks a given one
    const edit = () => this.showEditor(s.fen, {
      onDone: (fen) => { s.fen = fen; again(mode); },
      onBack: () => again(mode),
    });
    // tabs: the game itself · its rules (start position, extra rule) · its clock · what it helps with: on one page they
    // would be too tall for a laptop. Everything is kept for the next game.
    const tabs = mode === 'ai' ? ['game', 'rules', 'clock', 'assist'] : mode === 'online' ? ['game', 'clock'] : ['rules', 'clock', 'assist'];
    this.panel(() => {
      if (!tabs.includes(this.setupTab)) this.setupTab = tabs[0];
      const on = this.setupTab, fields = [];
      const names = { game: t('tab_game'), rules: t('tab_rules'), clock: t('timeControl'), assist: t('tab_assist') };
      const over = h('div', { class: 'overline' }); // names the extra rule, which stays chosen for the next game too
      const heading = () => { over.textContent = [t(mode === 'online' ? 'online' : 'newGame'), s.rule && t(RULES[s.rule])].filter(Boolean).join(' · '); };
      heading();
      const tab = (k) => h('button', {
        class: 'tab' + (k === on ? ' on' : ''), role: 'tab', 'aria-selected': String(k === on), onclick: () => { this.setupTab = k; this.render(); },
      }, names[k]);
      const help = (k, hint = t(k + 'Hint')) => hinted(t(k), hint, check(t(k), s.assist[k], (v) => { s.assist[k] = v; }));
      if (on === 'assist') {
        fields.push(...(kind === 'blind' ? [help('showLast')] : [help('showMoves'), help('showLast'), help('showHanging')]), help('allowUndo'), help('allowHints', mode === 'ai' ? undefined : t('allowHintsPvp')), help('liveAnalysis'));
      }
      if (on === tabs[0] && kind === 'blind') {
        fields.push(field(t('opponent'), choice([['ai', t('computer')], ['pvp', t('twoPlayers')]], mode, (m) => again(m))));
      }
      if (on === 'game') {
        fields.push(field(t('yourColor'), choice([['white', t('white')], ['black', t('black')], ['random', t('random')]], s.color,
          (v) => { s.color = v; }, { deco: (v) => h('span', { class: 'disc ' + v }) })));
      }
      if (on === 'game' && mode === 'ai') {
        const band = h('em', {}, levelBand(s.level));
        fields.push(field([h('span', {}, t('difficulty')), band], choice(LEVEL_ELO.slice(1).map((elo, i) => [i + 1, String(elo)]), s.level,
          (v) => { s.level = v; band.textContent = levelBand(v); }, { cls: 'levels', label: (v) => t('level', { n: LEVEL_ELO[v] }) })));
        // the computer's character: how it likes to play, at any strength
        const style = s.style ?? 'balanced', charNote = h('em', {}, t('charHint_' + style));
        fields.push(field([h('span', {}, t('char')), charNote], choice(['balanced', 'attacker', 'defender', 'endgame'].map((k) => [k, t('char_' + k)]), style,
          (v) => { s.style = v; charNote.textContent = t('charHint_' + v); })));
      }
      if (on === 'clock') {
        const tcName = h('em');
        fields.push(field([h('span', {}, t('timeControl')), tcName], clockPicker(s.time, (v) => { s.time = v; }, tcName)));
      }
      if (on === 'rules' || (on === 'game' && mode === 'online')) {
        const startName = h('em'), rule = h('p', { class: 'ed-hint rule' });
        const explain = () => { rule.textContent = s.rule ? t(RULES[s.rule] + 'Hint') : ''; rule.hidden = !s.rule; heading(); };
        explain();
        fields.push(field([h('span', {}, t('startPos')), startName], startPicker(s, startName, onPreview, edit)),
          field(t('extraRule'), [choice([['', t('noRule')], ...Object.entries(RULES).map(([k, name]) => [k, t(name)])], s.rule ?? '', (v) => { s.rule = v; explain(); }), rule]));
      }
      return h('div', { class: 'page' }, over,
        h('h1', { class: 'title' }, t(kind || ({ ai: 'playComputer', online: 'hostGame' }[mode] ?? 'twoPlayers'))),
        h('div', { class: 'tablist set-tabs', role: 'tablist' }, tabs.map(tab)),
        h('div', { class: 'fields' + (on === 'assist' ? ' set-rows' : ''), role: 'tabpanel' }, fields),
        h('div', { class: 'actions' },
          h('button', { class: 'primary', onclick: () => onStart({ ...s }, mode) }, t(mode === 'online' ? 'createGame' : 'start')),
          h('button', { class: 'link', onclick: onBack }, t('back'))));
    }, 'veil', escTo(onBack));
  }

  // ---------- position editor: the archive's diagram, a piece palette and the FEN ----------
  // Pick a piece (or the eraser) and click or brush over squares; a right click clears. A king moves rather than doubles.
  showEditor(fen, { onDone, onBack }) {
    const pos = new Position(fenProblem(fen) === 'fenBad' ? START_FEN : fen);
    let brush = PAWN_W;
    this.panel(() => {
      const size = 400, dpr = Math.min(2, devicePixelRatio || 1);
      const cv = h('canvas', { class: 'ed-board', width: size * dpr, height: size * dpr });
      const ctx = cv.getContext('2d');
      const fenEl = h('input', { class: 'fen-input', spellcheck: 'false', 'aria-label': 'FEN' });
      const problem = h('div', { class: 'ed-problem', role: 'status' });
      const done = h('button', { class: 'primary', onclick: () => onDone(editorFen(pos)) }, t('usePos'));
      const sync = () => {
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        drawDiagram(ctx, 0, 0, size, pos.board);
        const f = editorFen(pos), p = fenProblem(f);
        fenEl.value = f;
        problem.textContent = p ? t(p) : '';
        done.disabled = !!p;
      };
      let paint = null, last = -1;
      const sqAt = (e) => {
        const r = cv.getBoundingClientRect(), f = Math.floor(((e.clientX - r.left) / r.width) * 8), k = Math.floor(((e.clientY - r.top) / r.height) * 8);
        return f >= 0 && f < 8 && k >= 0 && k < 8 ? k * 16 + f : -1;
      };
      const put = (sq) => {
        if (sq < 0 || sq === last) return;
        last = sq;
        if ((paint & 7) === KING) pos.board.forEach((x, i) => { if (x === paint) pos.board[i] = 0; });
        pos.board[sq] = paint;
        sync();
      };
      cv.addEventListener('pointerdown', (e) => {
        const sq = sqAt(e);
        if (sq < 0) return;
        cv.setPointerCapture(e.pointerId);
        paint = e.button === 2 || pos.board[sq] === brush ? 0 : brush; // clicking the same piece again takes it off
        last = -1;
        put(sq);
      });
      cv.addEventListener('pointermove', (e) => { if (paint !== null && e.buttons) put(sqAt(e)); });
      cv.addEventListener('pointerup', () => { paint = null; });
      cv.addEventListener('contextmenu', (e) => e.preventDefault());
      fenEl.addEventListener('change', () => {
        const text = fenEl.value.trim();
        if (fenProblem(text) === 'fenBad') { problem.textContent = t('fenBad'); return; }
        pos.setFen(text);
        this.render(); // the side to move may have changed
      });
      const pal = (p) => h('button', {
        class: 'pal' + (p === brush ? ' on' : ''), 'aria-label': p ? t(p & BLACK ? 'black' : 'white') + ' ' + t('pc_' + (p & 7)) : t('eraser'),
        'aria-pressed': String(p === brush),
        onclick: (e) => {
          brush = p;
          for (const b of e.currentTarget.closest('.palette').children) { b.classList.toggle('on', b === e.currentTarget); b.setAttribute('aria-pressed', String(b === e.currentTarget)); }
        },
      }, p ? h('span', { class: 'pc ' + (p & BLACK ? 'b' : 'w') }, GLYPH[p & 7] + '\uFE0E') : h('span', { class: 'pc', html: ICON.close }));
      const setTo = (f) => { pos.setFen(f); this.render(); };
      const el = h('div', { class: 'editor' },
        h('div', { class: 'ed-photo' }, cv),
        h('div', { class: 'ed-side' },
          h('div', { class: 'overline' }, t('newGame')),
          h('h1', { class: 'title' }, t('setUpPos')),
          h('p', { class: 'ed-hint' }, t('editHint')),
          h('div', { class: 'palette' }, [1, 2, 3, 4, 5, 6].reverse().flatMap((k) => [pal(k), pal(k | BLACK)]), pal(0)),
          h('div', { class: 'ed-row' },
            h('button', { class: 'link', onclick: () => setTo(START_FEN) }, t('basePos')),
            h('button', { class: 'link', onclick: () => setTo('4k3/8/8/8/8/8/8/4K3 w - - 0 1') }, t('clearBoard'))),
          field(t('toMove'), choice([[WHITE, t('white')], [BLACK, t('black')]], pos.side, (v) => { pos.side = v; sync(); })),
          fenEl, problem,
          h('div', { class: 'actions' }, done, h('button', { class: 'link', onclick: onBack }, t('back')))));
      sync();
      return el;
    }, 'desk', escTo(onBack));
  }

  // ---------- settings ----------
  // Three tabs: general (language, screen) · table (pieces, board, table, clock, pen) · room and sound. Changes apply at once; the
  // scene to the right shows them. What a game helps with is chosen for each game in the new-game dialog.
  // backup: { save, load } in the desktop app, which keeps a backup in a file
  showSettings(settings, onChange, onBack, onArrange, backup, onCredits) {
    const set = (k) => (v) => onChange(k, v);
    const opts = (list, prefix) => list.map((k) => [k, t(prefix + k)]);
    const tabs = {
      general: () => [
        row(t('language'), select(LANGS.map((l) => [l.code, l.name]), settings.lang, set('lang'), t('language'))),
        row(t('fullscreen') + ' · F11', Object.assign(check(t('fullscreen'), !!settings.fullscreen, set('fullscreen')), { id: 'fullscreen-check' })),
        row(t('updates'), check(t('updates'), settings.updates, set('updates'))),
        backup && row(t('backup'), h('div', { class: 'backup' }, h('button', { class: 'link', onclick: backup.save }, t('backupSave')),
          h('button', { class: 'link', onclick: backup.load }, t('backupLoad')))),
        row(t('graphics'), choice([['auto', t('qAuto')], ['low', t('qLow')], ['medium', t('qMedium')], ['high', t('qHigh')], ['ultra', t('qUltra')]], settings.quality, set('quality'))),
        row(t('camera'), choice([['free', t('camFree')], ['fixed', t('camFixed')], ['auto', t('camAuto')]], settings.camera, set('camera'))),
        row(t('cursor'), choice([['normal', t('cur_normal')], ['system', t('cur_system')]], settings.cursor, (v) => onChange('cursor', v))),
        hinted(t('premoves'), t('premovesHint'), check(t('premoves'), settings.premoves, set('premoves'))),
        ...['better', 'next'].map((kind) => row(t(kind === 'better' ? 'arrowBetter' : 'arrowNext'), choice(ARROW_STYLES.map((v) => [v, v === 'off' ? t('arr_off') : '']),
          settings.arrows[kind], (v) => onChange('arrows', { ...settings.arrows, [kind]: v }),
          { cls: 'arrows ' + kind, deco: (v) => v !== 'off' && h('i', { html: arrowIcon(v) }), label: (v) => t('arr_' + v) }))),
      ],
      table: () => [
        row(t('pieceStyle'), choice(opts(PIECE_STYLES, 'st_'), settings.style, set('style'))),
        row(t('pieceSet'), choice(opts(PIECE_SETS, 'p_'), settings.pieces, set('pieces'), { deco: (v) => h('i', { class: 'sw p-' + v }) })),
        row(t('boardSet'), choice(opts(BOARD_SETS, 'b_'), settings.board, set('board'), { deco: (v) => h('i', { class: 'sw b-' + v }) })),
        row(t('tableSet'), choice(opts(TABLE_SETS, 't_'), settings.table, set('table'), { deco: (v) => h('i', { class: 'sw t-' + v }) })),
        row(t('clockType'), choice(opts(CLOCK_TYPES, 'clk_'), settings.clock, set('clock'))),
        row(t('penType'), choice(opts(PENS, 'pen_'), settings.pen, set('pen'))),
        row(t('tableLayout'), h('button', { class: 'link', onclick: onArrange }, t('arrange'))),
      ],
      sound: () => [
        row(t('room'), choice(opts(Object.keys(ROOMS), 'rm_'), settings.room, set('room'))),
        row(t('ambience'), choice(opts(['off', ...Object.keys(AMBIENCES)], 'amb_'), settings.ambience, set('ambience'))),
        row(t('ambienceVolume'), volume(settings.ambienceVolume, set('ambienceVolume'), t('ambienceVolume'))),
        row(t('volume'), volume(settings.volume, set('volume'), t('volume'))),
        row(t('penSound'), check(t('penSound'), settings.penSound, set('penSound'))),
        row(t('clockTick'), check(t('clockTick'), settings.clockTick, set('clockTick'))),
        hinted(t('voice'), t('voiceHint'), choice(opts(VOICES, 'voice_'), settings.voice, set('voice'))),
      ],
    };
    const show = (k) => { this.settingsTab = k; this.render(); };
    this.settingsTab ??= 'general';
    this.panel(() => h('div', { class: 'page settings' },
      h('div', { class: 'overline' }, 'Marble Chess'),
      h('h1', { class: 'title' }, t('settings')),
      h('div', { class: 'tablist set-tabs', role: 'tablist' }, Object.keys(tabs).map((k) => h('button', {
        class: 'tab' + (k === this.settingsTab ? ' on' : ''), role: 'tab', 'aria-selected': String(k === this.settingsTab), onclick: () => show(k),
      }, t('tab_' + k)))),
      h('div', { class: 'fields set-rows', role: 'tabpanel' }, tabs[this.settingsTab]()),
      h('div', { class: 'actions' }, h('button', { class: 'link', onclick: onBack }, t('back')), h('button', { class: 'link', onclick: onCredits }, t('credits')))),
    'veil', (e) => {
      if (e.key === 'Escape') { onBack(); return true; }
      // Ctrl + Tab / Ctrl + PageDown step through the tabs, as in a browser
      const d = (e.ctrlKey && (e.key === 'Tab' || e.key === 'PageDown' || e.key === 'PageUp')) ? (e.key === 'PageUp' || e.shiftKey ? -1 : 1) : 0;
      if (!d) return false;
      const keys = Object.keys(tabs);
      show(keys[(keys.indexOf(this.settingsTab) + d + keys.length) % keys.length]);
      return true;
    });
  }

  // where the pictures, sounds and programs in the game come from, and their licences
  showCredits(text, onBack) {
    this.panel(() => h('div', { class: 'page settings' },
      h('div', { class: 'overline' }, 'Marble Chess'),
      h('h1', { class: 'title' }, t('credits')),
      h('pre', { class: 'fields credits', tabindex: 0 }, text),
      h('div', { class: 'actions' }, h('button', { class: 'link', onclick: onBack }, t('back')))),
    'veil', (e) => { if (e.key !== 'Escape') return false; onBack(); return true; });
  }

  // ---------- pause ----------
  showPause({ title, onResume, onToBook, onSettings, onArchive, onBook, onMainMenu, onNewGame }) {
    this.panel(() => {
      const n = counter();
      return h('div', { class: 'page' },
        h('div', { class: 'overline' }, 'Marble Chess'),
        h('h1', { class: 'title' }, title || t('paused')),
        h('nav', { class: 'items' },
          item(n(), t('resume'), onResume),
          onToBook && item(n(), t('toBook'), onToBook),
          onNewGame && item(n(), t('newGame'), onNewGame),
          onArchive && item(n(), t('archive'), onArchive),
          onBook && item(n(), t('book'), onBook),
          item(n(), t('settings'), onSettings),
          item(n(), t('mainMenu'), onMainMenu)));
    });
  }

  // ---------- game over: a title card at the bottom, the final position stays in view ----------
  showGameOver({ title, subtitle, outcome, stamp, note, onRematch, onToBook, onReview, onMainMenu, onClose }) {
    this.panel(() => h('div', { class: 'band ' + outcome },
      h('div', { class: 'band-text' },
        h('div', { class: 'overline' }, subtitle),
        h('h1', { class: 'title' }, title),
        note && h('p', { class: 'band-note' }, note)),
      stamp && h('div', { class: 'stamp' }, stamp),
      h('div', { class: 'actions' },
        onRematch && h('button', { class: 'primary', onclick: onRematch }, t('rematch')),
        onToBook && h('button', { class: 'link', onclick: onToBook }, t('toBook')),
        h('button', { class: onRematch ? 'link' : 'primary', onclick: onReview }, t('analyse')),
        h('button', { class: 'link', onclick: onMainMenu }, t('mainMenu'))),
      h('button', { class: 'close', title: t('close'), 'aria-label': t('close'), onclick: onClose, html: ICON.close })),
    'band');
  }

  // The end of a line in the opening trainer: how it went, when it comes back. o: { ok, title, subtitle, onNext, onAgain, onBack, onClose }
  showDrillDone(o) {
    this.panel(() => h('div', { class: 'band ' + (o.ok ? 'win' : 'draw') },
      h('div', { class: 'band-text' },
        h('div', { class: 'overline' }, o.subtitle),
        h('h1', { class: 'title' }, o.title)),
      h('div', { class: 'actions' },
        o.onNext && h('button', { class: 'primary', onclick: o.onNext }, t(o.labels?.[0] ?? 'dr_next')),
        h('button', { class: o.onNext ? 'link' : 'primary', onclick: o.onAgain }, t('dr_again')),
        h('button', { class: 'link', onclick: o.onBack }, t(o.labels?.[1] ?? (o.toBook ? 'toBook' : 'dr_toTraining')))),
      h('button', { class: 'close', title: t('close'), 'aria-label': t('close'), onclick: o.onClose, html: ICON.close })),
    'band');
  }

  // ---------- online ----------
  // A game with someone elsewhere: create one (and pass its code on) or enter the code you were given.
  // o: { name, code, error, onName(text), onHost, onJoin(text) → false when it is no code, onCheck, onBack }
  // Returns view({ probe, checking, diag, report }) for the meeting points as seen from here (main.js checkRelays).
  showOnline(o) {
    let st = { probe: null }, open = false, box = null;
    const copy = async () => { try { await navigator.clipboard.writeText(st.report); this.toast(t('netCopied')); } catch { getSelection().selectAllChildren(box.querySelector('pre')); } };
    const paint = () => {
      if (!box) return;
      const p = st.probe, up = p?.filter((r) => r.open != null) ?? [], pings = up.map((r) => r.ping).filter((x) => x != null);
      const none = !!st.diag && st.diag.key !== 'ok';
      box.className = 'net-check ' + (none ? 'warn' : up.length ? 'ok' : 'wait');
      box.replaceChildren(...[
        h('div', { class: 'net-status', role: 'status' }, h('i', { class: 'net-dot' }),
          h('span', {}, !p ? t('relaysWait') : none ? t('relaysNone') : t('relaysUp', { n: up.length, m: p.length }) + (pings.length ? ' · ' + t('pingMs', { n: Math.min(...pings) }) : '')),
          st.report && h('button', { class: 'link', 'aria-expanded': String(open), onclick: () => { open = !open; paint(); } }, t('netDetails'))),
        st.checking && h('p', { class: 'net-diag' }, t('netChecking')),
        none && h('p', { class: 'net-diag', role: 'alert' }, t('diag_' + st.diag.key, { proxy: st.diag.proxy }), st.diag.issuer && h('small', {}, t('certBy', { issuer: st.diag.issuer }))),
        open && st.report && h('pre', { class: 'net-report' }, st.report),
        (open || none) && st.report && h('div', { class: 'net-acts' },
          h('button', { class: 'link', onclick: copy }, t('netCopy')), h('button', { class: 'link', onclick: o.onCheck }, t('netRetry')))].filter(Boolean));
    };
    this.panel(() => {
      const name = h('input', { class: 'fen-input net-name', maxlength: 20, value: o.name, spellcheck: 'false', placeholder: t('nameHint'), 'aria-label': t('yourName') });
      name.addEventListener('change', () => o.onName(name.value));
      const code = h('input', { class: 'fen-input net-input', value: o.code, spellcheck: 'false', autocomplete: 'off', placeholder: 'XXXX-XXXX-XXXX-XXXX', 'aria-label': t('enterCode') });
      const problem = h('div', { class: 'ed-problem', role: 'alert' }, o.error || '');
      const join = () => { o.onName(name.value); if (!o.onJoin(code.value)) { problem.textContent = t('codeBad'); code.focus(); } };
      code.addEventListener('keydown', (e) => { if (e.key === 'Enter') join(); });
      box = h('div', { class: 'net-check' });
      paint();
      return h('div', { class: 'page online' },
        h('div', { class: 'overline' }, t('online')),
        h('h1', { class: 'title' }, t('playOnline')),
        h('p', { class: 'message' }, t('onlineIntro')),
        box,
        field(t('yourName'), name),
        h('nav', { class: 'items' },
          item('01', t('hostGame'), () => { o.onName(name.value); o.onHost(); }, t('hostGameSub')),
          item('02', t('openGames'), () => { o.onName(name.value); o.onOpen(); }, t('openSub'))),
        field(t('enterCode'), h('div', { class: 'net-join' }, code, h('button', { class: 'primary', onclick: join }, t('join')))),
        problem,
        h('div', { class: 'actions' }, h('button', { class: 'link', onclick: o.onBack }, t('back')),
          h('button', { class: 'link', onclick: () => this.info(t('onlineHowTitle'), t('onlineHow')) }, t('onlineHowLink'))));
    }, 'veil', escTo(o.onBack));
    return (next) => { st = next; paint(); };
  }

  // The open games, a row each. o: { error, onTake(game), onOffer, onSafety, onBack }. Returns { games(list), live(n, of) }.
  showOpen(o) {
    const rows = new Map(); // by the game's key, each kept while its game is listed: the focus stays where it is
    let games = [], up = null, seeking = true, el = {};
    const row = (g) => {
      const tc = [g.base / 60000, g.inc / 1000];
      const color = { w: 'white', b: 'black', r: 'random' }[g.you];
      const start = { 960: 'chess960', custom: 'customPos' }[g.start];
      return item(h('span', { class: 'disc ' + color }), g.base ? tc.join(' + ') : `${t('timeControl')}: ${t('noClock')}`, () => o.onTake(g),
        [g.base && tcBand(tc), `${t('yourColor')}: ${t(color)}`, start && t(start), g.rule && t(RULES[g.rule])].filter(Boolean).join(' · '));
    };
    const paint = () => {
      for (const [key, r] of rows) if (!games.some((g) => g.key === key)) { r.remove(); rows.delete(key); }
      for (const g of games) { if (!rows.has(g.key)) rows.set(g.key, row(g)); if (!rows.get(g.key).isConnected) el.list.append(rows.get(g.key)); }
      el.list.hidden = !games.length;
      el.note.textContent = games.length ? '' : t(seeking ? 'openSeek' : 'openNone');
      if (up) el.live.textContent = t('relaysLive', { n: up[0], m: up[1] });
      el.live.classList.toggle('warn', up?.[0] === 0);
    };
    this.panel(() => {
      el = { list: h('nav', { class: 'items open-list', 'aria-label': t('openGames') }), note: h('p', { class: 'net-step', role: 'status' }), live: h('p', { class: 'net-live' }) };
      rows.clear();
      const page = h('div', { class: 'page online open' },
        h('div', { class: 'overline' }, t('online')),
        h('h1', { class: 'title' }, t('openGames')),
        h('p', { class: 'message' }, t('openIntro')),
        o.error && h('div', { class: 'ed-problem', role: 'alert' }, o.error),
        el.list, el.note, el.live,
        h('button', { class: 'link net-how', onclick: o.onSafety }, t('safety')),
        h('div', { class: 'actions' }, h('button', { class: 'primary', onclick: o.onOffer }, t('openOffer')), h('button', { class: 'link', onclick: o.onBack }, t('back'))));
      paint();
      return page;
    }, 'veil', escTo(o.onBack));
    setTimeout(() => { seeking = false; paint(); }, 9000); // by then every game called out has been heard
    return { games: (list) => { games = list; paint(); }, live: (n, of) => { up = [n, of]; paint(); } };
  }

  // On the way to the other side: the host's code to pass on (none in an open game), and how far it got.
  // o: { code, open, host, step, onCancel }. Returns step(name) for the next stage, and step.live(n, of) for the meeting
  // points reached.
  showWaiting(o) {
    const note = h('p', { class: 'net-step', role: 'status' }), live = h('p', { class: 'net-live' });
    const step = (k) => { note.textContent = t('net_' + k); note.classList.toggle('warn', k === 'offline' || k === 'clock'); };
    step.live = (n, of) => { live.textContent = t('relaysLive', { n, m: of }); live.classList.toggle('warn', !n); };
    step(o.step ?? 'relays');
    const copy = async () => { try { await navigator.clipboard.writeText(o.code); this.toast(t('codeCopied')); } catch { this.toast(o.code, 8000); } };
    this.panel(() => h('div', { class: 'page online' },
      h('div', { class: 'overline' }, t('online')),
      h('h1', { class: 'title' }, t(o.host ? 'waitTitle' : 'joinTitle')),
      o.host && h('p', { class: 'message' }, t(o.open ? 'openWaitHint' : 'waitHint')),
      !o.open && h('div', { class: 'net-code' }, o.code),
      o.host && !o.open && h('div', { class: 'net-copy' }, h('button', { class: 'link', onclick: copy }, t('copyCode'))),
      h('div', { class: 'net-wait' }, h('i', { class: 'ld-line' }), note), live,
      h('div', { class: 'actions' }, h('button', { class: 'link', onclick: o.onCancel }, t('cancel')))),
    'veil', escTo(o.onCancel));
    return step;
  }

  // The link to the opponent is gone in the middle of the game: claim the win, or leave the game without a result.
  // Esc does not close it: the question stays until it is answered. o: { title, hint, onClaim, onLeave }
  showNetLost(o) {
    this.panel(() => h('div', { class: 'band lost' },
      h('div', { class: 'band-text' },
        h('h1', { class: 'title' }, o.title),
        h('p', { class: 'band-note' }, o.hint)),
      h('div', { class: 'actions' },
        h('button', { class: 'primary', onclick: o.onClaim }, t('claimWin')),
        h('button', { class: 'link', onclick: o.onLeave }, t('leaveOpen')))),
    'band', (e) => e.key === 'Escape');
  }

  // ---------- archive: a filing cabinet ----------
  // A wooden cabinet per year with a drawer for every month. The open drawer's games lie on the desk in a folder per
  // day, each a score sheet with its final position clipped on. Click selects (Ctrl / Shift for several), a double
  // click opens; the wastebasket takes dragged or deleted games (a sheet, a day's folder, a month's drawer or a year's
  // whole cabinet) and gives them back until it is emptied. A search narrows the open drawer down.
  // Imported games (PGN) lie in a box file of their own beside the cabinet, apart from the player's games.
  // cb: { paper(entry), onOpen(entry), onMark(ids, on), onTrash(ids), onRestore(ids), onDelete(ids), onCopy(entry), onImport(text), onBack,
  // onSavePgn(entries) (or none), dropped: the text of a file dropped on the window, imported at once }
  showArchive(entries, cb) {
    entries = [...entries].sort((a, b) => b.created - a.created);
    const monthOf = (e) => { const d = new Date(e.created); return d.getFullYear() * 12 + d.getMonth(); };
    const lang = getLang();
    let filter = 'all', view = null, reading = null, readView = null; // view: a month (year * 12 + month), 'import' or 'trash'
    let picked = new Set(), anchor = null, query = '', carried = null; // carried: { list, el } being dragged
    let deskEl, sideEl, basketEl;
    const papers = new Map();
    const paperOf = (e) => papers.get(e.id) || papers.set(e.id, cb.paper(e)).get(e.id);
    const own = (e) => !e.trashed && e.mode !== 'import';
    const live = () => entries.filter((e) => own(e) && matches(e, filter));
    const imports = () => entries.filter((e) => !e.trashed && e.mode === 'import');
    const trashed = () => entries.filter((e) => e.trashed).sort((a, b) => b.trashed - a.trashed || b.created - a.created);
    // the search: every word somewhere in a game's names, event, opening, result or date
    const words = new Map();
    const textOf = (e) => {
      if (!words.has(e.id)) {
        const d = paperOf(e), c = new Date(e.created);
        words.set(e.id, [d.white, d.black, d.info, d.opening, d.date, e.result && resultText(e.result), c.toLocaleDateString(lang),
          c.toLocaleDateString(lang, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })].filter(Boolean).join(' ').toLowerCase());
      }
      return words.get(e.id);
    };
    const found = (e) => query.trim().toLowerCase().split(/\s+/).every((w) => textOf(e).includes(w));
    const shown = () => (view === 'trash' ? trashed() : view === 'import' ? imports() : live().filter((e) => monthOf(e) === view)).filter(found);
    const months = () => [...new Set(live().map(monthOf))]; // newest first
    const pickedList = () => shown().filter((e) => picked.has(e.id));
    if (view === null) view = months()[0] ?? monthOf({ created: Date.now() });

    // ----- actions -----
    const setView = (v) => { view = v; picked = new Set(); anchor = null; reading = null; query = ''; this.render(); deskEl.scrollTop = 0; };
    const select = (ids) => { picked = new Set(ids); updatePicks(); };
    const redraw = () => { const top = deskEl.scrollTop; this.render(); deskEl.scrollTop = top; };
    const pick = (e, ev) => {
      if (ev.shiftKey && anchor) {
        const list = shown().map((x) => x.id), a = list.indexOf(anchor), b = list.indexOf(e.id);
        if (a >= 0 && b >= 0) { select(list.slice(Math.min(a, b), Math.max(a, b) + 1)); return; }
      }
      if (ev.ctrlKey || ev.metaKey) { picked.has(e.id) ? picked.delete(e.id) : picked.add(e.id); anchor = e.id; updatePicks(); return; }
      anchor = e.id;
      select([e.id]);
    };
    const open = (e) => (e.trashed ? null : cb.onOpen(e));
    const importPgn = async (text = null) => {
      const r = await this.importDialog(cb.onImport, text);
      if (!r) return;
      entries.unshift(...r.list);
      setView('import');
      const bad = r.failed && `${t('importBad', { n: r.failed })} (${t(r.bad[0].key, { n: r.bad[1], move: r.bad[0].move })})`;
      this.toast([t('importDone', { n: r.list.length }), r.dup && t('importDup', { n: r.dup }), bad, r.more && t('importMore', { n: r.more })].filter(Boolean).join(' · '), 7000);
    };
    const mark = (list) => {
      const on = !list.every((e) => e.marked);
      cb.onMark(list.map((e) => e.id), on);
      list.forEach((e) => { e.marked = on; });
      redraw();
    };
    // Lift a sheet (or a folder, a drawer, a cabinet) out of its place and fly it to the element `target`: crumpled
    // into the basket, or smoothed out back into its month's drawer.
    const flyEl = (el, target, crumpled, i = 0) => {
      const r = el.getBoundingClientRect(), to = target.getBoundingClientRect();
      const dx = to.left + to.width / 2 - (r.left + r.width / 2), dy = to.top + to.height * (crumpled ? 0.3 : 0.5) - (r.top + r.height / 2);
      // out of the desk's scroll box, which would clip the flight; the cards left behind close up
      Object.assign(el.style, { position: 'fixed', left: r.left + 'px', top: r.top + 'px', width: r.width + 'px', margin: 0, zIndex: 50 });
      this.layer.append(el);
      return el.animate(crumpled ? [
        { transform: 'none', borderRadius: '2px' },
        { transform: `translate(${dx * 0.15}px, ${dy * 0.15 - 30}px) scale(0.55) rotate(-12deg)`, borderRadius: '18%', offset: 0.35 },
        { transform: `translate(${dx}px, ${dy}px) scale(0.12) rotate(40deg)`, borderRadius: '50%', opacity: 0.5 },
      ] : [
        { transform: 'none' },
        { transform: `translate(${dx * 0.2}px, ${dy * 0.2 - 24}px) scale(0.8) rotate(4deg)`, offset: 0.3 },
        { transform: `translate(${dx}px, ${dy}px) scale(0.15)`, opacity: 0 },
      ], { duration: crumpled ? 620 : 560, delay: Math.min(i, 12) * 40, easing: 'cubic-bezier(.4,0,.6,1)', fill: 'forwards' }).finished;
    };
    const fly = (list, target, crumpled) => Promise.all(list.map((e) => [e, deskEl.querySelector(`[data-id="${e.id}"]`)]).filter(([, el]) => el)
      .map(([e, el], i) => flyEl(el, target(e), crumpled, i)));
    // the games' sheets (or what holds them: `el`) crumple and fly into the basket, then the desk closes up
    const toBasket = async (list, el = null) => {
      list = list.filter((e) => !e.trashed);
      if (!list.length) return;
      await (el ? flyEl(el, basketEl, true) : fly(list, () => basketEl, true));
      cb.onTrash(list.map((e) => e.id));
      const now = Date.now();
      list.forEach((e) => { e.trashed = now; });
      picked = new Set();
      redraw();
      basketEl.classList.add('gulp');
    };
    // back into the drawer of the month they were played in (the cabinets' top when that year has no cabinet)
    const restore = async (list) => {
      if (!list.length) return;
      await fly(list, (e) => this.layer.querySelector(`.drawer[data-month="${monthOf(e)}"]`) || this.layer.querySelector('.cab-years'), false);
      cb.onRestore(list.map((e) => e.id));
      list.forEach((e) => { delete e.trashed; });
      picked = new Set();
      redraw();
    };
    const destroy = async (list, text) => {
      if (!list.length || !(await this.confirm(text))) return;
      // gone for good: the sheets drop away
      await Promise.all(list.map((e, i) => deskEl.querySelector(`[data-id="${e.id}"]`)?.animate(
        [{ transform: 'none' }, { transform: `translateY(60px) rotate(${i % 2 ? 9 : -7}deg) scale(0.85)`, opacity: 0 }],
        { duration: 380, delay: Math.min(i, 12) * 30, easing: 'cubic-bezier(.5,0,.9,.6)', fill: 'forwards' }).finished));
      cb.onDelete(list.map((e) => e.id));
      const gone = new Set(list.map((e) => e.id));
      entries = entries.filter((e) => !gone.has(e.id));
      picked = new Set();
      redraw();
    };
    const openSheet = (e) => { reading = e; this.render(); };
    const closeSheet = () => { reading = null; this.render(); };

    // dragging something to the basket: a card (the selection), a day's folder, a drawer or a cabinet
    const carry = (ev, list, el = null) => {
      carried = { list, el };
      ev.dataTransfer.setData('text/plain', list.map((e) => e.id).join(' '));
      ev.dataTransfer.effectAllowed = 'move';
      basketEl.classList.add('ready');
    };
    const dropEnd = () => { carried = null; deskEl.classList.remove('dragging'); basketEl.classList.remove('ready'); };

    // ----- the cabinet: a year's twelve drawers, then the wastebasket -----
    const cabinet = () => {
      const counts = new Map();
      for (const e of live()) counts.set(monthOf(e), (counts.get(monthOf(e)) || 0) + 1);
      const years = [...new Set([...counts.keys(), typeof view === 'number' ? view : monthOf({ created: Date.now() })].map((m) => Math.floor(m / 12)))].sort((a, b) => b - a);
      const drawer = (y, m) => {
        const k = y * 12 + m, n = counts.get(k) || 0;
        const name = new Date(y, m, 1).toLocaleDateString(lang, { month: 'short' }).replace('.', '');
        return h('button', {
          class: 'drawer' + (k === view ? ' on' : '') + (n ? '' : ' empty'), disabled: !n && k !== view, 'data-month': k,
          title: new Date(y, m, 1).toLocaleDateString(lang, { month: 'long', year: 'numeric' }), onclick: () => setView(k),
          draggable: n ? 'true' : null, ondragstart: (ev) => carry(ev, live().filter((e) => monthOf(e) === k), ev.currentTarget), ondragend: dropEnd,
        }, h('span', { class: 'drawer-label' }, name, n ? h('b', {}, n) : null), h('span', { class: 'drawer-pull' }));
      };
      const k = imports().length;
      const box = h('button', { class: 'boxfile' + (view === 'import' ? ' on' : ''), onclick: () => setView('import') },
        h('span', { class: 'boxfile-art' }, h('span', { class: 'bf-papers' }), h('span', { class: 'bf-front' }, h('span', { class: 'bf-label' }, 'PGN'))),
        h('span', { class: 'basket-label' }, h('span', { class: 'basket-name' }, t('imported')), h('b', {}, k || '')));
      // the training sheets: those put away first (the cabinet), the open ones a step further
      const binder = cb.onTraining && h('button', { class: 'boxfile binder', onclick: cb.onTraining, title: t('cabinetIntro') },
        h('span', { class: 'boxfile-art' }, h('span', { class: 'bf-papers' }), h('span', { class: 'bf-front' }, h('span', { class: 'bf-label' }, '♞'))),
        h('span', { class: 'basket-label' }, h('span', { class: 'basket-name' }, t('training')), h('b', {}, cb.stored || '')));
      const n = trashed().length;
      basketEl = h('button', {
        class: 'basket' + (n ? ' full' : '') + (view === 'trash' ? ' on' : ''), onclick: () => setView('trash'),
        ondragover: (ev) => { ev.preventDefault(); basketEl.classList.add('over'); },
        ondragleave: () => basketEl.classList.remove('over'),
        ondrop: (ev) => { ev.preventDefault(); basketEl.classList.remove('over'); toBasket(carried ? carried.list : pickedList(), carried?.el); },
      }, h('span', { class: 'basket-art', html: basketArt(n) }),
      h('span', { class: 'basket-label' }, h('span', { class: 'basket-name' }, t('trash')), h('b', {}, n || ''), h('span', { class: 'basket-hint' }, t('dropHere'))));
      return h('nav', { class: 'cab' },
        h('div', { class: 'cab-years' }, years.map((y) => h('div', {
          class: 'cab-year', draggable: 'true', ondragend: dropEnd,
          // the whole cabinet, taken by its frame or plate (a drawer is dragged on its own)
          ondragstart: (ev) => { if (ev.target === ev.currentTarget) carry(ev, live().filter((e) => Math.floor(monthOf(e) / 12) === y), ev.currentTarget); },
        },
          h('div', { class: 'cab-plate' }, String(y)),
          h('div', { class: 'cab-drawers' }, Array.from({ length: 12 }, (_, m) => drawer(y, m)))))),
        box, binder, basketEl);
    };

    // ----- the desk: one folder per day, the games laid out in it -----
    const card = (e) => {
      const d = paperOf(e);
      const photo = h('canvas', { width: 168, height: 168 });
      drawDiagram(photo.getContext('2d'), 0, 0, 168, new Position(e.finalFen || e.startFen).board);
      const el = h('div', {
        class: 'card' + (e.result || e.mode === 'import' ? '' : ' live') + (e.marked ? ' marked' : '') + (picked.has(e.id) ? ' sel' : ''),
        draggable: 'true', 'data-id': e.id, role: 'option', 'aria-selected': String(picked.has(e.id)),
        onclick: (ev) => pick(e, ev), ondblclick: () => open(e),
        ondragstart: (ev) => {
          if (!picked.has(e.id)) select([e.id]);
          carry(ev, pickedList());
          deskEl.classList.add('dragging');
        },
        ondragend: dropEnd,
      },
      h('span', { class: 'clip back', html: CLIP_BACK }),
      h('div', { class: 'card-photo' }, photo),
      h('span', { class: 'clip', html: CLIP_FRONT }),
      h('div', { class: 'card-text' },
        h('span', { class: 'card-time' }, e.mode === 'import' ? d.date : new Date(e.created).toLocaleTimeString(lang, { hour: '2-digit', minute: '2-digit' })),
        h('b', { class: 'card-who' }, d.white, h('br'), d.black),
        h('span', { class: 'card-info' }, d.info),
        h('span', { class: 'card-result' }, e.result ? resultText(e.result) : e.mode === 'import' ? '' : t('ongoing'))),
      e.marked && h('span', { class: 'ribbon' }),
      e.trashed && h('span', { class: 'crease', style: creases(e.id).bg }));
      if (e.trashed) el.style.cssText = creases(e.id).tilt;
      return el;
    };
    // the cards in their day's folders; in the basket too each game lies in the folder of the day it was played
    const days = () => {
      const list = shown(), isTrash = view === 'trash', isImport = view === 'import', folders = new Map();
      for (const e of list) {
        const key = new Date(e.created).toDateString();
        if (!folders.has(key)) folders.set(key, []);
        folders.get(key).push(e);
      }
      if (!list.length) {
        return h('p', { class: 'empty' }, t(query.trim() ? 'noMatch' : isTrash ? 'trashEmpty' : isImport ? 'importEmpty' : entries.some(own) ? 'nothingHere' : 'archiveEmpty'));
      }
      return h('div', { class: 'days' }, [...folders.values()].map((d) => h('section', {
        class: 'day', draggable: isTrash ? null : 'true', ondragend: dropEnd,
        // the whole folder, taken by its tab (a sheet in it is dragged on its own)
        ondragstart: (ev) => { if (ev.target === ev.currentTarget) carry(ev, d, ev.currentTarget); },
      },
      h('div', { class: 'day-tab' }, new Date(d[0].created).toLocaleDateString(lang, { weekday: 'long', day: 'numeric', month: 'long' }), h('b', {}, d.length)),
      h('div', { class: 'day-cards' }, d.map(card)))));
    };
    // a new search: only the cards and the count change, the field keeps the focus
    const refill = () => {
      picked = new Set();
      deskEl.querySelector('.days, .empty').replaceWith(days());
      deskEl.querySelector('.desk-count').textContent = t('gamesN', { n: shown().length });
      sideEl.replaceChildren(...side().flat());
    };
    const desk = () => {
      const isTrash = view === 'trash', isImport = view === 'import', n = shown().length;
      const title = isTrash ? t('trash') : isImport ? t('imported') : new Date(Math.floor(view / 12), view % 12, 1).toLocaleDateString(lang, { month: 'long', year: 'numeric' });
      // (not in the basket: there the restore and empty buttons need the room)
      const search = !isTrash && (query || (isImport ? imports() : live().filter((e) => monthOf(e) === view)).length > 1) && h('input', {
        class: 'desk-search', type: 'search', value: query, placeholder: t('searchGames'), 'aria-label': t('searchGames'), spellcheck: 'false',
        oninput: (ev) => { query = ev.target.value; refill(); },
      });
      deskEl = h('div', { class: 'desk' + (isTrash ? ' trash' : ''), role: 'listbox', 'aria-multiselectable': 'true', onclick: (ev) => { if (ev.target === deskEl) select([]); } },
        h('header', { class: 'desk-head' },
          h('h2', {}, title), h('span', { class: 'desk-count' }, t('gamesN', { n })), search,
          isTrash
            ? trashed().length > 0 && [
              h('button', { class: 'link', onclick: () => restore(trashed()) }, t('restoreAll')),
              h('button', { class: 'link danger', onclick: () => destroy(trashed(), t('confirmEmpty')) }, t('emptyTrash'))]
            : [n > 1 && h('button', { class: 'link', onclick: () => select(shown().map((e) => e.id)) }, t('selectAll')),
              isImport && h('button', { class: 'link', onclick: () => importPgn() }, t('importPgn'))]),
        days());
      return deskEl;
    };

    // ----- the side: the chosen game, or what to do with several -----
    const side = () => {
      const list = pickedList(), isTrash = view === 'trash';
      if (!list.length) {
        return [h('div', { class: 'overline' }, t('archive')), h('p', { class: 'side-hint' }, t(isTrash ? 'trashHint' : 'archiveHint'))];
      }
      if (list.length > 1) {
        return [
          h('div', { class: 'overline' }, t('selection')),
          h('h1', { class: 'title' }, t('gamesN', { n: list.length })),
          h('div', { class: 'actions stacked' },
            isTrash ? [
              h('button', { class: 'primary', onclick: () => restore(list) }, t('restore')),
              h('button', { class: 'link danger', onclick: () => destroy(list, t('confirmDeleteN', { n: list.length })) }, t('deleteForever')),
            ] : [
              h('button', { class: 'link', onclick: () => mark(list) }, list.every((e) => e.marked) ? t('unmark') : t('mark')),
              cb.onSavePgn && h('button', { class: 'link', onclick: () => cb.onSavePgn(list) }, t('savePgn')),
              h('button', { class: 'link danger', onclick: () => toBasket(list) }, t('toTrash')),
            ],
            h('button', { class: 'link', onclick: () => select([]) }, t('clearSelection'))),
        ];
      }
      const e = list[0], d = paperOf(e), imported = e.mode === 'import';
      const photo = h('canvas', { width: 480, height: 480 });
      drawDiagram(photo.getContext('2d'), 0, 0, 480, new Position(e.finalFen || e.startFen).board);
      const acc = e.analysis?.acc;
      const meta = [
        [t('gameInfo'), [d.info, t('movesN', { n: Math.ceil(e.moves.length / 2) })].filter(Boolean).join(' · ')],
        d.opening && [t('opening'), d.opening],
        imported && d.date && [t('date'), d.date],
        (e.result || !imported) && [t('result'), e.result ? [resultText(e.result), e.reason && t('r_' + e.reason)].filter(Boolean).join(' · ') : t('ongoing')],
        acc && [t('accuracy'), acc.map((v, i) => v != null && `${d[i ? 'black' : 'white']} ${v.toLocaleString(lang, { minimumFractionDigits: 1 })}`).filter(Boolean).join(' · ')],
        e.trashed && [t('thrownAway'), new Date(e.trashed).toLocaleString(lang, { dateStyle: 'medium', timeStyle: 'short' })],
      ].filter(Boolean);
      return [
        h('div', { class: 'overline' }, imported ? `${t('imported')} · ${new Date(e.created).toLocaleDateString(lang, { dateStyle: 'long' })}` : new Date(e.created).toLocaleString(lang, { dateStyle: 'long', timeStyle: 'short' })),
        h('h1', { class: 'title' }, `${d.white} · ${d.black}`),
        h('div', { class: 'side-photo' }, photo),
        h('dl', { class: 'meta' }, meta.map(([k, v]) => [h('dt', {}, k), h('dd', {}, v)])),
        h('div', { class: 'actions stacked' },
          isTrash ? [
            h('button', { class: 'primary', onclick: () => restore([e]) }, t('restore')),
            h('button', { class: 'link', onclick: () => openSheet(e) }, t('readSheet')),
            h('button', { class: 'link danger', onclick: () => destroy([e], t('confirmDelete')) }, t('deleteForever')),
          ] : [
            h('button', { class: 'primary', onclick: () => open(e) }, e.result || imported ? t('analyse') : t('continueGame')),
            h('button', { class: 'link', onclick: () => openSheet(e) }, t('readSheet')),
            h('button', { class: 'link', onclick: () => mark([e]) }, e.marked ? t('unmark') : t('mark')),
            h('button', { class: 'link', onclick: () => cb.onCopy(e) }, t('copyPgn')),
            h('button', { class: 'link danger', onclick: () => toBasket([e]) }, t('toTrash')),
          ]),
      ];
    };

    // selection changes only touch the cards' state and the side
    const updatePicks = () => {
      for (const el of deskEl.querySelectorAll('.card')) {
        const on = picked.has(el.dataset.id);
        el.classList.toggle('sel', on);
        el.setAttribute('aria-selected', String(on));
      }
      sideEl.replaceChildren(...side().flat());
      sideEl.animate([{ opacity: 0.4 }, { opacity: 1 }], { duration: 200 });
      const last = deskEl.querySelector(`[data-id="${anchor}"]`);
      if (last && picked.has(anchor)) last.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    };

    // arrow keys move through the cards as they lie on the desk (up and down by position, across day folders)
    const move = (key) => {
      const cards = [...deskEl.querySelectorAll('.card')];
      if (!cards.length) return;
      const cur = cards.find((el) => el.dataset.id === anchor && picked.has(anchor));
      let next;
      if (!cur) next = cards[0];
      else if (key === 'ArrowLeft' || key === 'ArrowRight') next = cards[cards.indexOf(cur) + (key === 'ArrowLeft' ? -1 : 1)];
      else {
        const r = cur.getBoundingClientRect(), down = key === 'ArrowDown';
        let best = Infinity;
        for (const el of cards) {
          const q = el.getBoundingClientRect();
          if (down ? q.top < r.bottom - 4 : q.bottom > r.top + 4) continue;
          const score = Math.abs(down ? q.top - r.bottom : r.top - q.bottom) * 4 + Math.abs(q.left - r.left);
          if (score < best) { best = score; next = el; }
        }
      }
      if (next) { anchor = next.dataset.id; select([anchor]); }
    };
    const stepMonth = (d) => {
      const list = months();
      if (typeof view !== 'number') return list.length && setView(list[0]);
      const i = list.indexOf(view), j = i < 0 ? 0 : i + d; // the list runs newest first: PageDown goes back in time
      if (j >= 0 && j < list.length) setView(list[j]);
    };

    const build = () => {
      if (typeof view === 'number' && !months().includes(view) && months().length) view = months()[0];
      const tabs = [['all', t('all')], ['ongoing', t('ongoing')], ['finished', t('finished')], ['marked', t('marked')]];
      sideEl = h('aside', { class: 'file-side' });
      const body = h('div', { class: 'archive-body' }, cabinet(), desk(), sideEl);
      sideEl.replaceChildren(...side().flat());
      return h('div', { class: 'archive' },
        h('header', { class: 'archive-head' },
          h('div', {}, h('div', { class: 'overline' }, t('gamesN', { n: entries.filter(own).length })), h('h1', { class: 'title' }, t('archive'))),
          h('nav', { class: 'tabs' },
            h('div', { role: 'tablist', class: 'tablist' }, tabs.map(([v, label]) => h('button', {
              class: 'tab' + (v === filter ? ' on' : ''), role: 'tab', 'aria-selected': String(v === filter),
              onclick: () => { filter = v; if (!months().includes(view)) view = months()[0] ?? view; picked = new Set(); this.render(); },
            }, label, h('sup', {}, entries.filter((x) => own(x) && matches(x, v)).length)))),
            h('button', { class: 'link', onclick: () => importPgn() }, t('importPgn')),
            cb.onSavePgn && h('button', { class: 'link', onclick: () => cb.onSavePgn(entries.filter((e) => !e.trashed)) }, t('saveAllPgn')),
            h('button', { class: 'link', onclick: cb.onBack }, t('back')))),
        body,
        reading && (() => {
          readView = sheetViewer(paperOf(reading), 0); // archived sheets are read from the top
          return h('div', { class: 'file-reader', onclick: (ev) => { if (ev.target === ev.currentTarget) closeSheet(); } },
            readView.el, h('button', { class: 'link file-reader-close', onclick: closeSheet }, t('close')));
        })());
    };

    this.panel(build, 'desk', (ev) => {
      if (reading) return ev.key === 'Escape' ? (closeSheet(), true) : readView.key(ev);
      if (ev.key === 'Escape') {
        if (query) { query = ''; redraw(); } else if (picked.size) select([]); else cb.onBack();
        return true;
      }
      if (ev.key.startsWith('Arrow')) { move(ev.key); return true; }
      if (ev.key === 'PageDown' || ev.key === 'PageUp') { stepMonth(ev.key === 'PageDown' ? 1 : -1); return true; }
      if (ev.key === 'Home' || ev.key === 'End') { const ids = shown().map((e) => e.id); if (ids.length) { anchor = ev.key === 'Home' ? ids[0] : ids.at(-1); select([anchor]); } return true; }
      if ((ev.ctrlKey || ev.metaKey) && ev.key.toLowerCase() === 'a') { select(shown().map((e) => e.id)); return true; }
      const list = pickedList();
      if (ev.key === 'Delete' || ev.key === 'Backspace') {
        if (view === 'trash') destroy(list, list.length > 1 ? t('confirmDeleteN', { n: list.length }) : t('confirmDelete'));
        else toBasket(list);
        return true;
      }
      if (ev.key === 'Enter' && list.length === 1 && document.activeElement?.tagName !== 'BUTTON') { open(list[0]); return true; }
      return false;
    });
    if (cb.dropped != null) importPgn(cb.dropped);
  }

  // ---------- training: a worksheet ----------
  // The puzzles from the player's own games, six to a sheet as diagrams on paper, the way a chess trainer hands them
  // out; a click plays one on the board. Sheets solved alone throughout, and those put away by hand, lie in a cabinet.
  // o: { cabinet: it is open, page: the sheet's number from 0, sheets: [{ k: number, n: solved, size }] to turn through,
  // stored: sheets in the cabinet, filed: this one put there by hand, items: [{ no, fen, white, stars, sign, solved, onOpen }],
  // dates, quiz (a book's quiz among them), total, solved, unanalysed, progress: [done, total] while games are analysed,
  // archive: opened from the archive (Back goes there, from the cabinet too), onPage(k), onNext, onFile, onRestore,
  // onCabinet(open), onAnalyse, onStop, onBack }
  showTraining(o) {
    if (!document.getElementById('bk-defs')) document.body.insertAdjacentHTML('beforeend', defs());
    const pos = o.sheets.findIndex((x) => x.k === o.page), can = (d) => pos >= 0 && pos + d >= 0 && pos + d < o.sheets.length;
    const turn = (d) => { if (can(d)) { this.wsTurn = d; o.onPage(o.sheets[pos + d].k); } };
    let from = this.wsTurn || 0; // the sheet just turned to slides in from that side (only on the first drawing)
    this.wsTurn = 0;
    this.panel(() => {
      const came = from;
      from = 0;
      const star = (on) => h('i', { class: 'ws-star' + (on ? ' on' : ''), html: STAR });
      const sign = (x) => (x === '∓' ? h('span', { class: 'flip' }, '±') : x); // the fonts have ± but not ∓: ± upside down
      const done = o.items.filter((it) => it.solved).length;
      const cell = (it) => h('button', {
        class: 'ws-item' + (it.solved ? ' solved' : ''), onclick: it.onOpen,
        'aria-label': [t('puzzleN', { n: it.no }), !it.white && t('wsBlack'), it.solved && t(it.help ? 'solvedWithHelp' : 'solved')].filter(Boolean).join(', '),
      },
        h('div', { class: 'ws-board', html: diagram({ pos: it.fen }) }),
        h('div', { class: 'ws-cap' },
          h('b', { class: 'ws-no' }, it.no), !it.white && h('i', { class: 'ws-turn', title: t('wsBlack') }),
          h('span', { class: 'ws-stars', title: t('wsStars') }, [1, 2, 3].map((k) => star(k <= it.stars))),
          h('span', { class: 'ws-sign' }, sign(it.sign))),
        it.solved && h('i', { class: 'ws-tick' + (it.help ? ' help' : ''), html: TICK, title: t(it.help ? 'solvedWithHelp' : 'solvedAlone') }),
        it.due && h('i', { class: 'ws-again hand', title: t('trainingDueHint') }, t('again')));
      // printed arrows in the bottom corners turn the sheets, like the pages of a book
      const pageArrow = (d) => h('button', {
        class: 'ws-arrow' + (d < 0 ? ' back' : ''), disabled: !can(d), onclick: () => turn(d),
        html: '<svg viewBox="0 0 40 16" aria-hidden="true"><path d="M3 8h33M28 2.5 36 8l-8 5.5"/></svg>',
        'aria-label': t(d < 0 ? 'prevSheet' : 'nextSheet'), title: t(d < 0 ? 'prevSheet' : 'nextSheet'),
      });
      const pick = () => {
        const el = h('select', { class: 'ws-pick', 'aria-label': t('pickSheet') },
          o.sheets.map((x) => h('option', { value: x.k, selected: x.k === o.page }, `${t('sheetN', { n: x.k + 1 })} · ${x.n}/${x.size}`)));
        el.addEventListener('change', () => { const k = +el.value; this.wsTurn = Math.sign(k - o.page); o.onPage(k); });
        return el;
      };
      const paper = h('div', { class: 'ws-paper' + (came ? (came > 0 ? ' in-next' : ' in-prev') : '') },
        h('header', { class: 'ws-head' },
          h('div', { class: 'ws-kicker' }, 'Marble Chess · ' + t('training')),
          h('h2', {}, t('sheetN', { n: o.page + 1 })),
          o.dates && h('p', { class: 'ws-sub' }, t(o.quiz ? 'sheetDates' : 'sheetFrom', { d: o.dates })), // a book's quiz on it: not just the player's games
          o.cabinet && o.items.length > 0 && h('span', { class: 'ws-stamp' }, t(o.filed ? 'wsFiled' : 'wsDone')),
          done > 0 && h('span', { class: 'ws-score', 'aria-label': t('trainingCount', { n: done, m: o.items.length }) }, `${done}/${o.items.length}`)),
        // an empty sheet: the frames still blank, and a note stuck on it saying where the puzzles come from
        o.items.length ? h('div', { class: 'ws-grid' }, o.items.map(cell))
          : h('div', { class: 'ws-grid blank' }, Array.from({ length: 6 }, () => h('i', { class: 'ws-slot' })), h('p', { class: 'ws-postit' }, t(o.stored ? 'trainingAllDone' : 'trainingNone'))),
        h('footer', { class: 'ws-foot' },
          h('span', {}, h('i', { class: 'ws-turn' }), t('wsBlack')),
          h('span', {}, star(true), t('wsStars')),
          h('span', {}, h('b', {}, '+− ± = ', sign('∓'), ' −+'), t('wsSigns')),
          h('span', {}, h('i', { class: 'ws-key', html: TICK }), t('solvedAlone')),
          h('span', {}, h('i', { class: 'ws-key help', html: TICK }), t('solvedWithHelp')),
          o.items.some((it) => it.due) && h('span', {}, h('b', { class: 'ws-again-key hand' }, t('again')), t('trainingDueKey')),
          o.sheets.length < 2 && h('span', { class: 'ws-pg' }, o.page + 1)),
        // the arrows turn one sheet; the list between them jumps to any, each with how much of it is solved
        o.sheets.length > 1 && h('div', { class: 'ws-turns' }, pageArrow(-1), pick(), pageArrow(1)));
      // the next sheet lies under this one, its edge showing: a click pulls it out
      const stack = h('div', { class: 'ws-stack' },
        can(1) && h('button', { class: 'ws-under', onclick: () => turn(1), 'aria-label': t('nextSheet'), title: t('nextSheet') }),
        paper);
      return h('div', { class: 'ws' + (came ? ' still' : '') },
        h('div', { class: 'ws-side' },
          h('div', { class: 'overline' }, o.cabinet ? t('training') : 'Marble Chess'),
          h('h1', { class: 'title' }, t(o.cabinet ? 'cabinet' : 'training')),
          h('p', { class: 'ed-hint' }, t(o.cabinet ? 'cabinetIntro' : 'trainingIntro')),
          !o.cabinet && o.total > 0 && h('p', { class: 'ws-count' }, t('trainingCount', { n: o.solved, m: o.total }), o.helped > 0 && [h('br'), t('trainingHelped', { n: o.helped })], o.due > 0 && [h('br'), t('trainingDue', { n: o.due })]),
          o.cabinet ? null : o.progress ? h('p', { class: 'ws-note' }, t('st_analysing', { n: o.progress[0], m: o.progress[1] }), h('button', { class: 'link', onclick: o.onStop }, t('st_stop')))
            : o.unanalysed > 0 && h('p', { class: 'ws-note' }, t('wsUnanalysed', { n: o.unanalysed }), h('button', { class: 'link', onclick: o.onAnalyse }, t('trainingAnalyse'))),
          h('div', { class: 'actions' },
            o.onNext && h('button', { class: 'primary', onclick: o.onNext }, t('nextOpen')),
            o.onFile && h('button', { class: 'link', onclick: o.onFile }, t('fileSheet')),
            o.onRestore && h('button', { class: 'link', onclick: o.onRestore }, t('unfileSheet')),
            !o.cabinet && o.stored > 0 && h('button', { class: 'link', onclick: () => o.onCabinet(true) }, t('toCabinet', { n: o.stored })),
            o.cabinet && o.archive && h('button', { class: 'link', onclick: () => o.onCabinet(false) }, t('toFolder')),
            h('button', { class: 'link', onclick: o.onBack }, t(o.archive ? 'archive' : o.cabinet ? 'toFolder' : 'back'))),
          // the opening trainer: the repertoire picked in the lexicon, asked again when due
          !o.cabinet && h('div', { class: 'ws-rep' },
            h('div', { class: 'overline' }, t('dr_title')),
            h('p', { class: 'ws-count' }, o.repertoire.n ? t('dr_count', { n: o.repertoire.n, d: o.repertoire.due }) : t('dr_none'), o.repertoire.next && [h('br'), t('dr_back', { d: o.repertoire.next })]),
            h('div', { class: 'actions' },
              o.repertoire.onDrill && h('button', { class: o.onNext ? 'link' : 'primary', onclick: o.repertoire.onDrill }, o.repertoire.due ? t('dr_go', { n: o.repertoire.due }) : t('dr_goAll')),
              h('button', { class: 'link', onclick: o.repertoire.onLexicon }, t('dr_lexicon'))))),
        stack);
    }, 'desk', (e) => {
      if (e.key === 'Escape') { o.onBack(); return true; }
      const d = { ArrowLeft: -1, PageUp: -1, ArrowRight: 1, PageDown: 1 }[e.key];
      if (!d) return false;
      turn(d);
      return true;
    });
  }

  // ---------- statistics: the player's study ----------
  // The study (three/study.js) has the player's things: on the wall the trophies, the newest certificate in a frame,
  // the calendar and a balance of white against black; on the desk the passport, the cross table on a clipboard, the
  // report card, the opening notebook and the certificate folder. Here is the paper on them, as HTML: a function for
  // each thing that draws it (anew after a month turned or a day picked: cb.onRedraw), the data the trophies and the
  // balance show, and what the bar says about each thing. st: gameStats(); cb: { progress: [done, total] while games
  // are being analysed, onAnalyse, onStop, onOpen(entry), onRedraw, onHang(milestone) }. this.statsView keeps the month shown and the day
  // picked; the caller clears it when the study opens.
  statsThings(st, cb) {
    if (!document.getElementById('bk-defs')) document.body.insertAdjacentHTML('beforeend', defs());
    const v = (this.statsView ??= { cal: null, rep: 0, day: null });
    const lang = getLang(), T = st.total, redraw = () => cb.onRedraw();
    const pct = (x) => (x == null ? '·' : x.toLocaleString(lang, { style: 'percent' }));
    const date = (e, o = { day: 'numeric', month: 'numeric', year: '2-digit' }) => new Date(e.created).toLocaleDateString(lang, o);
    const monthName = (key) => { const [y, m] = key.split('-').map(Number); return new Date(y, m - 1, 1).toLocaleDateString(lang, { month: 'long', year: 'numeric' }); };
    const pts = (x) => String(x).replace('.5', '½').replace(/^0½/, '½');
    const wdl = (x) => `+${x.w} =${x.d} −${x.l}`;
    const nav = (d, fn, off, label) => h('button', { class: 'sx-nav', onclick: () => fn(d), disabled: off, 'aria-label': label, title: label }, d < 0 ? '‹' : '›');
    // what each thing is: its name and what it shows
    const ABOUT = {
      passport: ['st_passport', 'st_ratingHint'], cross: ['st_cross', 'st_crossSub'], trophies: ['st_trophies', 'st_trophySub'],
      calendar: ['st_calendar', 'st_calSub'], openings: ['st_openBook', 'st_openSub'], report: ['st_report', 'st_reportSub'],
      balance: ['st_balance', 'st_balanceSub'], certs: ['st_certs', 'st_certsSub'], cert: ['st_cert', 'sx_frameSub'],
    };

    // the player's passport: figures and a stamp for every new best on the left, the rating on graph paper on the right
    const r = st.rating, now = r.at(-1)?.elo, best = r.length ? Math.max(...r.map((x) => x.elo)) : null;
    // the time the curve shows, chosen above it; the axes: dates along the bottom, Elo up the side
    const SPANS = { month: 30, quarter: 91, year: 365, all: Infinity };
    v.span ??= 'all';
    const DAY = 864e5, MONTH = 30.44 * DAY;
    // ticks along a time from t0 to t1: midnights some days apart, or the first of some months, at most six of them
    const timeTicks = (t0, t1) => {
      for (const [n, unit] of [[1, 'd'], [2, 'd'], [7, 'd'], [14, 'd'], [1, 'm'], [2, 'm'], [3, 'm'], [6, 'm'], [12, 'm'], [24, 'm'], [60, 'm']]) {
        if ((t1 - t0) / (n * (unit === 'd' ? DAY : MONTH)) > 6) continue;
        const d = new Date(t0), out = [];
        if (unit === 'd') d.setHours(24, 0, 0, 0); // the next midnight
        else { // the next first of a month that is a step's (January, April, … for quarters)
          d.setHours(0, 0, 0, 0);
          if (d.getDate() > 1 || d.getTime() < t0) d.setMonth(d.getMonth() + 1, 1);
          while (d.getMonth() % Math.min(n, 12)) d.setMonth(d.getMonth() + 1);
        }
        for (; d.getTime() <= t1; unit === 'd' ? d.setDate(d.getDate() + n) : d.setMonth(d.getMonth() + n)) out.push(d.getTime());
        const fmt = unit === 'd' ? { day: 'numeric', month: 'numeric' } : n >= 12 ? { year: 'numeric' } : { month: 'short', year: '2-digit' };
        return out.map((x) => [x, new Date(x).toLocaleDateString(lang, fmt)]);
      }
      return [];
    };
    const curve = () => {
      const all = r.map((p, i) => ({ ...p, i })), end = r.at(-1).entry.created;
      const shown = all.filter((p) => p.entry.created >= end - SPANS[v.span] * DAY), first = shown[0];
      const W = 560, H = 600, L = 58, R = 16, T = 12, B = 40, t0 = first.entry.created, t1 = Math.max(end, t0 + 1);
      const elos = shown.map((p) => p.elo), step = Math.max(...elos) - Math.min(...elos) > 800 ? 200 : Math.max(...elos) - Math.min(...elos) > 300 ? 100 : 50;
      const lo = Math.floor((Math.min(...elos) - step / 2) / step) * step, hi = Math.ceil((Math.max(...elos) + step / 2) / step) * step;
      const x = (ms) => (shown.length < 2 ? (L + W - R) / 2 : L + ((ms - t0) / (t1 - t0)) * (W - L - R)), y = (e) => H - B - ((e - lo) / (hi - lo)) * (H - B - T);
      const line = shown.map((p) => `${x(p.entry.created).toFixed(1)},${y(p.elo).toFixed(1)}`).join(' '), ax = [];
      for (let e = lo; e <= hi; e += step) ax.push(`<line class="pp-grid" x1="${L}" x2="${W - R}" y1="${y(e)}" y2="${y(e)}"/><text class="pp-ax" x="${L - 8}" y="${y(e) + 6}" text-anchor="end">${e}</text>`);
      if (shown.length > 1) for (const [ms, label] of timeTicks(t0, t1)) ax.push(`<line class="pp-grid" x1="${x(ms)}" x2="${x(ms)}" y1="${T}" y2="${H - B}"/><text class="pp-ax" x="${x(ms)}" y="${H - B + 28}" text-anchor="middle">${label}</text>`);
      const graph = h('div', { class: 'pp-graph', html: `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${t('st_rating')}: ${elos.join(', ')}">${ax.join('')}
        <polyline class="pp-line ghost" points="${line}" transform="translate(1 -1)"/><polyline class="pp-line" points="${line}"/>
        ${shown.map((p) => `<circle class="pp-pt${p.peak ? ' peak' : ''}" data-i="${p.i}" cx="${x(p.entry.created)}" cy="${y(p.elo)}" r="${p.peak ? 6 : 3.6}"><title>${date(p.entry)} · ${t('level', { n: LEVEL_ELO[p.entry.level] })} · ${t('st_' + outcome(p.entry))} → ${p.elo}</title></circle>`).join('')}</svg>` });
      graph.addEventListener('click', (ev) => { const i = ev.target.dataset?.i; if (i != null) cb.onOpen(r[i].entry); });
      // the rating before the first game shown, to the last
      const from = r[first.i - 1]?.elo ?? first.elo, diff = now - from;
      return h('div', { class: 'pp-chart' },
        h('div', { class: 'pp-spans' }, Object.keys(SPANS).map((k) => h('button', { class: 'pp-span' + (k === v.span ? ' on' : ''), onclick: () => { v.span = k; redraw(); } }, t('pp_' + k)))),
        graph,
        h('p', { class: 'pp-sum hand' }, t('pp_sum', { n: shown.length, a: from, b: now }), ' ', h('b', { class: diff >= 0 ? 'up' : 'down' }, `(${diff > 0 ? '+' : ''}${diff})`)));
    };
    const stamp = (p, i) => h('span', { class: 'pp-stamp', style: `--rot:${((i * 37) % 17) - 8}deg` }, h('small', {}, t('st_peak')), h('b', {}, p.elo), h('small', {}, date(p.entry)));
    const passport = () => h('div', { class: 'pp' },
      h('div', { class: 'pp-page left' },
        h('div', { class: 'pp-kicker' }, 'Marble Chess · ' + t('st_passport')),
        h('dl', { class: 'pp-facts' },
          h('dt', {}, t('st_holder')), h('dd', { class: 'hand' }, t('you')),
          h('dt', {}, t('st_ratingNow')), h('dd', { class: 'hand big' }, now ?? '·'),
          h('dt', {}, t('st_peak')), h('dd', { class: 'hand' }, best ?? '·'),
          h('dt', {}, t('st_games')), h('dd', { class: 'hand' }, `${T.n}  (${wdl(T)})`)),
        h('div', { class: 'pp-stamps' }, r.some((x) => x.peak) ? r.filter((x) => x.peak).slice(-12).map(stamp) : h('p', { class: 'pp-none' }, t('st_noStamp')))),
      h('div', { class: 'pp-page right' }, r.length ? curve() : h('p', { class: 'pp-none' }, t('st_empty'))));

    // the cross table: a row to each strength played, every game a cell (the last `most` of them), the sum at the end
    const cross = (most) => {
      const cols = Math.min(most, Math.max(1, ...st.levels.map((x) => x.games.length)));
      return h('table', { class: 'ct' },
        h('tr', {}, h('th', {}, 'Elo'), Array.from({ length: cols }, (_, i) => h('th', {}, i + 1)), h('th', { class: 'sum' }, t('st_points')), h('th', { class: 'sum' }, '%')),
        st.levels.map((x) => {
          const shown = x.games.slice(-cols), p = x.w + x.d / 2;
          return h('tr', {}, h('th', {}, LEVEL_ELO[x.level]),
            Array.from({ length: cols }, (_, i) => h('td', { class: 'hand ' + (shown[i] ?? '') }, shown[i] ? { w: '1', d: '½', l: '0' }[shown[i]] : '')),
            h('td', { class: 'hand sum' }, `${pts(p)}/${x.n}`), h('td', { class: 'hand sum' }, pct(p / x.n)));
        }));
    };
    const crossPaper = () => h('div', { class: 'cb-paper' },
      h('div', { class: 'cb-head' }, h('b', {}, 'Marble Chess'), h('span', {}, t('st_cross'))),
      st.levels.length ? cross(12) : h('p', { class: 'sd-note' }, t('st_empty')),
      st.levels.some((x) => x.games.length > 12) && h('p', { class: 'sd-note' }, t('st_crossLast', { n: 12 })));

    // the wall calendar: a sticker for every game in its result's colour; in hand a day with games can be clicked
    const keys = Object.keys(st.days).sort(), lastKey = keys.at(-1);
    v.cal ??= (lastKey ?? new Date().toISOString()).slice(0, 7);
    const canMonth = (d) => (d < 0 ? keys.length > 0 && keys[0].slice(0, 7) < v.cal : !!lastKey && lastKey.slice(0, 7) > v.cal);
    const turnMonth = (d) => { const [y, m] = v.cal.split('-').map(Number), z = new Date(y, m - 1 + d, 1); v.cal = `${z.getFullYear()}-${String(z.getMonth() + 1).padStart(2, '0')}`; v.day = null; redraw(); };
    const calendar = (big) => {
      const [Y, M] = v.cal.split('-').map(Number), lead = (new Date(Y, M - 1, 1).getDay() + 6) % 7, n = new Date(Y, M, 0).getDate();
      const wd = Array.from({ length: 7 }, (_, i) => new Date(2024, 0, 1 + i).toLocaleDateString(lang, { weekday: 'narrow' }));
      const day = (i) => {
        const k = `${v.cal}-${String(i).padStart(2, '0')}`, list = st.days[k] ?? [], can = big && list.length > 0;
        return h(can ? 'button' : 'span', {
          class: 'cal-day' + (list.length ? ' on' : '') + (v.day === k ? ' sel' : ''), title: list.map((e) => t('st_' + outcome(e))).join(', '),
          onclick: can ? () => { v.day = k; redraw(); } : null,
        }, h('i', {}, i), h('span', { class: 'cal-stk' }, list.slice(0, 6).map((e, j) => h('b', { class: 'stk ' + outcome(e), style: `--rot:${((i * 7 + j * 29) % 30) - 15}deg` }))));
      };
      const played = keys.filter((k) => k.startsWith(v.cal)).reduce((a, k) => a + st.days[k].length, 0);
      return h('div', { class: 'cal' + (big ? ' big' : '') },
        h('div', { class: 'cal-rings' }),
        h('div', { class: 'cal-pic', html: '<svg viewBox="0 0 100 100"><use href="#bk-wN"/></svg>' }),
        h('div', { class: 'cal-head' }, big && nav(-1, turnMonth, !canMonth(-1), t('prevMonth')),
          h('b', {}, monthName(v.cal)), big && nav(1, turnMonth, !canMonth(1), t('nextMonth'))),
        h('div', { class: 'cal-grid' }, wd.map((d) => h('span', { class: 'cal-wd' }, d)), Array.from({ length: lead }, () => h('span')), Array.from({ length: n }, (_, i) => day(i + 1))),
        big && h('div', { class: 'cal-foot' }, ['w', 'd', 'l'].map((k) => h('span', {}, h('b', { class: 'stk ' + k }), t('st_' + k))),
          h('span', { class: 'cal-n' }, t('st_monthGames', { n: played }))));
    };

    // the opening notebook: a line to each opening with a tally of wins, draws and losses; notes on the right page
    const tally = (n, seed) => {
      if (!n) return '';
      let d = '', x = 2;
      for (let g = 0; g < Math.ceil(n / 5); g++) {
        const k = Math.min(5, n - g * 5);
        for (let i = 0; i < Math.min(4, k); i++, x += 6) d += `M${x + jit(seed + x)} 3 L${x + jit(seed + x + 1)} 21`;
        if (k === 5) d += `M${x - 26} 16 L${x + 1} 7`;
        x += 8;
      }
      return `<svg viewBox="0 0 ${x} 24" style="width:${x / 24 * 1.9}em"><path d="${d}"/></svg>`;
    };
    const score = (o) => (o.w + o.d / 2) / o.n, tried = st.openings.filter((o) => o.n >= 2);
    const top = [...tried].sort((a, b) => score(b) - score(a))[0], low = [...tried].sort((a, b) => score(a) - score(b))[0];
    const notebook = () => h('div', { class: 'nb' },
      h('div', { class: 'nb-page left' },
        st.openings.length ? h('table', { class: 'ob' },
          h('tr', {}, h('th', {}, t('opening')), ['w', 'd', 'l'].map((k) => h('th', { class: k }, t('st_' + k)))),
          st.openings.map((o, i) => h('tr', {}, h('td', { class: 'hand' }, h('small', {}, o.eco + ' '), o.name),
            ['w', 'd', 'l'].map((k, j) => h('td', { class: 'tally', title: `${o[k]} ${t('st_' + k)}`, html: tally(o[k], i * 31 + j * 7) })))))
          : h('p', { class: 'hand nb-note' }, t('st_openNone'))),
      h('div', { class: 'nb-page right' },
        h('p', { class: 'hand nb-title' }, t('st_notes')),
        st.openings[0] && h('p', { class: 'hand nb-note' }, t('st_nbMost', { name: st.openings[0].name, n: st.openings[0].n })),
        top && h('p', { class: 'hand nb-note good' }, t('st_nbBest', { name: top.name, p: pct(score(top)) })),
        low && low !== top && h('p', { class: 'hand nb-note bad' }, t('st_nbWorst', { name: low.name, p: pct(score(low)) }))));

    // the report card of a month: a mark for each part of the game and the coach's remark
    const AREA_KEY = { opening: 'partOpening', middlegame: 'partMiddlegame', endgame: 'partEndgame', tactics: 'tactics', strategy: 'strategy' };
    v.rep = Math.max(0, Math.min(v.rep, st.reports.length - 1));
    const turnReport = (d) => { v.rep -= d; redraw(); }; // the list runs newest first
    const report = (big) => {
      const rc = st.reports[v.rep];
      if (!rc) return h('div', { class: 'rc' }, h('div', { class: 'rc-title' }, t('st_reportOf')), h('p', { class: 'sd-note' }, t('st_reportNone')));
      const marked = Object.entries(rc.grades).filter(([, g]) => g != null), mean = marked.reduce((a, [, g]) => a + g, 0) / marked.length;
      const sorted = [...marked].sort((a, b) => a[1] - b[1]), good = sorted[0], weak = sorted.at(-1);
      // an arrow where a mark moved by a quarter or more since the report card before (the list runs newest first)
      const before = st.reports[v.rep + 1], trend = (a) => {
        const g = rc.grades[a], p = before?.grades[a];
        if (g == null || p == null || Math.abs(p - g) < 0.25) return null;
        return h('span', { class: 'rc-trend ' + (g < p ? 'up' : 'down'), title: t(g < p ? 'rc_up' : 'rc_down') }, g < p ? '▲' : '▼');
      };
      const remark = [good && good[1] <= 3 && t('rmGood_' + good[0]), weak && weak !== good && weak[1] - good[1] >= 0.5 && t('rmWeak_' + weak[0]),
        t('rmAll_' + Math.min(5, Math.max(1, Math.round(mean))))].filter(Boolean).join(' ');
      return h('div', { class: 'rc' },
        h('div', { class: 'rc-letter' }, h('i', { html: '<svg viewBox="0 0 100 100"><use href="#bk-bK"/></svg>' }), h('span', {}, 'Marble Chess')),
        h('div', { class: 'rc-title' }, t('st_reportOf')),
        h('div', { class: 'rc-month' }, big && nav(-1, turnReport, v.rep >= st.reports.length - 1, t('prevMonth')),
          h('span', { class: 'hand' }, monthName(rc.month)), big && nav(1, turnReport, v.rep <= 0, t('nextMonth'))),
        h('p', { class: 'rc-for' }, t('st_reportFor'), ' ', h('span', { class: 'hand' }, t('you')), big && h('small', {}, ' · ' + t('st_gamesN', { n: rc.n }))),
        h('table', { class: 'rc-marks' }, Object.entries(AREA_KEY).map(([a, k]) => h('tr', {}, h('th', {}, t(k)),
          h('td', { class: 'hand' }, gradeText(rc.grades[a]), trend(a)), big && h('td', { class: 'rc-word' }, rc.grades[a] == null ? '' : t('grade' + markOf(rc.grades[a])))))),
        h('div', { class: 'rc-remark' }, h('small', {}, t('st_remark')), h('p', { class: 'hand' }, remark)),
        big && h('div', { class: 'rc-sign' }, h('span', { class: 'rc-seal' }, 'Marble Chess'), h('div', {}, h('span', { class: 'hand' }, 'M. Chess'), h('small', {}, t('st_coach')))));
    };

    // the balance: white's score against black's, the beam leaning to the better one
    const [cw, cbk] = [WHITE, BLACK].map((c) => st.colors.find((x) => x.color === c) ?? { n: 0, w: 0, d: 0, l: 0, score: null });
    const lean = (cw.score ?? 0.5) - (cbk.score ?? 0.5);
    const verdict = Math.abs(lean) < 0.05 ? t('st_balanceEven') : t('st_balanceLean', { side: t(lean > 0 ? 'white' : 'black') });
    const side2 = (x, k) => `${t(k)} ${pct(x.score)}${x.n ? ` (${wdl(x)})` : ''}`;

    // certificates for milestones; those still to come are blank, saying what earns them
    const got = st.milestones.filter((m) => m.entry);
    // the one in the frame (st.cert: the one hung up last, else the newest); ‹ › hang up another
    const hung = () => got.indexOf(st.cert);
    const hang = (d) => { st.cert = got[hung() + d]; cb.onHang(st.cert); redraw(); };
    const longTitle = (text) => (text.length > 22 ? 'long' : ''); // in the frame: three lines would push the seal off the paper
    // in the folder a click replays the game it was earned in (a book's certificate opens the book)
    const cert = (m, big, head = h('small', {}, t('st_cert'))) => m.entry
      ? h(big ? 'button' : 'div', { class: 'ce got', onclick: big ? () => cb.onOpen(m.entry) : null, title: big ? m.book ?? t('st_openGame') : null },
        head, h('b', { class: big ? '' : longTitle(t('ms_' + m.key, { book: m.book })) }, t('ms_' + m.key, { book: m.book })),
        h('span', { class: 'ce-date' }, t('st_awarded'), ' ', h('span', { class: 'hand' }, date(m.entry, { day: 'numeric', month: 'long', year: 'numeric' }))),
        h('span', { class: 'ce-foot' }, h('span', { class: 'ce-sign hand' }, 'M. Chess'), h('i', { class: 'ce-seal' })))
      : h('div', { class: 'ce' }, h('small', {}, t('st_certOpen')), h('b', {}, t('ms_' + m.key, { book: m.book })));

    // the folder: the certificates on two pages, the earned ones first
    const folder = () => {
      const all = [...got, ...st.milestones.filter((m) => !m.entry)], half = Math.ceil(all.length / 2);
      return h('div', { class: 'ce-folder' }, [all.slice(0, half), all.slice(half)].map((list) => h('div', { class: 'ce-page' }, h('div', { class: 'ce-grid' }, list.map((m) => cert(m, true))))));
    };

    // the games of the day picked, on a note beside the calendar
    const dayNote = () => v.day && h('div', { class: 'sx-day' },
      h('div', { class: 'overline' }, new Date(st.days[v.day][0].created).toLocaleDateString(lang, { weekday: 'long', day: 'numeric', month: 'long' })),
      st.days[v.day].map((e) => h('button', { class: 'sx-game', onclick: () => cb.onOpen(e) },
        h('span', { class: 'hand' }, new Date(e.created).toLocaleTimeString(lang, { hour: '2-digit', minute: '2-digit' })),
        h('span', {}, t('level', { n: LEVEL_ELO[e.level] }), ' · ', t(e.human === WHITE ? 'white' : 'black')),
        h('b', { class: 'stk-t ' + outcome(e) }, t('st_' + outcome(e))))));
    // the analysis of games not yet analysed (the report card and the notebook need it)
    const coverage = () => {
      if (cb.progress) return [t('st_analysing', { n: cb.progress[0], m: cb.progress[1] }), [t('st_stop'), cb.onStop]];
      if (!st.unanalysed) return null;
      return [t('st_analysed', { n: T.n - st.unanalysed, m: T.n }), [t('st_analyseRest'), cb.onAnalyse]];
    };
    return {
      passport, cross: crossPaper, openings: notebook, report: () => report(true), certs: folder,
      calendar: () => h('div', { class: 'cal-wall' }, calendar(true), dayNote()),
      cert: () => (st.cert ? cert(st.cert, false, h('div', { class: 'ce-head' }, got.length > 1 && nav(-1, hang, hung() <= 0, t('sx_hang')),
        h('small', {}, t('st_cert')), got.length > 1 && nav(1, hang, hung() >= got.length - 1, t('sx_hang'))))
        : h('div', { class: 'ce' }, h('small', {}, t('st_cert')), h('b', {}, t('sx_noCert')))),
      trophies: st.trophies, elo: LEVEL_ELO, shelf: { classic: t('st_classic'), c960: t('chess960') }, balance: { lean },
      titles: { passport: t('st_passport'), openings: t('st_openBook'), certs: t('st_certs') },
      // the bar: the whole study, or the thing in hand
      bar: (key) => {
        if (!key) {
          const cov = coverage();
          return { title: t('statistics'), sub: [T.n ? `${t('sx_games', { n: T.n })} · ${wdl(T)}` : t('st_empty'), st.pvp > 0 && t('st_pvp', { n: st.pvp }), cov?.[0]].filter(Boolean).join(' · '), links: cov ? [cov[1]] : [] };
        }
        const sub = key === 'balance' ? `${side2(cw, 'white')} · ${side2(cbk, 'black')} · ${verdict}`
          : key === 'certs' || key === 'cert' ? `${t(ABOUT[key][1])} · ${t('sx_certCount', { n: got.length, m: st.milestones.length })}`
            : key === 'calendar' && !v.day ? `${t(ABOUT[key][1])} ${t('sx_dayHint')}` : t(ABOUT[key][1]);
        return { title: t(ABOUT[key][0]), sub, links: key === 'cert' ? [[t('st_certs'), () => cb.onPick('certs')]] : [] };
      },
      // the arrow keys turn the month in hand, or hang up another certificate
      key: (ev, key) => {
        const d = { ArrowLeft: -1, ArrowRight: 1 }[ev.key];
        if (d && key === 'calendar' && canMonth(d)) { turnMonth(d); return true; }
        if (d && key === 'report' && st.reports[v.rep - d]) { turnReport(d); return true; }
        if (d && key === 'cert' && got[hung() + d]) { hang(d); return true; }
        return false;
      },
    };
  }

  // The study's bar: what is looked at, links, and the way back. o: { title, sub, links: [[label, fn]], back: [label, fn] }
  studyBar(o) {
    this.barEl?.remove();
    this.barEl = null;
    if (!o) return;
    this.barEl = h('div', { class: 'sheet-bar shelf-bar study-bar' },
      h('span', { class: 'shelf-label' }, h('b', {}, o.title), o.sub && h('small', {}, o.sub)),
      o.links.map(([label, fn]) => h('button', { class: 'link', onclick: fn }, label)),
      h('button', { class: 'link replay-close', onclick: o.back[1] }, o.back[0]));
    this.root.append(this.barEl);
  }

  // ---------- dialogs ----------
  // A question with yes and no. One at a time: a new one answers an open one with no (online, an offer can come in).
  confirm(text) {
    this.cancelDialog?.();
    return new Promise((resolve) => {
      const done = (v) => { this.dialogEl.classList.add('hidden'); this.dialogEl.replaceChildren(); this.cancelDialog = null; resolve(v); };
      const yes = h('button', { class: 'primary', onclick: () => done(true) }, t('yes'));
      this.dialogEl.replaceChildren(h('div', { class: 'dialog', role: 'alertdialog', 'aria-label': text },
        h('p', { class: 'dialog-text' }, text),
        h('div', { class: 'actions' }, yes, h('button', { class: 'link', onclick: () => done(false) }, t('no')))));
      this.dialogEl.classList.remove('hidden');
      this.cancelDialog = () => done(false);
      yes.focus();
    });
  }

  // A text to read: paragraphs with a blank line between them, each may begin with a **bold** phrase. Its button or Esc closes it.
  // onOk: the text is there to be accepted, and this follows once it is.
  info(title, text, onOk = null) {
    this.cancelDialog?.();
    const done = () => { this.dialogEl.classList.add('hidden'); this.dialogEl.replaceChildren(); this.cancelDialog = null; };
    const close = h('button', { class: onOk ? 'link' : 'primary', onclick: done }, t(onOk ? 'back' : 'close'));
    const ok = onOk && h('button', { class: 'primary', onclick: () => { done(); onOk(); } }, t('openAccept'));
    const para = (p) => { const m = p.match(/^\*\*(.+?)\*\* ([^]*)$/); return h('p', {}, m ? [h('b', {}, m[1]), ' ' + m[2]] : p); };
    this.dialogEl.replaceChildren(h('div', { class: 'dialog info', role: 'dialog', 'aria-label': title },
      h('p', { class: 'dialog-text' }, title), h('div', { class: 'info-text' }, text.split('\n\n').map(para)), h('div', { class: 'actions' }, ok, close)));
    this.dialogEl.classList.remove('hidden');
    this.cancelDialog = done;
    close.focus();
  }

  // PGN import: paste the text or open a file (or `text`, a file's dropped on the window). onImport(text) reads and stores
  // the games and says what came of it ({ list, dup, failed, bad, more, full }); the dialog closes once games went in, or
  // says why none did.
  importDialog(onImport, text = null) {
    return new Promise((resolve) => {
      const done = (v) => { this.dialogEl.classList.add('hidden'); this.dialogEl.replaceChildren(); this.cancelDialog = null; resolve(v); };
      const area = h('textarea', { class: 'pgn-input', spellcheck: 'false', 'aria-label': 'PGN', placeholder: '[White "…"]\n[Black "…"]\n\n1. e4 e5 2. Nf3 Nc6 …' });
      const problem = h('p', { class: 'ed-problem', role: 'alert' });
      const go = (text) => {
        if (!text.trim()) return area.focus();
        const r = onImport(text);
        if (r.list.length) return done(r);
        problem.textContent = r.full ? t('importFull') : r.dup ? t('importDupAll') : r.bad ? t(r.bad[0].key, { n: r.bad[1], move: r.bad[0].move }) : t('pgnNone');
      };
      const file = h('input', {
        type: 'file', accept: '.pgn,.txt', class: 'hidden',
        onchange: async () => {
          const f = file.files[0];
          file.value = '';
          if (f && f.size > 20e6) problem.textContent = t('fileTooBig');
          else if (f) go(await f.text());
        },
      });
      this.dialogEl.replaceChildren(h('div', { class: 'dialog import', role: 'dialog', 'aria-label': t('importPgn') },
        h('div', { class: 'import-head' }, h('p', { class: 'dialog-text' }, t('importPgn')), h('p', { class: 'import-hint' }, t('importHint'))),
        area, problem,
        h('div', { class: 'actions' },
          h('button', { class: 'primary', onclick: () => go(area.value) }, t('doImport')),
          h('button', { class: 'link', onclick: () => file.click() }, t('openFile')),
          h('button', { class: 'link', onclick: () => done(null) }, t('cancel')), file)));
      this.dialogEl.classList.remove('hidden');
      this.cancelDialog = () => done(null);
      area.focus();
      if (text !== null) go(text);
    });
  }

  get dialogOpen() { return !this.dialogEl.classList.contains('hidden'); }

  // While `work` (a promise) runs, a note in the corner says that something loads (after a moment, style.css). Returns work.
  busy(work) {
    this.busyEl.replaceChildren(h('i', { class: 'ld-line' }), t('loading'));
    this.busyEl.classList.add('show');
    this.busyN = (this.busyN ?? 0) + 1;
    const done = () => { if (!--this.busyN) this.busyEl.classList.remove('show'); };
    work.then(done, done);
    return work;
  }

  toast(text, ms = 3200) {
    this.toastEl.textContent = text;
    this.toastEl.classList.add('show');
    clearTimeout(this.toastTimer);
    this.toastTimer = setTimeout(() => this.toastEl.classList.remove('show'), ms);
  }

  // ---------- HUD ----------
  // opts: { onMenu, onSheet, onUndo, onHint, onAnalysis, onView, onResign, onAbort (in its place before the first move),
  // onDraw, showUndo, showHint, showDraw, showResign, replay, analysis, chat (online: see chat()) }
  showHud(opts) {
    this.hudOpts = opts;
    this.hudRender = () => {
      const o = this.hudOpts;
      const btn = (icon, label, fn, show, on) => show && h('button', { class: 'hud-btn' + (on ? ' on' : ''), 'aria-label': label, 'data-label': label, onclick: fn, html: icon });
      // the status line and the analysis panel stay in place across redraws, so they can slide and the eval bar can grow
      const prev = this.hudEl.querySelector('.analysis:not(.leave)');
      const keep = prev?.querySelector('.ana-moves')?.scrollTop, keepRep = prev?.querySelector('.rep-body')?.scrollTop, barW = prev?.querySelector('.eval-bar span')?.style.width;
      const score = prev?.querySelector('.ana-eval')?.textContent;
      this.statusEl ??= h('div', { class: 'status', 'aria-live': 'polite' });
      for (const c of [...this.hudEl.children]) if (c !== this.statusEl && c !== prev && c !== this.chatEl && c !== this.typeEl && !c.classList.contains('leave')) c.remove();
      if (!this.statusEl.isConnected) this.hudEl.prepend(this.statusEl);
      this.hudEl.classList.toggle('ana', !!o.analysis);
      this.statusEl.before(h('button', { class: 'hud-menu', onclick: o.onMenu }, h('span', { class: 'ico', html: ICON.menu }), t('menu')));
      this.statusEl.after(...[
        h('div', { class: 'hud-actions' },
          o.chat && h('button', { class: 'hud-btn' + (o.chat.open ? ' on' : ''), 'aria-label': t('chat'), 'data-label': t('chat'), onclick: o.chat.onToggle, html: ICON.chat },
            o.chat.unread > 0 && h('span', { class: 'hud-badge' }, o.chat.unread > 9 ? '9+' : o.chat.unread)),
          o.pen && btn(ICON.pen, t('penTool'), o.pen.onToggle, true, o.pen.on),
          o.peek && btn(ICON.eye, o.peek.label ?? t(o.peek.on ? 'unpeek' : 'peek'), o.peek.onToggle, true, o.peek.on),
          btn(ICON.sheet, t('scoreSheet'), o.onSheet, !!o.onSheet),
          btn(ICON.undo, o.undoLabel || t('undo'), o.onUndo, o.showUndo),
          btn(ICON.hint, t('hint'), o.onHint, o.showHint),
          btn(ICON.chart, t('analysis') + ' (A)', o.onAnalysis, !!o.onAnalysis, !!o.analysis),
          btn(ICON.view, t('resetView'), o.onView, true),
          btn(ICON.camera, t('photo'), o.onPhoto, !!o.onPhoto),
          o.showDraw && h('button', { class: 'hud-btn glyph', 'aria-label': o.drawLabel || t('draw'), 'data-label': o.drawLabel || t('draw'), onclick: o.onDraw }, '½'),
          o.onAbort ? btn(ICON.close, t('abort'), o.onAbort, true) : btn(ICON.flag, t('resign'), o.onResign, o.showResign)),
        o.pen?.on && this.penBar(o.pen),
        o.replay && this.replayBar(o.replay),
        o.training && this.trainingBar(o.training),
        o.lesson && this.lessonBar(o.lesson),
      ].filter(Boolean));
      if (o.analysis) {
        const panel = this.analysisPanel(o.analysis);
        if (prev) {
          prev.className = panel.className + (prev.classList.contains('enter') ? ' enter' : '');
          prev.replaceChildren(...panel.childNodes);
        } else {
          panel.classList.add('enter');
          this.hudEl.append(panel);
        }
      } else if (prev) {
        prev.classList.add('leave');
        setTimeout(() => prev.remove(), 320);
      }
      if (o.chat?.open) this.chat(o.chat); else this.chatGone();
      // the box to type moves in stays in place across redraws, with what is half typed
      if (!o.typing) { this.typeEl?.remove(); this.typeEl = null; } else if (!this.typeEl) this.typeBox(o.typing.example);
      this.setStatus(this.lastStatus || {});
      // the eval bar grows from where it was; while the new position is being scored, bar and number stay as they were
      const bar = this.hudEl.querySelector('.analysis:not(.leave) .eval-bar span');
      if (bar && barW && barW !== bar.style.width) {
        const w = bar.style.width || barW;
        bar.style.width = barW;
        void bar.offsetWidth; // commit the old width, so the change to the new one is a transition
        bar.style.width = w;
      }
      const num = this.hudEl.querySelector('.analysis:not(.leave) .ana-eval');
      if (num?.textContent === '…' && score && score !== '…') { num.textContent = score; num.classList.add('stale'); }
      // the move list keeps its scroll across redraws and brings the current move into view
      const list = this.hudEl.querySelector('.analysis:not(.leave) .ana-moves'), on = list?.querySelector('.on');
      if (list) list.scrollTop = keep ?? 0;
      if (on && (on.offsetTop < list.scrollTop || on.offsetTop + on.offsetHeight > list.scrollTop + list.clientHeight)) list.scrollTop = on.offsetTop - list.clientHeight / 2;
      const rep = this.hudEl.querySelector('.analysis:not(.leave) .rep-body');
      if (rep && keepRep) rep.scrollTop = keepRep;
    };
    this.hudEl.classList.remove('hidden'); // first: a hidden box takes no focus
    this.hudRender();
  }

  updateHud(patch) { Object.assign(this.hudOpts, patch); this.hudRender(); }

  // Blindfold chess: a move typed in and Enter. onMove says whether there is such a move; if not, the text stays to be put right.
  typeBox(example) {
    const input = h('input', { class: 'type-move', type: 'text', maxlength: 12, spellcheck: 'false', autocomplete: 'off', placeholder: t('typeEx', { m: example }), 'aria-label': t('typeMove') });
    this.typeEl = h('form', { class: 'type-box' }, h('label', {}, t('typeMove'), input), h('button', { 'aria-label': t('typeMove'), html: ICON.tick }));
    this.typeEl.addEventListener('submit', (e) => {
      e.preventDefault();
      const ok = !input.value.trim() || this.hudOpts.typing.onMove(input.value.trim());
      if (ok) input.value = ''; else input.select();
    });
    this.hudEl.append(this.typeEl);
    input.focus();
  }

  // The pen's colours and line styles, below the buttons while it is on. o: { color, style, inks: { name: colour }, onColor, onStyle }
  penBar(o) {
    const hex = (c) => '#' + c.toString(16).padStart(6, '0');
    const opt = (cls, on, label, fn, attrs) => h('button', { class: cls + (on ? ' on' : ''), 'aria-pressed': String(on), 'aria-label': label, title: label, onclick: fn, ...attrs });
    return h('div', { class: 'pen-bar', role: 'group', 'aria-label': t('penTool'), style: '--ink:' + hex(o.inks[o.color]) },
      Object.entries(o.inks).map(([k, c]) => opt('ink', k === o.color, t('ink_' + k), () => o.onColor(k), { style: 'background:' + hex(c) })),
      h('i'),
      ARROW_STYLES.slice(0, 4).map((st) => opt('swatch', st === o.style, t('arr_' + st), () => o.onStyle(st), { html: arrowIcon(st) })));
  }

  hideHud() {
    this.hudEl.classList.add('hidden');
    this.hudRender = null;
    this.chatGone();
    this.hudEl.querySelectorAll('.analysis').forEach((el) => el.remove()); // a later game starts without it
  }

  // The chat beside an online game, open in the HUD: what was said (the newest at the bottom), the quick words, a line to
  // write (Enter sends, Esc closes) and the switch that hides the other side's words. It stays in place when the HUD is
  // drawn anew, so a line half written stays too. o: { log: [{ who, text, mine }], quick: [key], muted, onSend(text) →
  // sent?, onQuick(key), onMute, onToggle, talk (with a stranger: { mine, theirs }, who wants more than the quick words:
  // the line comes once both do), onTalk }
  chat(o) {
    this.chatOpts = o;
    if (this.chatEl?.dataset.lang !== getLang()) { // first, or in another language
      this.chatEl?.remove();
      const input = h('input', { class: 'chat-input', maxlength: 200, placeholder: t('chatHint'), 'aria-label': t('chatHint'), autocomplete: 'off' });
      const send = () => { if (this.chatOpts.onSend(input.value)) input.value = ''; input.focus(); };
      input.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') { e.preventDefault(); send(); }
        if (e.key === 'Escape') { e.stopPropagation(); this.chatOpts.onToggle(); } // closes the chat, not the game
      });
      this.chatEl = h('div', { class: 'chat', 'data-lang': getLang() },
        h('div', { class: 'chat-head' }, h('span', { class: 'overline' }, t('chat')),
          h('button', { class: 'link chat-mute', onclick: () => this.chatOpts.onMute() }),
          h('button', { class: 'ana-close', onclick: () => this.chatOpts.onToggle(), html: ICON.close, 'aria-label': t('close'), title: t('close') })),
        h('div', { class: 'chat-log', role: 'log' }),
        h('div', { class: 'chat-quick' }, o.quick.map((k) => h('button', { class: 'chat-chip', onclick: () => this.chatOpts.onQuick(k) }, t('chat_' + k)))),
        h('div', { class: 'chat-line' }, input, h('button', { class: 'link', onclick: send }, t('chatSend'))),
        h('div', { class: 'chat-talk' }, h('span', { role: 'status' }), h('button', { class: 'link', onclick: () => this.chatOpts.onTalk() })));
    }
    const talk = this.chatEl.querySelector('.chat-talk'), free = !o.talk || (o.talk.mine && o.talk.theirs);
    this.chatEl.querySelector('.chat-line').hidden = !free;
    talk.hidden = !o.talk;
    if (o.talk) {
      const k = free ? 'Both' : o.talk.mine ? 'Mine' : o.talk.theirs ? 'Theirs' : 'None';
      talk.firstChild.textContent = t('talk' + k);
      talk.lastChild.textContent = t('talkDo' + k);
    }
    const log = this.chatEl.querySelector('.chat-log'), mute = this.chatEl.querySelector('.chat-mute');
    log.replaceChildren(...o.log.map((x) => h('p', { class: x.mine ? 'mine' : '' }, h('b', {}, x.who), x.text)),
      o.muted ? h('p', { class: 'chat-muted' }, t('chatMuted')) : '');
    mute.textContent = t(o.muted ? 'chatUnmute' : 'chatMute');
    mute.setAttribute('aria-pressed', String(!!o.muted));
    if (!this.chatEl.isConnected) { this.hudEl.append(this.chatEl); this.chatEl.querySelector('input').focus(); }
    log.scrollTop = log.scrollHeight;
  }
  chatGone() { this.chatEl?.remove(); this.chatEl = null; }

  // { text, kind: ''|'check'|'thinking'|'over', turn: 0|8|null, times: [w, b] | null, active, material: [w, b] points | null,
  //   ping: { ms, relay } (online: there and back to the opponent) | null }
  setStatus(st) {
    this.lastStatus = st;
    if (!this.statusEl) return;
    const kids = [h('div', { class: 'status-line' },
      st.turn != null && h('span', { class: 'turn-dot ' + (st.turn === BLACK ? 'b' : 'w') }),
      h('span', { class: 'status-text' }, st.text || '')), st.note && h('div', { class: 'status-note' }, st.note)];
    if (st.times) {
      const time = (i, color) => h('span', { class: 'time' + (st.active === color ? ' on' : '') + (st.times[i] < 20000 ? ' low' : '') },
        h('i', { class: 'turn-dot ' + (color ? 'b' : 'w') }), formatTime(st.times[i]));
      kids.push(h('div', { class: 'times' }, time(0, 0), time(1, BLACK)));
    }
    if (st.material) {
      const [w, b] = st.material, n = (v, more) => (more ? h('b', {}, v) : v);
      kids.push(h('div', { class: 'material', title: t('materialOf', { w, b }) }, t('material'), ' ',
        h('i', { class: 'turn-dot w' }), n(w, w > b), ' : ', n(b, b > w), h('i', { class: 'turn-dot b' })));
    }
    if (st.ping) {
      const { ms, relay } = st.ping;
      kids.push(h('div', { class: 'net-ping ' + (ms < 150 ? 'ok' : ms < 400 ? 'wait' : 'warn'), title: t('pingTip') },
        h('i', { class: 'net-dot' }), t('pingMs', { n: ms }), relay && ' · ' + t('pingRelay')));
    }
    this.statusEl.className = 'status ' + (st.kind || '');
    this.statusEl.replaceChildren(...kids.filter(Boolean));
  }

  // Reading the score sheet up close: page turning and the way back. o: { page, pages, onPrev, onNext, onClose } or null.
  sheetBar(o) {
    this.barEl?.remove();
    this.barEl = null;
    this.hudEl.classList.toggle('reading', !!o);
    if (!o) return;
    const b = (icon, fn, label, off) => h('button', { class: 'hud-btn', onclick: fn, html: icon, 'aria-label': label, title: label, disabled: off });
    this.barEl = h('div', { class: 'sheet-bar' },
      b(ICON.left, o.onPrev, t('prevPage'), o.page <= 0),
      h('span', { class: 'replay-pos' }, t('pageOf', { n: o.page + 1, m: o.pages })),
      b(ICON.right, o.onNext, t('nextPage'), o.page >= o.pages - 1),
      h('button', { class: 'link replay-close', onclick: o.onClose }, t('close')));
    this.root.append(this.barEl);
  }

  // The library's bar. o: at the shelf { title, sub, onBack }; with a book open { pos, first, last, zoomed, onPrev,
  // onNext, onContents, onIndex, onZoom, onShelf }; null: none
  libraryBar(o) {
    this.barEl?.remove();
    this.barEl = null;
    if (!o) return;
    const b = (icon, fn, label, off) => h('button', { class: 'hud-btn', onclick: fn, html: icon, 'aria-label': label, title: label, disabled: off });
    const link = (label, fn) => h('button', { class: 'link', onclick: fn }, label);
    this.barEl = o.onShelf
      ? h('div', { class: 'sheet-bar book-bar' },
        b(ICON.left, o.onPrev, t('bookPrev'), o.first), h('span', { class: 'replay-pos' }, o.pos), b(ICON.right, o.onNext, t('bookNext'), o.last),
        link(t('bookContents'), o.onContents), link(t('bookIndex'), o.onIndex), link(t(o.zoomed ? 'bookTable' : 'bookNear'), o.onZoom),
        h('button', { class: 'link replay-close', onclick: o.onShelf }, t('bookShelve')))
      : h('div', { class: 'sheet-bar shelf-bar' },
        h('span', { class: 'shelf-label' }, h('b', {}, o.title), o.sub && h('small', {}, o.sub)),
        o.onSearch && link(t('search'), o.onSearch),
        h('button', { class: 'link replay-close', onclick: o.onBack }, t('back')));
    this.root.append(this.barEl);
  }

  // Searching the books, over the shelf. o: { q, onSearch(q) → Promise of hits (book.js searchBooks), onPick(hit), onBack }
  showBookSearch(o) {
    let q = o.q, hits = null, asked = 0, timer = 0;
    const list = h('div', { class: 'bs-hits' });
    const fill = (busy) => list.replaceChildren(
      (busy || hits) && h('div', { class: 'overline bs-count' }, busy ? '…' : hits.length ? t('searchHits', { n: hits.length }) : t('searchNone')),
      ...(busy ? [] : hits ?? []).map((x) => h('button', { class: 'bs-hit', onclick: () => o.onPick(x) },
        h('span', { class: 'bs-where' }, h('span', {}, [...new Set([x.title, x.head])].filter(Boolean).join(' · ')), h('span', {}, t('pageN', { n: x.page }))),
        h('span', { class: 'bs-text' }, x.before, h('mark', {}, x.hit), x.after))));
    const run = async () => {
      const n = ++asked, ask = q.trim().length >= 2;
      if (ask) fill(true);
      const found = ask ? await o.onSearch(q) : null;
      if (n === asked) { hits = found; fill(); }
    };
    const input = h('input', { class: 'desk-search bs-input', type: 'search', placeholder: t('searchBooks'), 'aria-label': t('searchBooks'), spellcheck: 'false',
      oninput: (e) => { q = e.target.value; clearTimeout(timer); timer = setTimeout(run, 200); } });
    this.panel(() => {
      input.value = q;
      requestAnimationFrame(() => input.focus());
      return h('div', { class: 'page book-search' },
        h('div', { class: 'overline' }, t('book')),
        h('h1', { class: 'title' }, t('search')),
        h('div', { class: 'bs-row' }, input, h('button', { class: 'link', onclick: o.onBack }, t('back'))),
        list);
    });
    if (q) run();
  }

  // Arranging the table. o: { items: [{ key, label, on }], onToggle(key), onReset, onDone } or null
  arrangeBar(o) {
    this.barEl?.remove();
    this.barEl = null;
    if (!o) return;
    this.barEl = h('div', { class: 'sheet-bar arrange-bar' },
      h('span', { class: 'arrange-hint' }, t('arrangeHint')),
      o.items.map((it) => h('button', { class: 'opt' + (it.on ? ' on' : ''), role: 'switch', 'aria-checked': String(it.on), onclick: () => o.onToggle(it.key) }, it.label)),
      o.light && h('button', { class: 'opt' + (o.light.on ? ' on' : ''), role: 'switch', 'aria-checked': String(o.light.on), onclick: o.light.onToggle }, t('decor_light')),
      h('button', { class: 'link', onclick: o.onReset }, t('resetLayout')),
      h('button', { class: 'link replay-close', onclick: o.onDone }, t('done')));
    this.root.append(this.barEl);
  }

  // Photo mode's bar. o: { views, view (the one chosen), lens, f, onView(name), onLens(mm), onAperture(f),
  // onSave(step) → once saved, onBack }
  photoBar(o) {
    this.barEl?.remove();
    this.barEl = null;
    if (!o) return;
    // lenses and apertures grow by factors
    const dial = (label, [from, to], value, show, set) => {
      const out = h('b', {}, show(value)), k = Math.log(to / from);
      return h('label', { class: 'dial' }, h('span', {}, label, out),
        volume(Math.log(value / from) / k, (x) => { const v = from * Math.exp(k * x); out.textContent = show(v); set(v); }, label, 0.01));
    };
    const save = h('button', { class: 'primary', onclick: async () => {
      save.disabled = true;
      await o.onSave((part) => { save.textContent = t('photoTaking', { n: Math.round(part * 100) }); });
      save.disabled = false;
      save.textContent = t('photoSave');
    } }, t('photoSave'));
    this.barEl = h('div', { class: 'sheet-bar photo-bar', role: 'group', 'aria-label': t('photo') },
      h('div', {}, o.views.map((v) => h('button', { class: 'opt' + (v === o.view ? ' on' : ''), 'aria-pressed': String(v === o.view), onclick: () => o.onView(v) }, t('ph_' + v)))),
      h('div', {},
        dial(t('photoLens'), [18, 135], o.lens, (v) => Math.round(v) + ' mm', o.onLens),
        dial(t('photoBlur'), [22, 1.2], o.f, (v) => 'f/' + (v < 10 ? v.toFixed(1) : Math.round(v)), o.onAperture),
        save, h('button', { class: 'link', onclick: o.onBack }, t('back'))));
    this.root.append(this.barEl);
  }

  // The analysis beside the board. Moves: the score in numbers and words; the coach, which says what the move on the
  // board was worth (its class, from brilliant to blunder) and what was better (a green arrow on the board, the
  // engine's next move a blue one); the eval graph (click to jump); the moves, the notable ones marked. A finished
  // game's review adds the report: accuracy and a rough strength per player, the classes counted, the parts of the
  // game rated. a: see analysisView() in main.js
  analysisPanel(a) {
    const n = a.sans.length, rv = a.review, e = a.eval, c = a.coach, busy = a.progress < 1;
    const side = (white) => t(white ? 'white' : 'black');
    const bold = (text, part) => { const i = text.indexOf(part); return i < 0 ? text : [text.slice(0, i), h('b', {}, part), text.slice(i + part.length)]; };
    // the graph: white's share of the winning chances under the curve, notable moves as dots, the position as a line
    const W = 280, H = 64, x = (i) => (n ? (i / n) * W : 0), y = (v) => H - (winPercent(v) / 100) * H;
    const pts = a.evals.map((v, i) => v != null && [x(i), y(v)]).filter(Boolean);
    const area = pts.length ? `<path class="g-area" d="M0,${H} ${pts.map(([px, py]) => `L${px.toFixed(1)},${py.toFixed(1)}`).join(' ')} L${pts.at(-1)[0].toFixed(1)},${H}Z"/>` : '';
    const dots = rv ? rv.classes.map((k, i) => NOTABLE.includes(k) && `<line class="g-dot k-${k}" x1="${x(i + 1)}" x2="${x(i + 1)}" y1="${y(a.evals[i + 1])}" y2="${y(a.evals[i + 1])}"/>`).filter(Boolean).join('') : '';
    const graph = h('div', {
      class: 'ana-graph', title: t('jumpHint'),
      html: `<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="none">${area}<line class="g-mid" x1="0" x2="${W}" y1="${H / 2}" y2="${H / 2}"/><line class="g-now" x1="${x(a.ply)}" x2="${x(a.ply)}" y1="0" y2="${H}"/>${dots}</svg>`,
      onclick: (ev) => { const r = ev.currentTarget.getBoundingClientRect(); a.onJump(Math.round(((ev.clientX - r.left) / r.width) * n)); },
    });
    const head = h('div', { class: 'ana-head' },
      h('div', { class: 'overline' }, busy ? t('analysing', { n: Math.min(99, Math.round(a.progress * 100)) }) : t('analysis')),
      a.by && h('span', { class: 'ana-by' }, a.by),
      a.onClose && h('button', { class: 'ana-close', onclick: a.onClose, html: ICON.close, 'aria-label': t('close'), title: t('close') }));
    const tabs = a.onTab && h('div', { class: 'tablist ana-tabs', role: 'tablist' }, [['report', t('reportTab')], ['moves', t('movesTab')]].map(([k, label]) =>
      h('button', { class: 'tab' + (a.tab === k ? ' on' : ''), role: 'tab', 'aria-selected': String(a.tab === k), onclick: () => a.onTab(k) }, label)));
    if (a.tab === 'report' && !a.training) {
      // the report comes in one piece once every move is scored; until then a ring shows how far the engine is
      // (a redraw during the fade-in carries on where it was)
      if (this.repBusy && !busy) this.repDoneAt = performance.now();
      this.repBusy = busy;
      const since = performance.now() - (this.repDoneAt ?? -1e9), fresh = since < 500;
      if (busy) {
        const C = 2 * Math.PI * 42, pct = Math.min(99, Math.round(a.progress * 100));
        return h('aside', { class: 'analysis report' }, head, tabs, h('div', { class: 'rep-wait', role: 'progressbar', 'aria-valuenow': pct, 'aria-valuemin': 0, 'aria-valuemax': 100 },
          h('div', { class: 'rep-ring', html: `<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="42" class="bg"/><circle cx="50" cy="50" r="42" class="val" stroke-dasharray="${C.toFixed(1)}" stroke-dashoffset="${(C * (1 - a.progress)).toFixed(1)}"/></svg>` },
            h('b', {}, pct + ' %')),
          h('p', {}, t('reportWait')),
          h('button', { class: 'link rep-go', onclick: () => a.onTab('moves') }, t('viewMoves') + ' ›')));
      }
      const num = (v) => (v == null ? '·' : v.toLocaleString(getLang(), { minimumFractionDigits: 1 }));
      const players = h('div', { class: 'rep-players' }, a.names.map((name, i) => h('div', { class: 'rep-player' },
        h('div', { class: 'rep-name' }, h('i', { class: 'turn-dot ' + (i ? 'b' : 'w') }), name),
        h('b', { class: 'rep-acc' }, rv ? num(rv.acc[i]) : '…'),
        h('span', { class: 'rep-sub' }, t('accuracy')),
        h('span', { class: 'rep-elo', title: t('eloHint') }, rv?.acc[i] == null || busy ? '' : ((elo) => (elo ? t('estStrength', { elo }) : t('eloShort')))(
          eloFor(rv.acc[i], Object.values(rv.counts[i]).reduce((x, y) => x + y, 0), !a.by))))));
      const cell = (k) => h('td', {}, k ? badge(k, true) : h('span', { class: 'rep-none' }, '·'));
      const parts = [['partOpening', 0], ['partMiddlegame', 1], ['partEndgame', 2]];
      return h('aside', { class: 'analysis report' + (a.live ? ' live' : '') }, head, tabs,
        h('div', { class: 'rep-body' + (fresh ? ' fresh' : ''), style: fresh ? `animation-delay:-${Math.round(since)}ms` : '' },
          players, graph,
          h('table', { class: 'rep-table' },
            ['brilliant', 'great', 'best', 'excellent', 'good', 'book', 'inaccuracy', 'mistake', 'miss', 'blunder'].map((k) => h('tr', { class: rv && !rv.counts[0][k] && !rv.counts[1][k] ? 'zero' : '' },
              h('th', {}, badge(k, true), classLabel(k)), [0, 1].map((i) => h('td', {}, rv ? rv.counts[i][k] : '…'))))),
          h('table', { class: 'rep-table rep-parts' },
            parts.map(([key, k]) => h('tr', {}, h('th', {}, t(key)), [0, 1].map((i) => cell(rv?.report[i].parts[k])))),
            h('tr', { title: t('tacticsHint') }, h('th', {}, t('tactics')), [0, 1].map((i) => {
              const tc = rv?.report[i].tactics;
              return h('td', {}, tc?.chances ? [h('span', { class: 'rep-of' }, `${tc.used}/${tc.chances}`), badge(tc.rating, true)] : h('span', { class: 'rep-none' }, '·'));
            })),
            h('tr', { title: t('strategyHint') }, h('th', {}, t('strategy')), [0, 1].map((i) => cell(rv?.report[i].strategy)))),
          h('button', { class: 'link rep-go', onclick: () => a.onTab('moves') }, t('viewMoves') + ' ›')));
    }
    const mv = (i) => {
      const k = rv?.classes[i];
      return h('button', { class: 'ana-mv' + (i === a.ply - 1 ? ' on' : ''), onclick: () => a.onJump(i + 1) },
        a.sans[i], NOTABLE.includes(k) && h('span', { class: 'mv-mark k-' + k }, MARK[k]));
    };
    // numbered from the game's first move; a game that starts with black's move leaves white's first cell empty
    const off = a.wf ? 0 : 1, rows = [];
    for (let k = 0; k < n + off; k += 2) rows.push(h('span', { class: 'ana-no' }, a.firstNo + k / 2), k >= off ? mv(k - off) : h('span'), k + 1 - off < n ? mv(k + 1 - off) : h('span'));
    // the coach
    const words = e == null ? null : evalWords(e);
    const err = ERRORS.includes(c.kind), judged = c.kind in MARK && !['start', 'pending', 'retry'].includes(c.kind);
    const title = c.kind === 'start' ? t('startPos') : c.kind === 'retry' ? t(c.quiz ? 'findMove' : 'findBetter', { side: side(c.white) }) : [
      c.retry && c.kind !== 'pending' && h('span', { class: 'coach-verdict' }, t(c.kind === 'best' ? 'right' : err ? 'notYet' : 'alsoGood') + ' '),
      c.shown && h('span', { class: 'coach-verdict' }, t('solutionIs') + ' '),
      h('b', {}, c.move), ' · ', c.kind === 'pending' ? t('coachPending') : classLabel(c.kind)];
    const pct = (v) => Math.round(c.white ? winPercent(v) : 100 - winPercent(v)) + ' %';
    // the arrow's own picture explains its colour; a click shows it another way or hides it
    const arrowKey = (kind) => { const st = a.arrowStyle?.[kind] ?? 'solid', label = `${t('arrowCycle')} (${t('arr_' + st)})`;
      return h('button', { class: 'swatch ' + kind, onclick: a.onArrowStyle && (() => a.onArrowStyle(kind)), title: label, 'aria-label': label, html: arrowIcon(st) }); };
    const act = (label, fn) => fn && h('button', { class: 'link', onclick: fn }, label);
    const coach = h('div', { class: 'coach k-' + c.kind },
      badge(c.kind),
      h('div', { class: 'coach-body' },
        h('div', { class: 'coach-title' }, title),
        (c.kind === 'retry' || judged) && h('p', {}, t(c.kind === 'retry' ? 'retryHint' : 'why_' + c.kind)),
        c.change && h('p', { class: 'coach-change' }, t('chances', { side: side(c.white), a: pct(c.change[0]), b: pct(c.change[1]) }),
          h('span', { class: 'num' }, ` (${formatEval(c.change[0])} → ${formatEval(c.change[1])})`)),
        c.better && h('p', { class: 'ana-line better' }, arrowKey('better'), bold(t('betterWas', { move: c.better }), c.better)),
        c.line && h('p', { class: 'coach-line' }, t('variation') + ': ', h('span', {}, c.line)),
        c.motif && h('p', { class: 'coach-book' }, c.motif.text, c.motif.ref && [' → ', h('button', { onclick: c.motif.onRef }, c.motif.ref)]),
        h('div', { class: 'coach-actions' }, act(t('retry'), a.onRetry), act(t('solution'), a.onSolution), act(t('backToGameLine'), a.onBackToGame), act(t('showBest'), a.onShowBest))));
    const score = [h('div', { class: 'ana-score' },
      h('b', { class: 'ana-eval' }, e == null ? '…' : formatEval(e)),
      words && h('span', {}, t(words.key, { side: words.side && side(words.side === 'white'), n: words.n }))),
    h('div', { class: 'eval-bar' + (busy ? ' busy' : '') }, h('span', { style: e == null ? '' : `width:${winPercent(e)}%` }))];
    // a puzzle: the position, what was played in the game, the try and its verdict; no move list to give it away
    if (a.training) {
      const tr = a.training;
      return h('aside', { class: 'analysis training' },
        h('div', { class: 'ana-head' },
          h('div', { class: 'overline' }, t('training')),
          h('button', { class: 'ana-close', onclick: tr.onEnd, html: ICON.close, 'aria-label': tr.back, title: tr.back })),
        h('p', { class: 'train-info' }, tr.info, h('br'), tr.ask ? h('b', {}, tr.ask) : [t('playedInGame'), ' ', h('b', {}, tr.played)]),
        score, coach,
        tr.solved && h('div', { class: 'train-next' }, h('span', { class: 'train-solved' + (tr.help ? ' help' : '') }, '✓ ' + t(tr.help ? 'solvedWithHelp' : 'solved')),
          h('button', { class: 'primary', onclick: tr.onNext ?? tr.onEnd }, tr.onNext ? t('nextPuzzle') : t('trainingDone'))));
    }
    const nav = h('span', { class: 'ana-nav' },
      h('button', { class: 'hud-btn', onclick: a.onPrevMove, disabled: !a.onPrevMove, html: ICON.left, 'aria-label': t('prevMove'), title: t('prevMove') }),
      h('button', { class: 'hud-btn', onclick: a.onNextMove, disabled: !a.onNextMove, html: ICON.right, 'aria-label': t('nextMove'), title: t('nextMove') }));
    return h('aside', { class: 'analysis' + (a.live ? ' live' : '') }, head, tabs,
      a.opening && h('div', { class: 'ana-opening' }, h('span', { class: 'eco' }, a.opening.tag), a.opening.name,
        a.opening.ref && [' → ', h('button', { onclick: a.opening.ref.open }, a.opening.ref.label)]),
      score,
      // the engine's three best moves, then the coach: both keep one height, whatever the move, so all below stays put
      (a.next.length > 0 || !a.live) && h('div', { class: 'ana-line next' }, a.next.length > 0 && arrowKey('next'), h('ol', { 'aria-label': t('bestMoves') }, a.next.map((x) => h('li', {},
        h('button', { onclick: a.onTry && (() => a.onTry(x.uci)), disabled: !a.onTry }, h('b', {}, x.move), h('span', {}, formatEval(x.score))))))),
      h('div', { class: 'ana-mid' }, coach,
        a.tip && h('p', { class: 'ana-tip' }, a.tip)),
      graph,
      h('div', { class: 'ana-moves-head' }, h('span', { class: 'overline' }, t('movesTab')), nav),
      h('div', { class: 'ana-moves' }, rows));
  }

  // the chess school: { text (what the lesson explains), n, m (task n of m), onBook, onEnd }
  lessonBar(o) {
    return h('div', { class: 'replay lesson' },
      h('div', { class: 'replay-progress' }, h('span', { style: `width:${(100 * o.n) / o.m}%` })),
      h('p', {}, o.text),
      h('div', { class: 'replay-row' },
        h('span', { class: 'replay-pos' }, t('sc_task', { n: o.n, m: o.m })),
        h('button', { class: 'link', onclick: o.onBook }, t('sc_book')),
        h('button', { class: 'link replay-close', onclick: o.onEnd }, t('school'))));
  }
  // training: { n, m (of the sheet), no, sheet, back (label), onPrev, onNext, onEnd }
  trainingBar(r) {
    const b = (icon, fn, label) => h('button', { class: 'hud-btn', onclick: fn, html: icon, 'aria-label': label, title: label, disabled: !fn });
    return h('div', { class: 'replay' },
      h('div', { class: 'replay-progress' }, h('span', { style: `width:${(100 * r.n) / r.m}%` })),
      h('div', { class: 'replay-row' },
        b(ICON.prev, r.onPrev, t('prevPuzzle')),
        h('span', { class: 'replay-pos' }, t('puzzleOnSheet', { n: r.no, s: r.sheet })),
        b(ICON.next, r.onNext, t('nextPuzzle')),
        h('button', { class: 'link replay-close', onclick: r.onEnd }, r.back)));
  }

  // replay: { ply, total, playing, onFirst, onPrev, onNext, onLast, onToggle, onClose }
  replayBar(r) {
    const b = (icon, fn, label) => h('button', { class: 'hud-btn', onclick: fn, html: icon, 'aria-label': label });
    return h('div', { class: 'replay' },
      h('div', { class: 'replay-progress' }, h('span', { style: `width:${r.total ? (100 * r.ply) / r.total : 0}%` })),
      h('div', { class: 'replay-row' },
        b(ICON.first, r.onFirst, t('firstMove')), b(ICON.prev, r.onPrev, t('prevMove')),
        h('span', { class: 'replay-pos' }, t('moveOf', { n: r.ply, total: r.total })),
        b(r.playing ? ICON.pause : ICON.play, r.onToggle, t('autoplay')), b(ICON.next, r.onNext, t('nextMove')), b(ICON.last, r.onLast, t('lastMove')),
        h('button', { class: 'link replay-close', onclick: r.onClose }, t('close'))));
  }
}

// ---------- small widgets ----------
const counter = () => { let n = 0; return () => String(++n).padStart(2, '0'); };
const escTo = (fn) => (e) => (e.key === 'Escape' ? (fn(), true) : false);

function item(num, label, onclick, sub) {
  return h('button', { class: 'item', onclick },
    h('span', { class: 'num' }, num),
    h('span', { class: 'item-label' }, label, sub && h('span', { class: 'item-sub' }, sub)));
}

function field(label, control) {
  return h('div', { class: 'field' }, h('div', { class: 'field-label' }, label), control);
}

function row(label, control) {
  return h('div', { class: 'row' }, h('span', { class: 'row-label' }, label), control);
}

function hinted(label, hint, control) {
  return h('div', { class: 'row hinted' }, h('span', { class: 'row-label' }, label, h('span', { class: 'row-hint' }, hint)), control);
}

// Text options in a row; the chosen one is underlined. opts: { deco(v) → node, cls, label(v) → aria-label }
function choice(options, value, onChange, { deco, cls = '', label } = {}) {
  const btns = options.map(([v, text]) => h('button', {
    class: 'opt' + (v === value ? ' on' : ''), role: 'radio', 'aria-checked': String(v === value), 'aria-label': label && label(v),
    onclick: () => {
      btns.forEach((b, i) => { const on = options[i][0] === v; b.classList.toggle('on', on); b.setAttribute('aria-checked', String(on)); });
      onChange(v);
    },
  }, deco && deco(v), text));
  return h('div', { class: 'choice ' + cls, role: 'radiogroup' }, btns);
}

// Clock presets in columns by speed, "off", and own minutes + increment underneath; every change is one time-control string.
function clockPicker(value, onChange, nameEl) {
  let last = parseTc(value) || [10, 0];
  const opts = [];
  const opt = (v, text) => { const b = h('button', { class: 'opt', role: 'radio', onclick: () => set(v) }, text); b.dataset.v = v; opts.push(b); return b; };
  const col = (head, kids) => h('div', { class: 'tc-col' }, h('span', { class: 'tc-head' }, head), kids);
  const nums = [h('b', { class: 'tc-num' }), h('b', { class: 'tc-num' })];
  const bump = (k, d) => {
    const list = k ? INCREMENTS : MINUTES, x = last[k];
    const next = d > 0 ? list.find((y) => y > x) : list.findLast((y) => y < x);
    if (next === undefined) return;
    last = k ? [last[0], next] : [next, last[1]];
    set(last.join('+'));
  };
  const stepper = (k, unit) => [
    h('button', { class: 'tc-step', 'aria-label': `${t(k ? 'increment' : 'minutes')} −`, onclick: () => bump(k, -1), html: ICON.left }),
    nums[k],
    h('button', { class: 'tc-step', 'aria-label': `${t(k ? 'increment' : 'minutes')} +`, onclick: () => bump(k, 1), html: ICON.right }),
    h('span', { class: 'tc-unit' }, unit)];
  const custom = h('div', { class: 'tc-custom' }, h('span', { class: 'tc-head' }, t('tcCustom')), stepper(0, t('minShort')), h('span', { class: 'tc-plus' }, '+'), stepper(1, t('secShort')));
  const show = () => {
    const tc = parseTc(value);
    if (tc) last = tc;
    for (const b of opts) { const on = b.dataset.v === value; b.classList.toggle('on', on); b.setAttribute('aria-checked', String(on)); }
    nums[0].textContent = last[0]; nums[1].textContent = last[1];
    custom.classList.toggle('on', !!tc && !opts.some((b) => b.dataset.v === value));
    custom.classList.toggle('off', !tc);
    nameEl.textContent = tc ? `${tcBand(tc)} · ${value.replace('+', ' + ')}` : t('noClock');
  };
  const set = (v) => { value = v; show(); onChange(v); };
  const el = h('div', { class: 'clock-pick', role: 'radiogroup', 'aria-label': t('timeControl') },
    h('div', { class: 'tc-grid' }, col('', opt('none', t('noClock'))), TC_GROUPS.map(([key, list]) => col(t(key), list.map((v) => opt(v, v.replace('+', ' + ')))))),
    custom);
  show();
  return el;
}

const RULES = { hill: 'hill', '3check': 'threeCheck' }; // the extra rules and their names in the texts
const GLYPH = ['', '♟', '♞', '♝', '♜', '♛', '♚'];
const PAWN_W = 1;
const roll960 = () => Math.floor(Math.random() * 960);
// The editor's FEN: castling rights where king and rook stand on their usual squares, no en passant, move 1.
// shortcut: no toggles for castling rights or en passant; add them if players ask.
function editorFen(pos) {
  const b = pos.board, at = (sq, p) => b[sq] === p;
  pos.kings = [b.indexOf(KING), b.indexOf(KING | BLACK)];
  pos.readCastling((at(0x74, KING) ? (at(0x77, ROOK) ? 'K' : '') + (at(0x70, ROOK) ? 'Q' : '') : '') +
    (at(0x04, KING | BLACK) ? (at(0x07, ROOK | BLACK) ? 'k' : '') + (at(0x00, ROOK | BLACK) ? 'q' : '') : ''));
  pos.ep = -1; pos.halfmove = 0; pos.fullmove = 1;
  return pos.fen();
}

// Standard, a Chess960 shuffle (its number, or a new one) or an own position from the editor, with a photo of it.
function startPicker(s, nameEl, onPreview, onEdit) {
  const tools = h('div', { class: 'start-tools' }), photoBox = h('div', { class: 'start-photo' });
  const show = () => {
    const fen = s.start === '960' ? fen960(s.n960) : s.start === 'custom' ? s.fen : START_FEN;
    nameEl.textContent = s.start === '960' ? `${t('chess960')} · ${t('number')} ${s.n960}` : t(s.start === 'custom' ? 'customPos' : 'standard');
    const photo = h('canvas', { width: 168, height: 168 });
    drawDiagram(photo.getContext('2d'), 0, 0, 168, new Position(fen).board);
    const num = h('input', { class: 'num-input', type: 'number', min: 0, max: 959, value: s.n960, 'aria-label': t('chess960') + ' ' + t('number') });
    num.addEventListener('change', () => { const n = Math.round(+num.value); if (n >= 0 && n <= 959) s.n960 = n; show(); });
    photoBox.replaceChildren(...(s.start !== '960' && s.start !== 'custom' ? [] : [h('div', { class: 'card-photo' }, photo)]));
    tools.replaceChildren(...(s.start === '960'
      ? [h('span', { class: 'tc-unit' }, t('number')), num, h('button', { class: 'link', onclick: () => { s.n960 = roll960(); show(); } }, t('shuffle'))]
      : s.start === 'custom' ? [h('button', { class: 'link', onclick: onEdit }, t('editPos'))] : []));
    onPreview?.(fen);
  };
  const el = h('div', { class: 'start-pick' }, h('div', {}, choice([['standard', t('standard')], ['960', t('chess960')], ['custom', t('customPos')]], s.start,
    (v) => { s.start = v; if (v === '960') s.n960 = roll960(); show(); }), tools), photoBox);
  show();
  return el;
}

function select(options, value, onChange, label) {
  const el = h('select', { class: 'select', 'aria-label': label }, options.map(([v, text]) => h('option', { value: v, selected: v === value }, text)));
  el.addEventListener('change', () => onChange(el.value));
  return el;
}

function check(label, value, onChange) {
  const b = h('button', { class: 'check', role: 'switch', 'aria-checked': String(value), 'aria-label': label, html: ICON.tick });
  // the state as shown: F11 can change the fullscreen one from outside (setFullscreenFlag in main.js)
  b.addEventListener('click', () => { value = b.getAttribute('aria-checked') !== 'true'; b.setAttribute('aria-checked', String(value)); onChange(value); });
  return b;
}

function volume(value, onChange, label, step = 0.05) {
  const r = h('input', { type: 'range', min: 0, max: 1, step, value, class: 'range', 'aria-label': label });
  r.addEventListener('input', () => onChange(+r.value));
  return r;
}

// The paperclip on the archive's sheets, in two halves: the back loop goes behind the paper (only its part above
// the top edge shows), the front loop lies over the clipped photo.
const wire = (d) => `<svg viewBox="0 0 20 60"><path d="${d}" fill="none" stroke="rgba(0,0,0,0.5)" stroke-width="3.4" stroke-linecap="round"/><path d="${d}" fill="none" stroke="#e2dfd8" stroke-width="2" stroke-linecap="round"/></svg>`;
const CLIP_BACK = wire('M17 12 V50 a7 7 0 0 1 -14 0 V9 a5 5 0 0 1 10 0 V15');
const CLIP_FRONT = wire('M13 14 V45 a2.5 2.5 0 0 1 -5 0 V18');

// Creases of a crumpled sheet as light and shadow lines, different on every sheet (seeded by its id).
function creases(id) {
  let seed = [...id].reduce((a, c) => (a * 31 + c.charCodeAt(0)) % 233280, 7);
  const r = () => { seed = (seed * 9301 + 49297) % 233280; return seed / 233280; };
  const line = () => { const a = Math.round(r() * 180), p = 25 + Math.round(r() * 50); return `linear-gradient(${a}deg, transparent ${p - 1}%, rgba(255,255,255,.55) ${p}%, rgba(60,45,25,.16) ${p + 0.6}%, transparent ${p + 2.5}%)`; };
  return { bg: `background:${[line(), line(), line(), line()].join(',')},radial-gradient(ellipse at ${Math.round(r() * 100)}% ${Math.round(r() * 100)}%, rgba(60,45,25,.13), transparent 60%)`, tilt: `--tilt:${(r() * 6 - 3).toFixed(1)}deg` };
}

// The wastebasket: a brass-rimmed wire-mesh basket. The crumpled sheets inside show through the mesh and pile up over
// the rim as it fills (n: games in it).
const BALLS = [[50, 98, 12], [72, 97, 11], [61, 84, 12], [40, 80, 11], [79, 78, 11], [55, 66, 13], [33, 60, 11], [78, 58, 12],
  [62, 44, 12], [42, 40, 12], [82, 36, 11], [52, 22, 13], [73, 17, 12], [34, 20, 11]];
const crumple = ([cx, cy, r], i) => {
  const pts = Array.from({ length: 11 }, (_, k) => {
    const a = (k / 11) * Math.PI * 2 + rnd(i * 31 + k) * 0.3, d = r * (0.8 + rnd(i * 17 + k) * 0.3);
    return `${(cx + Math.cos(a) * d).toFixed(1)},${(cy + Math.sin(a) * d * 0.92).toFixed(1)}`;
  });
  // creases: short kinked lines scattered over the ball
  const fold = (k) => {
    const q = (j) => rnd(i * 13 + k * 5 + j), a = q(0) * 6.3, b = a + (q(1) - 0.5) * 2.2, l = r * (0.25 + q(2) * 0.3);
    const x = cx + (q(3) - 0.5) * r, y = cy + (q(4) - 0.5) * r;
    return `M${x.toFixed(1)} ${y.toFixed(1)}l${(Math.cos(a) * l).toFixed(1)} ${(Math.sin(a) * l).toFixed(1)}l${(Math.cos(b) * l * 0.7).toFixed(1)} ${(Math.sin(b) * l * 0.7).toFixed(1)}`;
  };
  return `<polygon points="${pts.join(' ')}" fill="url(#bk-paper)" stroke="rgba(70,60,45,.55)" stroke-width=".7"/><path d="${fold(1)}${fold(2)}${fold(3)}${fold(4)}" stroke="rgba(90,78,60,.38)" stroke-width=".7" fill="none" stroke-linejoin="round"/>`;
};
const rnd = (i) => { const x = Math.sin(i * 12.9898 + 4.1) * 43758.5453; return x - Math.floor(x); };
const RIM_BACK = 'M12 24A48 9 0 0 1 108 24', RIM_FRONT = 'M12 24A48 9 0 0 0 108 24', SIDES = 'L97 110Q60 118 23 110Z';
function basketArt(n) {
  const k = Math.min(BALLS.length, n <= 4 ? n : Math.round(4 + Math.sqrt(n - 4) * 2.6));
  return `<svg viewBox="0 0 120 124" aria-hidden="true"><defs>
<linearGradient id="bk-brass" x1="0" x2="1"><stop offset="0" stop-color="#6e4f22"/><stop offset=".3" stop-color="#e9cf92"/><stop offset=".55" stop-color="#b48c4a"/><stop offset="1" stop-color="#5a3f19"/></linearGradient>
<linearGradient id="bk-shade" x1="0" x2="1"><stop offset="0" stop-color="#000" stop-opacity=".75"/><stop offset=".3" stop-color="#000" stop-opacity=".08"/><stop offset=".45" stop-color="#fff" stop-opacity=".1"/><stop offset=".7" stop-color="#000" stop-opacity=".15"/><stop offset="1" stop-color="#000" stop-opacity=".8"/></linearGradient>
<radialGradient id="bk-in" cx=".5" cy=".08" r="1"><stop offset="0" stop-color="#2c2823"/><stop offset=".6" stop-color="#110f0d"/></radialGradient>
<radialGradient id="bk-paper" cx=".36" cy=".3" r=".8"><stop offset="0" stop-color="#fdfaf2"/><stop offset=".55" stop-color="#e4ddce"/><stop offset="1" stop-color="#9d9483"/></radialGradient>
<pattern id="bk-mesh" width="5.5" height="5.5" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path d="M0 .45H5.5M.45 0V5.5" stroke="#b39b6e" stroke-width=".85"/></pattern></defs>
<ellipse cx="60" cy="116" rx="47" ry="6" fill="#000" opacity=".6"/>
<path d="${RIM_BACK}${SIDES}" fill="url(#bk-in)"/><path d="${RIM_BACK}" stroke="#7d5f2e" stroke-width="2.6" fill="none"/>
<g class="bk-balls">${BALLS.slice(0, k).map(crumple).join('')}</g>
<path d="${RIM_FRONT}${SIDES}" fill="url(#bk-mesh)"/><path d="${RIM_FRONT}${SIDES}" fill="url(#bk-shade)"/>
<path d="M23 104Q60 112 97 104L97 110Q60 118 23 110Z" fill="url(#bk-brass)"/>
<path d="${RIM_FRONT}" stroke="url(#bk-brass)" stroke-width="4" fill="none" stroke-linecap="round"/></svg>`;
}

// One score sheet at reading size. Its pages turn over the top edge like on a clipboard: forward lifts the
// page towards you and over, back lays the earlier page down again. Buttons, arrow keys and the mouse wheel.
// Opens at the page of the current (or newest) move unless `first` is given.
function sheetViewer(data, first) {
  const pages = pageCount(data.sans.length);
  let page = first ?? Math.min(pages - 1, pageOfPly(data.current >= 0 ? data.current : Math.max(0, data.sans.length - 1)));
  const size = { width: 1200, height: Math.round(1200 * PAPER_RATIO) };
  const canvas = h('canvas', { class: 'sheet-canvas', ...size });
  const prev = h('button', { class: 'turn', title: t('prevPage'), 'aria-label': t('prevPage'), onclick: () => go(-1), html: ICON.left });
  const next = h('button', { class: 'turn', title: t('nextPage'), 'aria-label': t('nextPage'), onclick: () => go(1), html: ICON.right });
  const label = h('div', { class: 'sheet-page' });
  const paper = h('div', { class: 'sheet-paper' }, canvas, label);
  const paint = (c) => drawPaper(c.getContext('2d'), c.width, c.height, { ...data, page });
  const controls = () => {
    prev.disabled = page === 0;
    next.disabled = page >= pages - 1;
    prev.classList.toggle('hidden', pages < 2);
    next.classList.toggle('hidden', pages < 2);
    label.textContent = pages > 1 ? t('pageOf', { n: page + 1, m: pages }) : '';
  };
  const go = (d) => {
    const p = Math.max(0, Math.min(pages - 1, page + d));
    if (p === page) return;
    const leaf = h('canvas', { class: 'sheet-canvas leaf', ...size });
    if (d > 0) leaf.getContext('2d').drawImage(canvas, 0, 0); // the old page lifts away from the new one
    page = p;
    controls();
    if (d > 0) paint(canvas); else paint(leaf); // the earlier page comes down over the later one
    paper.append(leaf);
    const flat = { transform: 'perspective(2600px) rotateX(0deg)', opacity: 1 };
    const over = { transform: 'perspective(2600px) rotateX(112deg)', opacity: 0 };
    leaf.animate(d > 0 ? [flat, { opacity: 1, offset: 0.6 }, over] : [over, { opacity: 1, offset: 0.4 }, flat],
      { duration: 560, easing: d > 0 ? 'cubic-bezier(.45,0,.75,.5)' : 'cubic-bezier(.25,.5,.55,1)' })
      .finished.then(() => { if (d < 0) paint(canvas); leaf.remove(); });
  };
  let lastWheel = 0;
  canvas.addEventListener('wheel', (e) => {
    e.preventDefault();
    const now = performance.now();
    if (now - lastWheel > 300 && Math.abs(e.deltaY) > 2) { lastWheel = now; go(Math.sign(e.deltaY)); }
  }, { passive: false });
  paint(canvas);
  controls();
  const key = (e) => {
    const d = { ArrowLeft: -1, ArrowUp: -1, PageUp: -1, ArrowRight: 1, ArrowDown: 1, PageDown: 1 }[e.key];
    if (!d) return false;
    go(d);
    return true;
  };
  return { el: h('div', { class: 'sheet-view' }, prev, paper, next), key };
}
