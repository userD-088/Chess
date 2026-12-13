// HTML overlay: menus, in-game HUD, dialogs, score-sheet reader, paper archive, replay controls. Pure DOM, no framework.
// Look: editorial — serif display type, small-caps sans labels, hairlines, sharp corners, no glass or glow.
import { t, LANGS, getLang } from './i18n.js';
import { formatTime } from './three/props.js';
import { Position, BLACK } from './engine/chess.js';
import { drawPaper, drawDiagram, pageCount, pageOfPly, PAPER_RATIO } from './paper.js';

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
};

export const TIME_CONTROLS = {
  none: null, '1+0': [1, 0], '3+0': [3, 0], '3+2': [3, 2], '5+0': [5, 0], '10+0': [10, 0], '15+10': [15, 10], '30+0': [30, 0],
};

const levelBand = (n) => t(n <= 3 ? 'diff1' : n <= 6 ? 'diff2' : n <= 8 ? 'diff3' : 'diff4');
const resultText = (r) => r.replace('1/2-1/2', '½–½').replace('-', '–');
const matches = (e, f) => f === 'all' || (f === 'marked' ? !!e.marked : (f === 'ongoing') === !e.result);

export class UI {
  constructor(root) {
    this.root = root;
    this.layer = h('div', { class: 'layer hidden' });
    this.hudEl = h('div', { class: 'hud hidden' });
    this.toastEl = h('div', { class: 'toast', role: 'status' });
    this.dialogEl = h('div', { class: 'dialog-layer hidden' });
    root.append(this.hudEl, this.layer, this.dialogEl, this.toastEl);
    this.render = null;
    this.keys = null;
  }

  // Re-render whatever is showing (used after a language change).
  refresh() {
    if (this.render) this.render();
    if (this.hudRender) this.hudRender();
  }

  // kind: 'veil' — left column over the dimmed scene · 'band' — strip at the bottom, the scene stays usable
  // · 'desk' — full screen. keys(e) may handle a keydown and return true.
  panel(build, kind = 'veil', keys = null) {
    this.keys = keys;
    this.render = () => {
      this.io?.disconnect();
      this.layer.className = 'layer is-' + kind;
      this.layer.replaceChildren(...[build()].flat().filter(Boolean));
    };
    this.render();
  }

  closePanel() {
    this.io?.disconnect();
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
  showMain({ canContinue, continueInfo, onContinue, onComputer, onFriend, onArchive, onSettings, onQuit }) {
    this.panel(() => {
      const n = counter();
      return h('div', { class: 'page main' },
        h('div', { class: 'overline' }, t('tagline')),
        h('h1', { class: 'title brand' }, 'Marble', h('br'), h('em', {}, 'Chess')),
        h('nav', { class: 'items' },
          canContinue && item(n(), t('continueGame'), onContinue, continueInfo),
          item(n(), t('playComputer'), onComputer),
          item(n(), t('twoPlayers'), onFriend),
          item(n(), t('archive'), onArchive),
          item(n(), t('settings'), onSettings)),
        onQuit && h('button', { class: 'link quit', onclick: onQuit }, t('quit')));
    });
  }

  // Shown instead of the menu when the game cannot run (no WebGL 2).
  showMessage(text) {
    this.panel(() => h('div', { class: 'page' },
      h('div', { class: 'overline' }, t('tagline')),
      h('h1', { class: 'title brand' }, 'Marble', h('br'), h('em', {}, 'Chess')),
      h('p', { class: 'message' }, text)));
  }

  // ---------- new game setup ----------
  showSetup(mode, setup, { onStart, onBack }) {
    const s = { ...setup };
    this.panel(() => {
      const fields = [];
      if (mode === 'ai') {
        fields.push(field(t('yourColor'), choice([['white', t('white')], ['black', t('black')], ['random', t('random')]], s.color,
          (v) => { s.color = v; }, { deco: (v) => h('span', { class: 'disc ' + v }) })));
        const band = h('em', {}, levelBand(s.level));
        fields.push(field([h('span', {}, t('difficulty')), band], choice(Array.from({ length: 10 }, (_, i) => [i + 1, String(i + 1)]), s.level,
          (v) => { s.level = v; band.textContent = levelBand(v); }, { cls: 'levels', label: (v) => t('level', { n: v }) })));
      }
      fields.push(field(t('timeControl'), choice(Object.keys(TIME_CONTROLS).map((k) => [k, k === 'none' ? t('noClock') : k.replace('+', ' + ')]), s.time,
        (v) => { s.time = v; }, { cls: 'tc' })));
      return h('div', { class: 'page' },
        h('div', { class: 'overline' }, t('newGame')),
        h('h1', { class: 'title' }, mode === 'ai' ? t('playComputer') : t('twoPlayers')),
        fields,
        h('div', { class: 'actions' },
          h('button', { class: 'primary', onclick: () => onStart({ ...s }) }, t('start')),
          h('button', { class: 'link', onclick: onBack }, t('back'))));
    }, 'veil', escTo(onBack));
  }

  // ---------- settings ----------
  showSettings(settings, onChange, onBack) {
    this.panel(() => h('div', { class: 'page settings' },
      h('div', { class: 'overline' }, 'Marble Chess'),
      h('h1', { class: 'title' }, t('settings')),
      row(t('language'), select(LANGS.map((l) => [l.code, l.name]), settings.lang, (v) => onChange('lang', v), t('language'))),
      row(t('graphics'), choice([['auto', t('qAuto')], ['low', t('qLow')], ['medium', t('qMedium')], ['high', t('qHigh')]], settings.quality, (v) => onChange('quality', v))),
      row(t('camera'), choice([['free', t('camFree')], ['fixed', t('camFixed')], ['auto', t('camAuto')]], settings.camera, (v) => onChange('camera', v))),
      row(t('showMoves'), check(t('showMoves'), settings.showMoves, (v) => onChange('showMoves', v))),
      row(t('allowUndo'), check(t('allowUndo'), settings.allowUndo, (v) => onChange('allowUndo', v))),
      row(t('allowHints'), check(t('allowHints'), settings.allowHints, (v) => onChange('allowHints', v))),
      row(t('volume'), volume(settings.volume, (v) => onChange('volume', v), t('volume'))),
      row(t('fullscreen'), check(t('fullscreen'), !!document.fullscreenElement, (v) => onChange('fullscreen', v))),
      h('div', { class: 'actions' }, h('button', { class: 'link', onclick: onBack }, t('back')))),
    'veil', escTo(onBack));
  }

  // ---------- pause ----------
  showPause({ onResume, onSettings, onArchive, onMainMenu, onNewGame }) {
    this.panel(() => {
      const n = counter();
      return h('div', { class: 'page' },
        h('div', { class: 'overline' }, 'Marble Chess'),
        h('h1', { class: 'title' }, t('paused')),
        h('nav', { class: 'items' },
          item(n(), t('resume'), onResume),
          item(n(), t('newGame'), onNewGame),
          item(n(), t('archive'), onArchive),
          item(n(), t('settings'), onSettings),
          item(n(), t('mainMenu'), onMainMenu)));
    });
  }

  // ---------- game over: a title card at the bottom, the final position stays in view ----------
  showGameOver({ title, subtitle, outcome, stamp, onRematch, onReview, onMainMenu, onClose }) {
    this.panel(() => h('div', { class: 'band ' + outcome },
      h('div', { class: 'band-text' },
        h('div', { class: 'overline' }, subtitle),
        h('h1', { class: 'title' }, title)),
      stamp && h('div', { class: 'stamp' }, stamp),
      h('div', { class: 'actions' },
        h('button', { class: 'primary', onclick: onRematch }, t('rematch')),
        h('button', { class: 'link', onclick: onReview }, t('review')),
        h('button', { class: 'link', onclick: onMainMenu }, t('mainMenu'))),
      h('button', { class: 'close', title: t('close'), 'aria-label': t('close'), onclick: onClose, html: ICON.close })),
    'band');
  }

  // ---------- the score sheet, large, with page turning ----------
  showReader(data, onClose) {
    let view;
    this.panel(() => {
      view = sheetViewer(data);
      return h('div', { class: 'reader', onclick: (e) => { if (e.target === e.currentTarget) onClose(); } },
        view.el,
        h('button', { class: 'close-text', onclick: onClose }, t('close'), h('span', { html: ICON.close })));
    }, 'desk', (e) => (e.key === 'Escape' ? (onClose(), true) : view.key(e)));
  }

  // ---------- archive: a drawer of score sheets ----------
  // cb: { paper(entry) → sheet data, onOpen, onMark(entry) → updated entry, onCopy, onDelete, onBack }
  showArchive(entries, cb) {
    let filter = 'all', open = null, scroll = 0, view = null;
    const back = () => {
      if (!open) return cb.onBack();
      open = null;
      this.render();
      this.layer.querySelector('.drawer')?.scrollTo(0, scroll);
    };

    const grid = () => {
      const drawer = h('div', { class: 'drawer' });
      const io = this.io = new IntersectionObserver((list) => list.forEach((x) => {
        if (x.isIntersecting) { io.unobserve(x.target); x.target.paint(); }
      }), { rootMargin: '400px 0px' });
      const kids = [];
      let month = '';
      for (const e of entries.filter((x) => matches(x, filter))) {
        const m = new Date(e.created).toLocaleDateString(getLang(), { month: 'long', year: 'numeric' });
        if (m !== month) kids.push(h('h3', { class: 'month' }, (month = m)));
        const card = sheetCard(e, cb.paper, () => { scroll = drawer.scrollTop; open = e; this.render(); });
        io.observe(card);
        kids.push(card);
      }
      drawer.append(h('div', { class: 'sheets' }, kids.length ? kids : h('p', { class: 'empty' }, t('archiveEmpty'))));
      const tabs = [['all', t('all')], ['ongoing', t('ongoing')], ['finished', t('finished')], ['marked', t('marked')]];
      return h('div', { class: 'archive' },
        h('header', { class: 'archive-head' },
          h('div', {}, h('div', { class: 'overline' }, t('gamesN', { n: entries.length })), h('h1', { class: 'title' }, t('archive'))),
          h('nav', { class: 'tabs' },
            h('div', { role: 'tablist', class: 'tablist' }, tabs.map(([v, label]) => h('button', {
              class: 'tab' + (v === filter ? ' on' : ''), role: 'tab', 'aria-selected': String(v === filter),
              onclick: () => { filter = v; this.render(); },
            }, label, h('sup', {}, entries.filter((x) => matches(x, v)).length)))),
            h('button', { class: 'link', onclick: cb.onBack }, t('back')))),
        drawer);
    };

    const detail = (e) => {
      const d = cb.paper(e);
      view = sheetViewer(d, 0); // archived sheets are read from the top
      const photo = h('canvas', { width: 360, height: 360 });
      drawDiagram(photo.getContext('2d'), 0, 0, 360, new Position(e.finalFen || e.startFen).board);
      const meta = [
        [t('date'), new Date(e.created).toLocaleString(getLang(), { dateStyle: 'long', timeStyle: 'short' })],
        [t('gameInfo'), `${d.info} · ${t('movesN', { n: Math.ceil(e.moves.length / 2) })}`],
        [t('result'), e.result ? `${resultText(e.result)} · ${t('r_' + e.reason)}` : t('ongoing')],
      ];
      const remove = async () => {
        if (!(await this.confirm(t('confirmDelete')))) return;
        cb.onDelete(e);
        entries = entries.filter((x) => x.id !== e.id);
        back();
      };
      return h('div', { class: 'archive-detail' },
        view.el,
        h('aside', { class: 'detail-side' },
          h('div', { class: 'overline' }, t('scoreSheet')),
          h('h1', { class: 'title' }, `${d.white} – ${d.black}`),
          h('dl', { class: 'meta' }, meta.map(([k, v]) => [h('dt', {}, k), h('dd', {}, v)])),
          h('div', { class: 'photo still' }, photo),
          h('div', { class: 'actions stacked' },
            h('button', { class: 'primary', onclick: () => cb.onOpen(e) }, e.result ? t('replay') : t('continueGame')),
            h('button', { class: 'link', onclick: () => {
              const u = cb.onMark(e);
              entries = entries.map((x) => (x.id === u.id ? u : x));
              open = u;
              this.render();
            } }, e.marked ? t('unmark') : t('mark')),
            h('button', { class: 'link', onclick: () => cb.onCopy(e) }, t('copyPgn')),
            h('button', { class: 'link danger', onclick: remove }, t('delete')),
            h('button', { class: 'link', onclick: back }, t('back')))));
    };

    this.panel(() => (open ? detail(open) : grid()), 'desk', (e) => {
      if (e.key === 'Escape') { back(); return true; }
      return open ? view.key(e) : false;
    });
  }

  // ---------- dialogs ----------
  confirm(text) {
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

  get dialogOpen() { return !this.dialogEl.classList.contains('hidden'); }

  toast(text, ms = 3200) {
    this.toastEl.textContent = text;
    this.toastEl.classList.add('show');
    clearTimeout(this.toastTimer);
    this.toastTimer = setTimeout(() => this.toastEl.classList.remove('show'), ms);
  }

  // ---------- HUD ----------
  // opts: { onMenu, onSheet, onUndo, onHint, onView, onResign, onDraw, showUndo, showHint, showDraw, showResign, replay }
  showHud(opts) {
    this.hudOpts = opts;
    this.hudRender = () => {
      const o = this.hudOpts;
      const btn = (icon, label, fn, show) => show && h('button', { class: 'hud-btn', 'aria-label': label, 'data-label': label, onclick: fn, html: icon });
      this.statusEl = h('div', { class: 'status', 'aria-live': 'polite' });
      this.hudEl.replaceChildren(...[
        h('button', { class: 'hud-menu', onclick: o.onMenu }, h('span', { class: 'ico', html: ICON.menu }), t('menu')),
        this.statusEl,
        h('div', { class: 'hud-actions' },
          btn(ICON.sheet, t('scoreSheet'), o.onSheet, !!o.onSheet),
          btn(ICON.undo, t('undo'), o.onUndo, o.showUndo),
          btn(ICON.hint, t('hint'), o.onHint, o.showHint),
          btn(ICON.view, t('resetView'), o.onView, true),
          o.showDraw && h('button', { class: 'hud-btn glyph', 'aria-label': t('draw'), 'data-label': t('draw'), onclick: o.onDraw }, '½'),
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
    const kids = [h('div', { class: 'status-line' },
      st.turn != null && h('span', { class: 'turn-dot ' + (st.turn === BLACK ? 'b' : 'w') }),
      h('span', { class: 'status-text' }, st.text || ''))];
    if (st.times) {
      const time = (i, color) => h('span', { class: 'time' + (st.active === color ? ' on' : '') + (st.times[i] < 20000 ? ' low' : '') },
        h('i', { class: 'turn-dot ' + (color ? 'b' : 'w') }), formatTime(st.times[i]));
      kids.push(h('div', { class: 'times' }, time(0, 0), time(1, BLACK)));
    }
    this.statusEl.className = 'status ' + (st.kind || '');
    this.statusEl.replaceChildren(...kids);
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

function select(options, value, onChange, label) {
  const el = h('select', { class: 'select', 'aria-label': label }, options.map(([v, text]) => h('option', { value: v, selected: v === value }, text)));
  el.addEventListener('change', () => onChange(el.value));
  return el;
}

function check(label, value, onChange) {
  const b = h('button', { class: 'check', role: 'switch', 'aria-checked': String(value), 'aria-label': label, html: ICON.tick });
  b.addEventListener('click', () => { value = !value; b.setAttribute('aria-checked', String(value)); onChange(value); });
  return b;
}

function volume(value, onChange, label) {
  const r = h('input', { type: 'range', min: 0, max: 1, step: 0.05, value, class: 'range', 'aria-label': label });
  r.addEventListener('input', () => onChange(+r.value));
  return r;
}

// A sheet in the archive drawer: the first page of its score sheet, a snapshot of the final position
// clipped to it, a red ribbon when marked. Drawn when it scrolls into view.
function sheetCard(e, paperOf, onOpen) {
  const paper = h('canvas', { width: 320, height: Math.round(320 * PAPER_RATIO) });
  const photo = h('canvas', { width: 160, height: 160 });
  const tilt = ((parseInt(e.id.slice(-4), 36) || 0) % 9 - 4) * 0.35; // stable per game
  const who = e.mode === 'ai' ? `${t('vsComputer')} · ${t('level', { n: e.level })}` : t('twoPlayers');
  const when = new Date(e.created).toLocaleDateString(getLang(), { day: 'numeric', month: 'short' });
  const state = e.result ? `${resultText(e.result)} · ${t('s_' + e.reason)}` : `${t('ongoing')} · ${t('movesN', { n: Math.ceil(e.moves.length / 2) })}`;
  const card = h('button', { class: 'card' + (e.result ? '' : ' live') + (e.marked ? ' marked' : ''), style: `--tilt:${tilt}deg`, onclick: onOpen },
    h('div', { class: 'paper' }, paper, h('div', { class: 'photo' }, photo, h('span', { class: 'clip' })), e.marked && h('span', { class: 'ribbon' })),
    h('span', { class: 'cap-title' }, who),
    h('span', { class: 'cap-meta' }, `${when} · ${state}`));
  card.paint = () => {
    drawPaper(paper.getContext('2d'), paper.width, paper.height, { ...paperOf(e), page: 0, current: -1 });
    drawDiagram(photo.getContext('2d'), 0, 0, 160, new Position(e.finalFen || e.startFen).board);
  };
  return card;
}

// One score sheet at reading size with page turning (buttons, arrow keys, mouse wheel).
// Opens at the page of the current (or newest) move unless `first` is given.
function sheetViewer(data, first) {
  const pages = pageCount(data.sans.length);
  let page = first ?? Math.min(pages - 1, pageOfPly(data.current >= 0 ? data.current : Math.max(0, data.sans.length - 1)));
  const canvas = h('canvas', { class: 'sheet-canvas', width: 1200, height: Math.round(1200 * PAPER_RATIO) });
  const prev = h('button', { class: 'turn', title: t('prevPage'), 'aria-label': t('prevPage'), onclick: () => go(-1), html: ICON.left });
  const next = h('button', { class: 'turn', title: t('nextPage'), 'aria-label': t('nextPage'), onclick: () => go(1), html: ICON.right });
  const label = h('div', { class: 'sheet-page' });
  const draw = () => {
    drawPaper(canvas.getContext('2d'), canvas.width, canvas.height, { ...data, page });
    prev.disabled = page === 0;
    next.disabled = page >= pages - 1;
    prev.classList.toggle('hidden', pages < 2);
    next.classList.toggle('hidden', pages < 2);
    label.textContent = pages > 1 ? t('pageOf', { n: page + 1, m: pages }) : '';
  };
  const go = (d) => {
    const p = Math.max(0, Math.min(pages - 1, page + d));
    if (p === page) return;
    page = p;
    draw();
    canvas.animate([{ opacity: 0.35, transform: `translateX(${d * 18}px)` }, { opacity: 1, transform: 'none' }], { duration: 240, easing: 'ease-out' });
  };
  let lastWheel = 0;
  canvas.addEventListener('wheel', (e) => {
    e.preventDefault();
    const now = performance.now();
    if (now - lastWheel > 300 && Math.abs(e.deltaY) > 2) { lastWheel = now; go(Math.sign(e.deltaY)); }
  }, { passive: false });
  draw();
  const key = (e) => {
    const d = { ArrowLeft: -1, ArrowUp: -1, PageUp: -1, ArrowRight: 1, ArrowDown: 1, PageDown: 1 }[e.key];
    if (!d) return false;
    go(d);
    return true;
  };
  return { el: h('div', { class: 'sheet-view' }, prev, h('div', { class: 'sheet-paper' }, canvas, label), next), key };
}
