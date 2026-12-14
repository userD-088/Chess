// HTML overlay: menus, in-game HUD, dialogs, score-sheet reader, paper archive, replay controls. Pure DOM, no framework.
// Look: editorial — serif display type, small-caps sans labels, hairlines, sharp corners, no glass or glow.
import { t, LANGS, getLang } from './i18n.js';
import { formatTime } from './three/props.js';
import { Position, BLACK } from './engine/chess.js';
import { drawPaper, drawDiagram, pageCount, pageOfPly, PAPER_RATIO } from './paper.js';
import { PIECE_SETS, BOARD_SETS } from './three/designs.js';
import { winPercent, formatEval } from './engine/analysis.js';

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
      row(t('pieceSet'), choice(PIECE_SETS.map((k) => [k, t('p_' + k)]), settings.pieces, (v) => onChange('pieces', v))),
      row(t('boardSet'), choice(BOARD_SETS.map((k) => [k, t('b_' + k)]), settings.board, (v) => onChange('board', v))),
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
        h('button', { class: 'link', onclick: onReview }, t('analyse')),
        h('button', { class: 'link', onclick: onMainMenu }, t('mainMenu'))),
      h('button', { class: 'close', title: t('close'), 'aria-label': t('close'), onclick: onClose, html: ICON.close })),
    'band');
  }

  // ---------- archive: a filing cabinet ----------
  // A wooden cabinet per year with a drawer for every month. The open drawer's games lie on the desk in a folder per
  // day, each a score sheet with its final position clipped on. Click selects (Ctrl / Shift for several), a double
  // click opens; the wastebasket takes dragged or deleted games and gives them back until it is emptied.
  // cb: { paper(entry), onOpen(entry), onMark(ids, on), onTrash(ids), onRestore(ids), onDelete(ids), onCopy(entry), onBack }
  showArchive(entries, cb) {
    entries = [...entries].sort((a, b) => b.created - a.created);
    const monthOf = (e) => { const d = new Date(e.created); return d.getFullYear() * 12 + d.getMonth(); };
    const lang = getLang();
    let filter = 'all', view = null, reading = null, readView = null; // view: a month (year * 12 + month) or 'trash'
    let picked = new Set(), anchor = null;
    let deskEl, sideEl, basketEl;
    const papers = new Map();
    const paperOf = (e) => papers.get(e.id) || papers.set(e.id, cb.paper(e)).get(e.id);
    const live = () => entries.filter((e) => !e.trashed && matches(e, filter));
    const trashed = () => entries.filter((e) => e.trashed);
    const shown = () => (view === 'trash' ? trashed() : live().filter((e) => monthOf(e) === view));
    const months = () => [...new Set(live().map(monthOf))]; // newest first
    const byId = (id) => entries.find((e) => e.id === id);
    const pickedList = () => shown().filter((e) => picked.has(e.id));
    if (view === null) view = months()[0] ?? monthOf({ created: Date.now() });

    // ----- actions -----
    const setView = (v) => { view = v; picked = new Set(); anchor = null; reading = null; this.render(); deskEl.scrollTop = 0; };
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
    const mark = (list) => {
      const on = !list.every((e) => e.marked);
      cb.onMark(list.map((e) => e.id), on);
      list.forEach((e) => { e.marked = on; });
      redraw();
    };
    // the games' sheets crumple and fly into the basket, then the desk closes up
    const toBasket = async (list) => {
      if (!list.length) return;
      const to = basketEl.getBoundingClientRect();
      const flights = list.map((e) => deskEl.querySelector(`[data-id="${e.id}"]`)).filter(Boolean).map((el) => {
        const r = el.getBoundingClientRect();
        const dx = to.left + to.width / 2 - (r.left + r.width / 2), dy = to.top + to.height * 0.3 - (r.top + r.height / 2);
        // out of the desk's scroll box, which would clip the flight; the cards left behind close up
        Object.assign(el.style, { position: 'fixed', left: r.left + 'px', top: r.top + 'px', width: r.width + 'px', margin: 0, zIndex: 50 });
        this.layer.append(el);
        return el.animate([
          { transform: 'none', borderRadius: '2px' },
          { transform: `translate(${dx * 0.15}px, ${dy * 0.15 - 30}px) scale(0.55) rotate(-12deg)`, borderRadius: '18%', offset: 0.35 },
          { transform: `translate(${dx}px, ${dy}px) scale(0.12) rotate(40deg)`, borderRadius: '50%', opacity: 0.5 },
        ], { duration: 620, easing: 'cubic-bezier(.4,0,.6,1)', fill: 'forwards' }).finished;
      });
      await Promise.all(flights);
      cb.onTrash(list.map((e) => e.id));
      const now = Date.now();
      list.forEach((e) => { e.trashed = now; });
      picked = new Set();
      redraw();
      basketEl.classList.add('gulp');
    };
    const restore = (list) => {
      cb.onRestore(list.map((e) => e.id));
      list.forEach((e) => { delete e.trashed; });
      picked = new Set();
      redraw();
    };
    const destroy = async (list, text) => {
      if (!list.length || !(await this.confirm(text))) return;
      cb.onDelete(list.map((e) => e.id));
      const gone = new Set(list.map((e) => e.id));
      entries = entries.filter((e) => !gone.has(e.id));
      picked = new Set();
      redraw();
    };
    const openSheet = (e) => { reading = e; this.render(); };
    const closeSheet = () => { reading = null; this.render(); };

    // ----- the cabinet: a year's twelve drawers, then the wastebasket -----
    const cabinet = () => {
      const counts = new Map();
      for (const e of live()) counts.set(monthOf(e), (counts.get(monthOf(e)) || 0) + 1);
      const years = [...new Set([...counts.keys(), typeof view === 'number' ? view : monthOf({ created: Date.now() })].map((m) => Math.floor(m / 12)))].sort((a, b) => b - a);
      const drawer = (y, m) => {
        const k = y * 12 + m, n = counts.get(k) || 0;
        const name = new Date(y, m, 1).toLocaleDateString(lang, { month: 'short' }).replace('.', '');
        return h('button', {
          class: 'drawer' + (k === view ? ' on' : '') + (n ? '' : ' empty'), disabled: !n && k !== view,
          title: new Date(y, m, 1).toLocaleDateString(lang, { month: 'long', year: 'numeric' }), onclick: () => setView(k),
        }, h('span', { class: 'drawer-label' }, name, n ? h('b', {}, n) : null), h('span', { class: 'drawer-pull' }));
      };
      const n = trashed().length;
      basketEl = h('button', {
        class: 'basket' + (n ? ' full' : '') + (view === 'trash' ? ' on' : ''), onclick: () => setView('trash'),
        ondragover: (ev) => { ev.preventDefault(); basketEl.classList.add('over'); },
        ondragleave: () => basketEl.classList.remove('over'),
        ondrop: (ev) => { ev.preventDefault(); basketEl.classList.remove('over'); toBasket(pickedList()); },
      }, h('span', { class: 'basket-art', html: BASKET }), h('span', { class: 'basket-label' }, t('trash'), h('b', {}, n || '')));
      return h('nav', { class: 'cab' },
        h('div', { class: 'cab-years' }, years.map((y) => h('div', { class: 'cab-year' },
          h('div', { class: 'cab-plate' }, String(y)),
          h('div', { class: 'cab-drawers' }, Array.from({ length: 12 }, (_, m) => drawer(y, m)))))),
        basketEl);
    };

    // ----- the desk: one folder per day, the games laid out in it -----
    const card = (e) => {
      const d = paperOf(e);
      const photo = h('canvas', { width: 168, height: 168 });
      drawDiagram(photo.getContext('2d'), 0, 0, 168, new Position(e.finalFen || e.startFen).board);
      const el = h('div', {
        class: 'card' + (e.result ? '' : ' live') + (e.marked ? ' marked' : '') + (picked.has(e.id) ? ' sel' : ''),
        draggable: 'true', 'data-id': e.id, role: 'option', 'aria-selected': String(picked.has(e.id)),
        onclick: (ev) => pick(e, ev), ondblclick: () => open(e),
        ondragstart: (ev) => {
          if (!picked.has(e.id)) select([e.id]);
          ev.dataTransfer.setData('text/plain', e.id);
          ev.dataTransfer.effectAllowed = 'move';
          deskEl.classList.add('dragging');
        },
        ondragend: () => deskEl.classList.remove('dragging'),
      },
      h('span', { class: 'clip back', html: CLIP_BACK }),
      h('div', { class: 'card-photo' }, photo),
      h('span', { class: 'clip', html: CLIP_FRONT }),
      h('div', { class: 'card-text' },
        h('span', { class: 'card-time' }, new Date(e.created).toLocaleTimeString(lang, { hour: '2-digit', minute: '2-digit' })),
        h('b', { class: 'card-who' }, d.white, h('br'), d.black),
        h('span', { class: 'card-info' }, d.info),
        h('span', { class: 'card-result' }, e.result ? resultText(e.result) : t('ongoing'))),
      e.marked && h('span', { class: 'ribbon' }));
      return el;
    };
    const desk = () => {
      const list = shown();
      const isTrash = view === 'trash';
      const title = isTrash ? t('trash') : new Date(Math.floor(view / 12), view % 12, 1).toLocaleDateString(lang, { month: 'long', year: 'numeric' });
      const days = [];
      for (const e of list) {
        const key = new Date(e.created).toDateString();
        if (days.at(-1)?.key !== key) days.push({ key, list: [] });
        days.at(-1).list.push(e);
      }
      deskEl = h('div', { class: 'desk' + (isTrash ? ' trash' : ''), role: 'listbox', 'aria-multiselectable': 'true', onclick: (ev) => { if (ev.target === deskEl) select([]); } },
        h('header', { class: 'desk-head' },
          h('h2', {}, title), h('span', { class: 'desk-count' }, t('gamesN', { n: list.length })),
          isTrash
            ? list.length > 0 && h('button', { class: 'link danger', onclick: () => destroy(list, t('confirmEmpty')) }, t('emptyTrash'))
            : list.length > 1 && h('button', { class: 'link', onclick: () => select(list.map((e) => e.id)) }, t('selectAll'))),
        list.length ? h('div', { class: 'days' }, days.map((d) => h('section', { class: 'day' },
          h('div', { class: 'day-tab' }, new Date(d.list[0].created).toLocaleDateString(lang, { weekday: 'long', day: 'numeric', month: 'long' }), h('b', {}, d.list.length)),
          h('div', { class: 'day-cards' }, d.list.map(card)))))
          : h('p', { class: 'empty' }, t(isTrash ? 'trashEmpty' : entries.some((e) => !e.trashed) ? 'nothingHere' : 'archiveEmpty')));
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
              h('button', { class: 'link danger', onclick: () => toBasket(list) }, t('toTrash')),
            ],
            h('button', { class: 'link', onclick: () => select([]) }, t('clearSelection'))),
        ];
      }
      const e = list[0], d = paperOf(e);
      const photo = h('canvas', { width: 480, height: 480 });
      drawDiagram(photo.getContext('2d'), 0, 0, 480, new Position(e.finalFen || e.startFen).board);
      const acc = e.analysis?.acc;
      const meta = [
        [t('gameInfo'), `${d.info} · ${t('movesN', { n: Math.ceil(e.moves.length / 2) })}`],
        [t('result'), e.result ? `${resultText(e.result)} · ${t('r_' + e.reason)}` : t('ongoing')],
        acc && [t('accuracy'), acc.map((v, i) => `${d[i ? 'black' : 'white']} ${v?.toLocaleString(lang, { minimumFractionDigits: 1 }) ?? '–'}`).join(' · ')],
      ].filter(Boolean);
      return [
        h('div', { class: 'overline' }, new Date(e.created).toLocaleString(lang, { dateStyle: 'long', timeStyle: 'short' })),
        h('h1', { class: 'title' }, `${d.white} – ${d.black}`),
        h('div', { class: 'side-photo' }, photo),
        h('dl', { class: 'meta' }, meta.map(([k, v]) => [h('dt', {}, k), h('dd', {}, v)])),
        h('div', { class: 'actions stacked' },
          isTrash ? [
            h('button', { class: 'primary', onclick: () => restore([e]) }, t('restore')),
            h('button', { class: 'link', onclick: () => openSheet(e) }, t('readSheet')),
            h('button', { class: 'link danger', onclick: () => destroy([e], t('confirmDelete')) }, t('deleteForever')),
          ] : [
            h('button', { class: 'primary', onclick: () => open(e) }, e.result ? t('analyse') : t('continueGame')),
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
      if (view === 'trash') return list.length && setView(list[0]);
      const i = list.indexOf(view), j = i < 0 ? 0 : i + d; // the list runs newest first: PageDown goes back in time
      if (j >= 0 && j < list.length) setView(list[j]);
    };

    const build = () => {
      if (view !== 'trash' && !months().includes(view) && months().length) view = months()[0];
      const tabs = [['all', t('all')], ['ongoing', t('ongoing')], ['finished', t('finished')], ['marked', t('marked')]];
      sideEl = h('aside', { class: 'file-side' });
      const body = h('div', { class: 'archive-body' }, cabinet(), desk(), sideEl);
      sideEl.replaceChildren(...side().flat());
      return h('div', { class: 'archive' },
        h('header', { class: 'archive-head' },
          h('div', {}, h('div', { class: 'overline' }, t('gamesN', { n: entries.filter((e) => !e.trashed).length })), h('h1', { class: 'title' }, t('archive'))),
          h('nav', { class: 'tabs' },
            h('div', { role: 'tablist', class: 'tablist' }, tabs.map(([v, label]) => h('button', {
              class: 'tab' + (v === filter ? ' on' : ''), role: 'tab', 'aria-selected': String(v === filter),
              onclick: () => { filter = v; if (view === 'trash' || !months().includes(view)) view = months()[0] ?? view; picked = new Set(); this.render(); },
            }, label, h('sup', {}, entries.filter((x) => !x.trashed && matches(x, v)).length)))),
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
      if (ev.key === 'Escape') { if (picked.size) select([]); else cb.onBack(); return true; }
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
      const keep = this.hudEl.querySelector('.ana-moves')?.scrollTop;
      this.hudEl.classList.toggle('ana', !!o.analysis);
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
        o.analysis && this.analysisPanel(o.analysis),
      ].filter(Boolean));
      this.setStatus(this.lastStatus || {});
      // the move list keeps its scroll across redraws and brings the current move into view
      const list = this.hudEl.querySelector('.ana-moves'), on = list?.querySelector('.on');
      if (list) list.scrollTop = keep ?? 0;
      if (on && (on.offsetTop < list.scrollTop || on.offsetTop + on.offsetHeight > list.scrollTop + list.clientHeight)) list.scrollTop = on.offsetTop - list.clientHeight / 2;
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
      h('span', { class: 'status-text' }, st.text || '')), st.note && h('div', { class: 'status-note' }, st.note)];
    if (st.times) {
      const time = (i, color) => h('span', { class: 'time' + (st.active === color ? ' on' : '') + (st.times[i] < 20000 ? ' low' : '') },
        h('i', { class: 'turn-dot ' + (color ? 'b' : 'w') }), formatTime(st.times[i]));
      kids.push(h('div', { class: 'times' }, time(0, 0), time(1, BLACK)));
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

  // The review beside the board: eval bar, accuracy and errors per side, the eval graph (click to jump), a word on the
  // move just played and the move list marked with ?!, ?, ??.
  // a: { ply, sans, evals[], review, progress, names, judgement, wasBest, better, suggestion, onJump(ply) }
  analysisPanel(a) {
    const n = a.sans.length, rv = a.review, e = a.evals[a.ply];
    const kinds = ['blunder', 'mistake', 'inaccuracy'];
    const sym = { blunder: '??', mistake: '?', inaccuracy: '?!' };
    // the graph: white's share of the winning chances under the curve, errors as ticks, the position as a line
    const W = 280, H = 76, x = (i) => (n ? (i / n) * W : 0), y = (v) => H - (winPercent(v) / 100) * H;
    const pts = a.evals.map((v, i) => v != null && [x(i), y(v)]).filter(Boolean);
    const area = pts.length ? `<path class="g-area" d="M0,${H} ${pts.map(([px, py]) => `L${px.toFixed(1)},${py.toFixed(1)}`).join(' ')} L${pts.at(-1)[0].toFixed(1)},${H}Z"/>` : '';
    const ticks = rv ? rv.judgements.map((j, i) => j && `<line class="g-${j}" x1="${x(i + 1)}" x2="${x(i + 1)}" y1="${y(a.evals[i + 1]) - 5}" y2="${y(a.evals[i + 1]) + 5}"/>`).filter(Boolean).join('') : '';
    const graph = h('div', {
      class: 'ana-graph', title: t('jumpHint'),
      html: `<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="none">${area}<line class="g-mid" x1="0" x2="${W}" y1="${H / 2}" y2="${H / 2}"/>${ticks}<line class="g-now" x1="${x(a.ply)}" x2="${x(a.ply)}" y1="0" y2="${H}"/></svg>`,
      onclick: (ev) => { const r = ev.currentTarget.getBoundingClientRect(); a.onJump(Math.round(((ev.clientX - r.left) / r.width) * n)); },
    });
    const table = h('table', { class: 'ana-table' },
      h('tr', {}, h('th'), a.names.map((name, i) => h('th', {}, h('i', { class: 'turn-dot ' + (i ? 'b' : 'w') }), name))),
      h('tr', { class: 'acc' }, h('td', {}, t('accuracy')), [0, 1].map((i) => h('td', {}, rv ? (rv.acc[i]?.toLocaleString(getLang(), { minimumFractionDigits: 1 }) ?? '–') : '…'))),
      kinds.map((k) => h('tr', { class: 'j-' + k }, h('td', {}, t(k), h('sup', {}, sym[k])), [0, 1].map((i) => h('td', {}, rv ? rv.counts[i][k] : '…')))));
    const mv = (i) => h('button', {
      class: 'ana-mv' + (rv?.judgements[i] ? ' j-' + rv.judgements[i] : '') + (i === a.ply - 1 ? ' on' : ''), onclick: () => a.onJump(i + 1),
    }, a.sans[i], rv?.judgements[i] && h('sup', {}, sym[rv.judgements[i]]));
    const rows = [];
    for (let i = 0; i < n; i += 2) rows.push(h('span', { class: 'ana-no' }, i / 2 + 1), mv(i), i + 1 < n ? mv(i + 1) : h('span'));
    const last = a.ply > 0 && `${Math.ceil(a.ply / 2)}${a.ply % 2 ? '.' : '…'} ${a.sans[a.ply - 1]}`;
    return h('aside', { class: 'analysis' },
      h('div', { class: 'ana-head' },
        h('div', { class: 'overline' }, rv ? t('analysis') : t('analysing', { n: Math.round(a.progress * 100) })),
        h('b', { class: 'ana-eval' }, e == null ? '' : formatEval(e))),
      h('div', { class: 'eval-bar' + (rv ? '' : ' busy') }, h('span', { style: `width:${e == null ? 50 : winPercent(e)}%` })),
      table, graph,
      h('p', { class: 'ana-note' + (a.judgement ? ' j-' + a.judgement : '') },
        a.ply === 0 ? t('startPos') : [h('b', {}, last, a.judgement && sym[a.judgement]), ' ',
          a.judgement ? [t(a.judgement), a.better && ` · ${t('betterWas', { move: a.better })}`] : a.wasBest ? t('bestMove') : ''],
        a.suggestion && h('span', { class: 'ana-sugg' }, t('suggestion', { move: a.suggestion }))),
      h('div', { class: 'ana-moves' }, rows));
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

// The wastebasket in line art: wire mesh, and crumpled sheets over the rim while it holds games.
const BASKET = `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">
<g class="balls" stroke-width="1.1"><path d="M17 19c-2-4 1-8 5-8 3-2 7 0 8 3 2 3 0 6-3 7-3 1-8 1-10-2z"/><path d="M20 14l3 3 3-2M22 19l2-2"/>
<path d="M33 18c0-4 4-7 8-6 4 0 6 4 5 7-1 2-4 3-7 3-3 0-6-1-6-4z"/><path d="M37 14l2 3 4-1M39 20l1-3"/></g>
<path d="M10 20h44l-5 38H15z" stroke-width="1.4"/><path d="M10 20c0 2 10 3 22 3s22-1 22-3" stroke-width="1"/>
<path d="M19 23l2 35M26 23.5l1 34.5M32 24v34M38 23.5l-1 34.5M45 23l-2 35" stroke-width=".7" opacity=".6"/>
<path d="M12 30q20 3 40 0M13.5 40q18.5 3 37 0M14.5 50q17.5 2.5 35 0" stroke-width=".7" opacity=".6"/></svg>`;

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
