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

// A time control is 'none' or 'minutes+increment' (seconds per move), e.g. '3+2'.
export const parseTc = (s) => { const m = /^(\d+)\+(\d+)$/.exec(s || ''); return m ? [+m[1], +m[2]] : null; };
const TC_GROUPS = [['tcBullet', ['1+0', '2+1']], ['tcBlitz', ['3+0', '3+2', '5+0']], ['tcRapid', ['10+0', '10+5', '15+10']], ['tcClassical', ['30+0', '30+20']]];
const MINUTES = [1, 2, 3, 4, 5, 6, 8, 10, 12, 15, 20, 25, 30, 40, 45, 60, 90, 120, 180];
const INCREMENTS = [0, 1, 2, 3, 5, 8, 10, 15, 20, 30, 45, 60];
// named by the expected game length (base + 40 moves of increment), as chess sites do
const tcBand = ([m, i]) => { const est = m * 60 + 40 * i; return t(est < 180 ? 'tcBullet' : est < 480 ? 'tcBlitz' : est < 1500 ? 'tcRapid' : 'tcClassical'); };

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
      const tcName = h('em');
      fields.push(field([h('span', {}, t('timeControl')), tcName], clockPicker(s.time, (v) => { s.time = v; }, tcName)));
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
      row(t('fullscreen') + ' · F11', check(t('fullscreen'), !!settings.fullscreen, (v) => onChange('fullscreen', v))),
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

  // ---------- archive: a filing drawer ----------
  // Every game is a folder in a wooden drawer, the newest in front. Flipping through (wheel, arrow keys, a click on
  // a folder) tips the folders in front of the chosen one forward and pulls its score sheet up out of the folder,
  // with a snapshot of the final position clipped on. The sheet opens large for reading.
  // cb: { paper(entry) → sheet data, onOpen, onMark(entry) → updated entry, onCopy, onDelete, onBack }
  showArchive(entries, cb) {
    entries = [...entries].sort((a, b) => b.created - a.created);
    const FRONT = 5, BACK = 14; // folders kept in the DOM in front of / behind the chosen one
    let filter = 'all', sel = 0, reading = false, view = null, lastStep = 0;
    let list = [], items = [], els = new Map(), files = null, side = null;
    const papers = new Map();
    const paperOf = (e) => papers.get(e) || papers.set(e, cb.paper(e)).get(e);
    const monthOf = (e) => new Date(e.created).toLocaleDateString(getLang(), { month: 'short', year: 'numeric' });

    const step = (d) => {
      const n = Math.max(0, Math.min(list.length - 1, sel + d));
      if (n !== sel) { sel = n; update(); }
    };
    const choose = (i) => { if (i === sel) openSheet(); else { sel = i; update(); } };
    const openSheet = () => { if (list.length) { reading = true; this.render(); } };
    const closeSheet = () => { reading = false; this.render(); };
    const wheel = (ev) => {
      if (reading || Math.abs(ev.deltaY) < 2 || ev.timeStamp - lastStep < 80) return;
      lastStep = ev.timeStamp;
      step(Math.sign(ev.deltaY));
    };
    const mark = () => {
      const u = cb.onMark(list[sel]);
      entries = entries.map((x) => (x.id === u.id ? u : x));
      this.render();
    };
    const remove = async () => {
      const e = list[sel];
      if (!(await this.confirm(t('confirmDelete')))) return;
      cb.onDelete(e);
      entries = entries.filter((x) => x.id !== e.id);
      this.render();
    };

    const folder = (e, i) => h('div', { class: 'file' + (e.result ? '' : ' live') + (e.marked ? ' marked' : ''), style: `--tab:${i % 2}`, onclick: () => choose(i) },
      h('div', { class: 'file-tab' },
        h('span', { class: 'file-date' }, new Date(e.created).toLocaleDateString(getLang(), { day: 'numeric', month: 'short' })),
        h('b', {}, e.result ? resultText(e.result) : '···'),
        h('span', { class: 'file-who' }, e.mode === 'ai' ? `${t('computer')} · ${t('level', { n: e.level })}` : t('twoPlayers'))),
      e.marked && h('span', { class: 'ribbon' }),
      h('div', { class: 'file-front' }));
    const divider = (month) => h('div', { class: 'file divider' }, h('div', { class: 'file-tab' }, month));

    // The chosen game's first page with the final position clipped to its top edge: the clip's back loop shows
    // above the paper, its front loop lies over the photo.
    const pulled = (e) => {
      const paper = h('canvas', { width: 640, height: Math.round(640 * PAPER_RATIO) });
      const photo = h('canvas', { width: 240, height: 240 });
      drawPaper(paper.getContext('2d'), paper.width, paper.height, { ...paperOf(e), page: 0, current: -1 });
      drawDiagram(photo.getContext('2d'), 0, 0, 240, new Position(e.finalFen || e.startFen).board);
      return h('div', { class: 'pulled', title: t('readSheet'), onclick: (ev) => { ev.stopPropagation(); openSheet(); } },
        h('span', { class: 'clip back', html: CLIP_BACK }), paper,
        h('div', { class: 'photo' }, photo), h('span', { class: 'clip', html: CLIP_FRONT }));
    };

    // d < 0: in front of the chosen folder, tipped forward · 0: the chosen one, lifted · d > 0: standing behind it
    const place = (el, d) => {
      const k = Math.abs(d);
      const [y, z, rx, shade] = d < 0 ? [0, 30 + 15 * k, -(28 + 3 * k), 0.15 + 0.07 * k] : d === 0 ? [-30, 0, 0, 0] : [0, -26 * k, 0, Math.min(0.8, 0.12 + 0.05 * k)];
      el.style.transform = `translate3d(0, ${y}px, ${z}px) rotateX(${rx}deg)`;
      el.style.setProperty('--shade', shade);
      el.style.opacity = d <= -FRONT || d >= BACK - 1 ? 0 : 1; // fade out towards the ends of the window
      el.style.zIndex = 100 - d; // clicks go by stacking order, not 3D depth: nearer folders on top
      el.classList.toggle('chosen', d === 0);
    };

    const update = () => {
      const at = items.findIndex((it) => it.i === sel);
      const keep = new Set();
      items.forEach((it, slot) => {
        const d = slot - at;
        if (d < -FRONT || d > BACK) return;
        const key = it.e ? it.e.id : it.month;
        keep.add(key);
        let el = els.get(key);
        if (!el) { el = it.e ? folder(it.e, it.i) : divider(it.month); els.set(key, el); files.append(el); }
        place(el, d);
      });
      for (const [k, el] of els) if (!keep.has(k)) { el.remove(); els.delete(k); }
      const e = list[sel], chosen = e && els.get(e.id);
      for (const old of files.querySelectorAll('.pulled')) if (old.parentNode !== chosen) old.remove();
      if (chosen && !chosen.querySelector('.pulled')) chosen.insertBefore(pulled(e), chosen.lastChild);
      side.replaceChildren(...info(e));
      side.animate([{ opacity: 0, transform: 'translateY(8px)' }, { opacity: 1, transform: 'none' }], { duration: 300, easing: 'ease-out' });
    };

    const info = (e) => {
      if (!e) return [h('p', { class: 'empty' }, t('archiveEmpty'))];
      const d = paperOf(e);
      const meta = [
        [t('gameInfo'), `${d.info} · ${t('movesN', { n: Math.ceil(e.moves.length / 2) })}`],
        [t('result'), e.result ? `${resultText(e.result)} · ${t('r_' + e.reason)}` : t('ongoing')],
      ];
      return [
        h('div', { class: 'overline' }, new Date(e.created).toLocaleString(getLang(), { dateStyle: 'long', timeStyle: 'short' })),
        h('h1', { class: 'title' }, `${d.white} – ${d.black}`),
        h('dl', { class: 'meta' }, meta.map(([k, v]) => [h('dt', {}, k), h('dd', {}, v)])),
        h('div', { class: 'actions stacked' },
          h('button', { class: 'primary', onclick: () => cb.onOpen(e) }, e.result ? t('replay') : t('continueGame')),
          h('button', { class: 'link', onclick: openSheet }, t('readSheet')),
          h('button', { class: 'link', onclick: mark }, e.marked ? t('unmark') : t('mark')),
          h('button', { class: 'link', onclick: () => cb.onCopy(e) }, t('copyPgn')),
          h('button', { class: 'link danger', onclick: remove }, t('delete'))),
        h('p', { class: 'file-hint' }, h('b', {}, `${sel + 1} / ${list.length}`), t('archiveHint')),
      ];
    };

    const reader = () => {
      view = sheetViewer(paperOf(list[sel]), 0); // archived sheets are read from the top
      return h('div', { class: 'file-reader', onclick: (ev) => { if (ev.target === ev.currentTarget) closeSheet(); } },
        view.el, h('button', { class: 'link file-reader-close', onclick: closeSheet }, t('close')));
    };

    const build = () => {
      list = entries.filter((x) => matches(x, filter));
      sel = Math.max(0, Math.min(sel, list.length - 1));
      items = [];
      let month = '';
      list.forEach((e, i) => {
        if (monthOf(e) !== month) items.push({ month: (month = monthOf(e)) });
        items.push({ e, i });
      });
      els = new Map();
      files = h('div', { class: 'files' });
      side = h('aside', { class: 'file-side' });
      const world = h('div', { class: 'dw' },
        h('div', { class: 'dw-floor' }), h('div', { class: 'dw-wall back' }), h('div', { class: 'dw-wall left' }), h('div', { class: 'dw-wall right' }),
        files,
        h('div', { class: 'dw-front' }, h('div', { class: 'dw-label' }, t('archive')), h('div', { class: 'dw-pull' })), h('div', { class: 'dw-rim' }));
      const cabinet = h('div', { class: 'cabinet', onwheel: wheel }, world);
      // scale the drawer to the space it gets
      this.observer = new ResizeObserver(() => world.style.setProperty('--k', Math.min(1.25, cabinet.clientWidth / 820, cabinet.clientHeight / 760)));
      this.observer.observe(cabinet);
      update();
      const tabs = [['all', t('all')], ['ongoing', t('ongoing')], ['finished', t('finished')], ['marked', t('marked')]];
      return h('div', { class: 'archive' },
        h('header', { class: 'archive-head' },
          h('div', {}, h('div', { class: 'overline' }, t('gamesN', { n: entries.length })), h('h1', { class: 'title' }, t('archive'))),
          h('nav', { class: 'tabs' },
            h('div', { role: 'tablist', class: 'tablist' }, tabs.map(([v, label]) => h('button', {
              class: 'tab' + (v === filter ? ' on' : ''), role: 'tab', 'aria-selected': String(v === filter),
              onclick: () => { filter = v; sel = 0; this.render(); },
            }, label, h('sup', {}, entries.filter((x) => matches(x, v)).length)))),
            h('button', { class: 'link', onclick: cb.onBack }, t('back')))),
        h('div', { class: 'archive-body' }, cabinet, side),
        reading && reader());
    };

    this.panel(build, 'desk', (ev) => {
      if (reading) return ev.key === 'Escape' ? (closeSheet(), true) : view.key(ev);
      if (ev.key === 'Escape') { cb.onBack(); return true; }
      const d = { ArrowUp: -1, ArrowLeft: -1, PageUp: -5, Home: -1e6, ArrowDown: 1, ArrowRight: 1, PageDown: 5, End: 1e6 }[ev.key];
      if (d) { step(d); return true; }
      if (ev.key === 'Enter' && document.activeElement?.tagName !== 'BUTTON') { openSheet(); return true; }
      return false;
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

  // Reading the score sheet up close: page turning and the way back. o: { page, pages, onPrev, onNext, onClose } or null.
  sheetBar(o) {
    this.barEl?.remove();
    this.barEl = null;
    this.hudEl.classList.toggle('reading', !!o);
    if (!o) return;
    const b = (icon, fn, label, off) => h('button', { class: 'hud-btn', onclick: fn, html: icon, 'aria-label': label, title: label, disabled: off });
    this.barEl = h('div', { class: 'sheet-bar' },
      o.pages > 1 && b(ICON.left, o.onPrev, t('prevPage'), o.page <= 0),
      o.pages > 1 && h('span', { class: 'replay-pos' }, t('pageOf', { n: o.page + 1, m: o.pages })),
      o.pages > 1 && b(ICON.right, o.onNext, t('nextPage'), o.page >= o.pages - 1),
      h('button', { class: 'link replay-close', onclick: o.onClose }, t('close')));
    this.root.append(this.barEl);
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

// The paperclip on the archive's sheets, in two halves: the back loop goes behind the paper (only its part above
// the top edge shows), the front loop lies over the clipped photo.
const wire = (d) => `<svg viewBox="0 0 20 60"><path d="${d}" fill="none" stroke="rgba(0,0,0,0.5)" stroke-width="3.4" stroke-linecap="round"/><path d="${d}" fill="none" stroke="#e2dfd8" stroke-width="2" stroke-linecap="round"/></svg>`;
const CLIP_BACK = wire('M17 12 V50 a7 7 0 0 1 -14 0 V9 a5 5 0 0 1 10 0 V15');
const CLIP_FRONT = wire('M13 14 V45 a2.5 2.5 0 0 1 -5 0 V18');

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
