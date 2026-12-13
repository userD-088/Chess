// HTML overlay: menus, in-game HUD, dialogs, archive, replay controls. Pure DOM, no framework.
import { t, LANGS } from './i18n.js';
import { formatTime } from './three/props.js';
import { Position, BLACK } from './engine/chess.js';

export function h(tag, props = {}, ...kids) {
  const el = document.createElement(tag);
  for (const [k, v] of Object.entries(props || {})) {
    if (k.startsWith('on')) el.addEventListener(k.slice(2).toLowerCase(), v);
    else if (k === 'class') el.className = v;
    else if (k === 'html') el.innerHTML = v;
    else if (v !== false && v != null) el.setAttribute(k, v === true ? '' : v);
  }
  for (const kid of kids.flat()) if (kid != null && kid !== false) el.append(kid instanceof Node ? kid : String(kid));
  return el;
}

const svg = (d) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
const ICON = {
  menu: svg('<path d="M4 7h16M4 12h16M4 17h16"/>'),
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
};
const PIECE_GLYPH = { k: '♚', q: '♛', r: '♜', b: '♝', n: '♞', p: '♟' };

export const TIME_CONTROLS = {
  none: null, '1+0': [1, 0], '3+0': [3, 0], '3+2': [3, 2], '5+0': [5, 0], '10+0': [10, 0], '15+10': [15, 10], '30+0': [30, 0],
};

const levelBand = (n) => t(n <= 3 ? 'diff1' : n <= 6 ? 'diff2' : n <= 8 ? 'diff3' : 'diff4');

export class UI {
  constructor(root) {
    this.root = root;
    this.layer = h('div', { class: 'layer' });
    this.hudEl = h('div', { class: 'hud hidden' });
    this.toastEl = h('div', { class: 'toast' });
    this.dialogEl = h('div', { class: 'dialog-layer hidden' });
    root.append(this.hudEl, this.layer, this.dialogEl, this.toastEl);
    this.render = null;
  }

  // Re-render whatever is showing (used after a language change).
  refresh() {
    if (this.render) this.render();
    if (this.hudRender) this.hudRender();
  }

  panel(build, cls = '') {
    this.render = () => {
      this.layer.replaceChildren(h('div', { class: 'backdrop' }, h('div', { class: 'card ' + cls }, build())));
      this.layer.classList.remove('hidden');
    };
    this.render();
  }

  closePanel() {
    this.render = null;
    this.layer.replaceChildren();
    this.layer.classList.add('hidden');
  }

  get panelOpen() { return !!this.render; }

  // ---------- main menu ----------
  showMain({ canContinue, onContinue, onComputer, onFriend, onArchive, onSettings, onQuit }) {
    this.panel(() => [
      h('div', { class: 'brand' }, h('div', { class: 'logo' }, '♚'), h('h1', {}, 'Marble Chess'), h('p', { class: 'tagline' }, t('tagline'))),
      h('div', { class: 'menu' },
        canContinue && h('button', { class: 'btn primary', onclick: onContinue }, t('continueGame')),
        h('button', { class: 'btn' + (canContinue ? '' : ' primary'), onclick: onComputer }, t('playComputer')),
        h('button', { class: 'btn', onclick: onFriend }, t('twoPlayers')),
        h('button', { class: 'btn', onclick: onArchive }, t('archive')),
        h('button', { class: 'btn', onclick: onSettings }, t('settings')),
        onQuit && h('button', { class: 'btn ghost', onclick: onQuit }, t('quit')),
      ),
    ], 'main-card');
  }

  // ---------- new game setup ----------
  showSetup(mode, setup, { onStart, onBack }) {
    const s = { ...setup };
    this.panel(() => {
      const levelLabel = h('span', { class: 'value' }, `${t('level', { n: s.level })} · ${levelBand(s.level)}`);
      const rows = [h('h2', {}, mode === 'ai' ? t('playComputer') : t('twoPlayers'))];
      if (mode === 'ai') {
        rows.push(field(t('yourColor'), seg([['white', '♔ ' + t('white')], ['black', '♚ ' + t('black')], ['random', '⚄ ' + t('random')]], s.color, (v) => { s.color = v; })));
        const range = h('input', { type: 'range', min: 1, max: 10, step: 1, value: s.level, class: 'range' });
        range.addEventListener('input', () => { s.level = +range.value; levelLabel.textContent = `${t('level', { n: s.level })} · ${levelBand(s.level)}`; });
        rows.push(field(h('span', {}, t('difficulty'), ' ', levelLabel), range));
      }
      rows.push(field(t('timeControl'), seg(Object.keys(TIME_CONTROLS).map((k) => [k, k === 'none' ? t('noClock') : k.replace('+', ' + ')]), s.time, (v) => { s.time = v; }, 'wrap')));
      rows.push(h('div', { class: 'row-buttons' },
        h('button', { class: 'btn ghost', onclick: onBack }, t('back')),
        h('button', { class: 'btn primary', onclick: () => onStart({ ...s }) }, t('start'))));
      return rows;
    });
  }

  // ---------- settings ----------
  showSettings(settings, onChange, onBack) {
    this.panel(() => [
      h('h2', {}, t('settings')),
      field(t('language'), select(LANGS.map((l) => [l.code, l.name]), settings.lang, (v) => onChange('lang', v))),
      field(t('graphics'), seg([['auto', t('qAuto')], ['low', t('qLow')], ['medium', t('qMedium')], ['high', t('qHigh')]], settings.quality, (v) => onChange('quality', v))),
      field(t('camera'), seg([['free', t('camFree')], ['fixed', t('camFixed')], ['auto', t('camAuto')]], settings.camera, (v) => onChange('camera', v))),
      toggle(t('showMoves'), settings.showMoves, (v) => onChange('showMoves', v)),
      toggle(t('allowUndo'), settings.allowUndo, (v) => onChange('allowUndo', v)),
      toggle(t('allowHints'), settings.allowHints, (v) => onChange('allowHints', v)),
      field(t('volume'), volume(settings.volume, (v) => onChange('volume', v))),
      toggle(t('fullscreen'), !!document.fullscreenElement, (v) => onChange('fullscreen', v)),
      h('div', { class: 'row-buttons' }, h('button', { class: 'btn primary', onclick: onBack }, t('back'))),
    ], 'settings-card');
  }

  // ---------- pause ----------
  showPause({ onResume, onSettings, onArchive, onMainMenu, onNewGame }) {
    this.panel(() => [
      h('h2', {}, t('paused')),
      h('div', { class: 'menu' },
        h('button', { class: 'btn primary', onclick: onResume }, t('resume')),
        h('button', { class: 'btn', onclick: onNewGame }, t('newGame')),
        h('button', { class: 'btn', onclick: onArchive }, t('archive')),
        h('button', { class: 'btn', onclick: onSettings }, t('settings')),
        h('button', { class: 'btn ghost', onclick: onMainMenu }, t('mainMenu'))),
    ], 'small-card');
  }

  // ---------- game over ----------
  showGameOver({ title, subtitle, outcome, onRematch, onReview, onMainMenu, onClose }) {
    this.panel(() => [
      h('div', { class: 'result-icon ' + outcome }, outcome === 'win' ? '♔' : outcome === 'lose' ? '♚' : '½'),
      h('h2', { class: 'result-title' }, title),
      h('p', { class: 'muted' }, subtitle),
      h('div', { class: 'menu' },
        h('button', { class: 'btn primary', onclick: onRematch }, t('rematch')),
        h('button', { class: 'btn', onclick: onReview }, t('review')),
        h('button', { class: 'btn ghost', onclick: onMainMenu }, t('mainMenu'))),
      h('button', { class: 'icon-btn corner', title: t('close'), onclick: onClose, html: ICON.close }),
    ], 'small-card result-card');
  }

  // ---------- archive ----------
  showArchive(entries, { onOpen, onDelete, onCopy, onBack }) {
    let filter = 'all';
    this.panel(() => {
      const list = h('div', { class: 'archive-list' });
      const fill = () => {
        const items = entries.filter((e) => filter === 'all' || (filter === 'ongoing') === !e.result);
        list.replaceChildren(...(items.length ? items.map((e) => archiveRow(e, { onOpen, onDelete: async () => {
          if (await this.confirm(t('confirmDelete'))) { onDelete(e); entries = entries.filter((x) => x !== e); fill(); }
        }, onCopy })) : [h('p', { class: 'muted empty' }, t('archiveEmpty'))]));
      };
      fill();
      return [
        h('h2', {}, t('archive')),
        seg([['all', t('all')], ['ongoing', t('ongoing')], ['finished', t('finished')]], filter, (v) => { filter = v; fill(); }),
        list,
        h('div', { class: 'row-buttons' }, h('button', { class: 'btn primary', onclick: onBack }, t('back'))),
      ];
    }, 'archive-card');
  }

  // ---------- dialogs ----------
  confirm(text) {
    return new Promise((resolve) => {
      const done = (v) => { this.dialogEl.classList.add('hidden'); this.dialogEl.replaceChildren(); resolve(v); };
      this.dialogEl.replaceChildren(h('div', { class: 'card small-card dialog' },
        h('p', { class: 'dialog-text' }, text),
        h('div', { class: 'row-buttons' },
          h('button', { class: 'btn ghost', onclick: () => done(false) }, t('no')),
          h('button', { class: 'btn primary', onclick: () => done(true) }, t('yes')))));
      this.dialogEl.classList.remove('hidden');
    });
  }

  askPromotion(color) {
    return new Promise((resolve) => {
      const glyphs = color === BLACK ? ['♛', '♜', '♝', '♞'] : ['♕', '♖', '♗', '♘'];
      const types = [5, 4, 3, 2];
      this.dialogEl.replaceChildren(h('div', { class: 'card small-card dialog' },
        h('p', { class: 'dialog-text' }, t('promoteTo')),
        h('div', { class: 'promo' }, types.map((tp, i) => h('button', {
          class: 'promo-btn', onclick: () => { this.dialogEl.classList.add('hidden'); this.dialogEl.replaceChildren(); resolve(tp); },
        }, glyphs[i])))));
      this.dialogEl.classList.remove('hidden');
    });
  }

  get dialogOpen() { return !this.dialogEl.classList.contains('hidden'); }

  toast(text, ms = 3200) {
    this.toastEl.textContent = text;
    this.toastEl.classList.add('show');
    clearTimeout(this.toastTimer);
    this.toastTimer = setTimeout(() => this.toastEl.classList.remove('show'), ms);
  }

  // ---------- HUD ----------
  // opts: { onMenu, onUndo, onHint, onView, onResign, onDraw, showUndo, showHint, showDraw, showResign }
  showHud(opts) {
    this.hudOpts = opts;
    this.hudRender = () => {
      const o = this.hudOpts;
      const btn = (icon, title, fn, show = true, extra = '') => show && h('button', { class: 'icon-btn ' + extra, title, 'aria-label': title, onclick: fn, html: icon });
      this.statusEl = h('div', { class: 'status' });
      this.hudEl.replaceChildren(...[
        h('div', { class: 'hud-left' }, btn(ICON.menu, t('menu'), o.onMenu)),
        this.statusEl,
        h('div', { class: 'hud-right' },
          btn(ICON.undo, t('undo'), o.onUndo, o.showUndo),
          btn(ICON.hint, t('hint'), o.onHint, o.showHint),
          btn(ICON.view, t('resetView'), o.onView),
          o.showDraw && h('button', { class: 'icon-btn text', title: t('draw'), onclick: o.onDraw }, '½'),
          btn(ICON.flag, t('resign'), o.onResign, o.showResign)),
        o.replay && this.replayBar(o.replay),
      ].filter(Boolean));
      this.setStatus(this.lastStatus || {});
    };
    this.hudRender();
    this.hudEl.classList.remove('hidden');
  }

  updateHud(patch) { Object.assign(this.hudOpts, patch); this.hudRender(); }

  hideHud() { this.hudEl.classList.add('hidden'); this.hudRender = null; }

  // { text, kind: ''|'check'|'thinking'|'over', turn: 0|8|null, times: [w, b] | null, active }
  setStatus(st) {
    this.lastStatus = st;
    if (!this.statusEl) return;
    const kids = [];
    if (st.turn != null) kids.push(h('span', { class: 'turn-dot ' + (st.turn === BLACK ? 'b' : 'w') }));
    kids.push(h('span', { class: 'status-text' }, st.text || ''));
    if (st.kind === 'thinking') kids.push(h('span', { class: 'spinner' }));
    if (st.times) {
      kids.push(h('span', { class: 'times' },
        h('span', { class: 'time w' + (st.active === 0 ? ' on' : '') + (st.times[0] < 20000 ? ' low' : '') }, formatTime(st.times[0])),
        h('span', { class: 'time b' + (st.active === BLACK ? ' on' : '') + (st.times[1] < 20000 ? ' low' : '') }, formatTime(st.times[1]))));
    }
    this.statusEl.className = 'status ' + (st.kind || '');
    this.statusEl.replaceChildren(...kids);
  }

  // replay: { ply, total, playing, onFirst, onPrev, onNext, onLast, onToggle, onClose }
  replayBar(r) {
    const b = (icon, fn, title = '') => h('button', { class: 'icon-btn', onclick: fn, html: icon, title });
    return h('div', { class: 'replay-bar' },
      b(ICON.first, r.onFirst), b(ICON.prev, r.onPrev),
      h('span', { class: 'replay-pos' }, t('moveOf', { n: r.ply, total: r.total })),
      b(r.playing ? ICON.pause : ICON.play, r.onToggle), b(ICON.next, r.onNext), b(ICON.last, r.onLast),
      b(ICON.close, r.onClose, t('close')));
  }
}

// ---------- small widgets ----------
function field(label, control) {
  return h('div', { class: 'field' }, h('div', { class: 'label' }, label), control);
}

function seg(options, value, onChange, extra = '') {
  const el = h('div', { class: 'seg ' + extra });
  const draw = () => el.replaceChildren(...options.map(([v, label]) => h('button', {
    class: 'seg-btn' + (v === value ? ' on' : ''), onclick: () => { value = v; draw(); onChange(v); },
  }, label)));
  draw();
  return el;
}

function select(options, value, onChange) {
  const el = h('select', { class: 'select' }, options.map(([v, label]) => h('option', { value: v, selected: v === value }, label)));
  el.addEventListener('change', () => onChange(el.value));
  return el;
}

function toggle(label, value, onChange) {
  const input = h('input', { type: 'checkbox', checked: value });
  input.addEventListener('change', () => onChange(input.checked));
  return h('label', { class: 'toggle' }, h('span', {}, label), input, h('span', { class: 'switch' }));
}

function volume(value, onChange) {
  const r = h('input', { type: 'range', min: 0, max: 1, step: 0.05, value, class: 'range' });
  r.addEventListener('input', () => onChange(+r.value));
  return r;
}

function archiveRow(e, { onOpen, onCopy, onDelete }) {
  const date = new Date(e.created).toLocaleString(document.documentElement.lang, { dateStyle: 'medium', timeStyle: 'short' });
  const who = e.mode === 'ai'
    ? `${t('vsComputer')} · ${t('level', { n: e.level })} · ${e.human === BLACK ? '♚ ' + t('black') : '♔ ' + t('white')}`
    : t('twoPlayers');
  const res = e.result ? e.result.replace('1/2-1/2', '½–½').replace('-', '–') : t('ongoing');
  const tc = e.clock ? ` · ⏱ ${e.clock.base / 60000} + ${e.clock.inc / 1000}` : '';
  return h('div', { class: 'archive-row' },
    thumb(e.finalFen || e.startFen),
    h('div', { class: 'archive-info' },
      h('div', { class: 'archive-title' }, who),
      h('div', { class: 'muted small' }, `${date} · ${t('movesN', { n: Math.ceil(e.moves.length / 2) })}${tc}`),
      e.result && h('div', { class: 'muted small' }, t('r_' + e.reason))),
    h('div', { class: 'archive-result' + (e.result ? '' : ' live') }, res),
    h('div', { class: 'archive-actions' },
      h('button', { class: 'btn small primary', onclick: () => onOpen(e) }, e.result ? t('replay') : t('continueGame')),
      h('button', { class: 'btn small', onclick: () => onCopy(e) }, 'PGN'),
      h('button', { class: 'btn small ghost', title: t('delete'), onclick: onDelete, html: ICON.close })));
}

// Mini board of the final position.
function thumb(fen) {
  const c = h('canvas', { class: 'thumb', width: 192, height: 192 });
  const ctx = c.getContext('2d');
  const pos = new Position(fen);
  for (let r = 0; r < 8; r++) {
    for (let f = 0; f < 8; f++) {
      ctx.fillStyle = (r + f) % 2 ? '#2a2a2e' : '#cfccc5';
      ctx.fillRect(f * 24, r * 24, 24, 24);
      const p = pos.board[r * 16 + f];
      if (!p) continue;
      const ch = ' pnbrqk'[p & 7];
      ctx.font = '21px "Segoe UI Symbol", "DejaVu Sans", serif';
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillStyle = p & BLACK ? '#000' : '#fff';
      ctx.strokeStyle = p & BLACK ? '#888' : '#000';
      ctx.lineWidth = 1.2;
      ctx.strokeText(PIECE_GLYPH[ch], f * 24 + 12, r * 24 + 13);
      ctx.fillText(PIECE_GLYPH[ch], f * 24 + 12, r * 24 + 13);
    }
  }
  return c;
}
