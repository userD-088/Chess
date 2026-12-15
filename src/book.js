// The chess book: an open book in front of the table. Its pages turn like paper; the contents and the index link to
// their pages, and a ribbon leads back to the contents. The text (src/book/de.js, en.js; other languages read the
// English one) is a light markup, see parse(). Pages are laid out once per language at a fixed size, so the book only
// scales with the window and the page numbers never change.
import { h } from './ui.js';
import { esc, words, parse, diagram, defs } from './book/markup.js';
import { t, getLang } from './i18n.js';
import FAMILIES from './book/families.json';

const TEXTS = { de: () => import('./book/de.js'), en: () => import('./book/en.js') };
const TITLES = { de: 'Vom Spiel der Könige', en: 'The Royal Game' };
const bookLang = () => (TEXTS[getLang()] ? getLang() : 'en');
// the title on the title page, in the running heads and on the closed book on the table
export const bookTitle = () => TITLES[bookLang()];
const FONTS = ['500 18px "Cormorant Garamond"', 'italic 500 18px "Cormorant Garamond"', '600 18px "Cormorant Garamond"', '400 13px Jost', '500 13px Jost'];
const cache = {}, lastSpread = {};

export async function openBook({ onTurn, onClose } = {}) {
  const lang = bookLang();
  const text = (await TEXTS[lang]()).default;
  if (!document.getElementById('bk-defs')) document.body.insertAdjacentHTML('beforeend', defs());
  cache[lang] ??= await layout(text, lang);
  return new BookView(cache[lang], text, lang, { onTurn, onClose });
}

// ---------- layout ----------
const ROMAN = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII'];
const localMoves = (line, pieces) => line.replace(/[KQRBN]/g, (c) => pieces['KQRBN'.indexOf(c)]);

// Electron ships no hyphenation dictionaries (Chrome downloads them), and justified lines without hyphens gape:
// where a long word does not break, the book is set ragged right.
const PROBE = { de: 'Eröffnungsgrundsätze', en: 'extraordinarily' };
function hyphenates(lang) {
  const el = h('div', { lang, style: 'position:fixed;visibility:hidden;width:5em;hyphens:auto;-webkit-hyphens:auto' }, PROBE[lang]);
  document.body.append(el);
  const ok = el.scrollWidth <= el.clientWidth;
  el.remove();
  return ok;
}

async function layout(text, lang) {
  await Promise.all(FONTS.map((f) => document.fonts.load(f).catch(() => {})));
  const ragged = !hyphenates(lang);
  // the outline first: the contents need it before any page exists
  const preface = parse(text.preface), main = parse(text.text), eco = parse(`# ${text.ecoTitle}\n\n${text.ecoIntro.replace('{n}', FAMILIES.length)}`);
  const outline = [];
  let no = 0;
  for (const [blocks, numbered] of [[preface, null], [main, true], [eco, false]]) {
    for (const b of blocks) {
      if (b.type === 'h1') {
        const c = { no: numbered ? ROMAN[no++] : numbered === false ? text.appendix : '', part: numbered === false, title: b.text, anchor: `c${outline.length}`, sections: [], listed: numbered !== null };
        b.chapter = c;
        outline.push(c);
      } else if (b.type === 'h2') {
        const c = outline.at(-1);
        b.anchor = `${c.anchor}s${c.sections.length}`;
        c.sections.push({ title: b.text, anchor: b.anchor });
      }
    }
  }
  outline.push({ no: '', title: text.index, anchor: 'index', sections: [], listed: true });

  const body = h('div', { class: 'bk-body' }), host = h('div', { class: 'book-measure' + (ragged ? ' ragged' : ''), lang, 'aria-hidden': 'true' }, h('div', { class: 'bk-page right' }, body));
  document.body.append(host);
  const pages = [], anchors = {}, terms = new Map();
  let kind = 'text', head = '', figNo = 0;
  const over = (el = body) => el.scrollHeight > el.clientHeight + 0.5;
  const used = () => { const l = body.lastElementChild; return l ? l.offsetTop + l.offsetHeight : 0; };
  const newPage = (k = kind) => {
    if (body.childElementCount) {
      const n = pages.length + 1;
      body.querySelectorAll('[data-anchor]').forEach((a) => { anchors[a.dataset.anchor] ??= n; });
      body.querySelectorAll('[data-terms]').forEach((a) => a.dataset.terms.split(';').forEach((term) => {
        const list = terms.get(term) ?? [];
        if (!list.includes(n)) list.push(n);
        terms.set(term, list);
      }));
      pages.push({ kind, head: body.firstElementChild.classList.contains('bk-chapter') ? '' : head, html: body.innerHTML });
    }
    body.replaceChildren();
    kind = k;
  };
  // the next page, taking along the headings that would otherwise end this one
  const breakPage = () => {
    const carry = [];
    for (let el; (el = body.lastElementChild) && el.classList.contains('keep');) { el.remove(); carry.unshift(el); }
    newPage();
    body.append(...carry);
  };
  const place = (el) => {
    const empty = !body.childElementCount;
    body.append(el);
    if (!over() || empty) return;
    el.remove();
    breakPage();
    body.append(el);
  };
  // a paragraph runs on over the page break, without leaving a line or two alone on either side
  const placeText = (ws, cls = '') => {
    let rest = ws, first = true;
    while (rest.length) {
      const p = h('p', { class: cls + (first ? '' : ' cont') });
      p.innerHTML = rest.join(' ');
      const empty = !body.childElementCount;
      body.append(p);
      if (!over()) return;
      let lo = 0, hi = rest.length;
      while (hi - lo > 1) { const mid = (lo + hi) >> 1; p.innerHTML = rest.slice(0, mid).join(' '); if (over()) hi = mid; else lo = mid; }
      if ((lo >= 12 && rest.length - lo >= 8) || (empty && lo > 0)) {
        p.innerHTML = rest.slice(0, lo).join(' ');
        p.classList.add('bk-split');
        rest = rest.slice(lo);
        first = false;
        newPage();
      } else {
        p.remove();
        breakPage();
      }
    }
  };
  // two columns of short entries (the opening list, the index): down the left column, then the right, then on
  const columns = () => {
    let box, col;
    const open = () => {
      if (body.childElementCount && body.clientHeight - used() < 140) newPage();
      box = h('div', { class: 'bk-cols' }, h('div', { class: 'bk-col' }), h('div', { class: 'bk-col' }));
      body.append(box);
      box.style.height = `${body.clientHeight - box.offsetTop}px`;
      col = 0;
    };
    open();
    return (el) => {
      for (;;) {
        const c = box.children[col];
        c.append(el);
        if (!over(c)) return;
        el.remove();
        // a letter heading goes along with its first entry
        const carry = c.lastElementChild?.classList.contains('keep') ? [c.lastElementChild] : [];
        carry.forEach((x) => x.remove());
        if (col === 0) col = 1; else { newPage(); open(); }
        box.children[col].append(...carry);
      }
    };
  };
  const figure = (b, small) => h('figure', { class: 'bk-fig' + (small ? ' small' : ''), html: diagram(b) },
    h('figcaption', {}, h('span', { class: 'no' }, `${text.diagram} ${++figNo}`), b.caption && [' · ', h('span', { html: words(b.caption).join(' ') })]));
  const flow = (blocks) => blocks.forEach((b, i) => {
    if (b.type === 'h1') {
      newPage('text');
      head = b.text;
      place(h('div', { class: 'bk-chapter keep', 'data-anchor': b.chapter.anchor, 'data-terms': b.terms.join(';') || false },
        b.chapter.no && h('div', { class: 'no' }, b.chapter.no), h('h2', {}, b.text), h('div', { class: 'orn', 'aria-hidden': 'true' }, '❦')));
    } else if (b.type === 'h2') place(h('h3', { class: 'keep', 'data-anchor': b.anchor, 'data-terms': b.terms.join(';') || false }, b.text));
    else if (b.type === 'p') placeText(b.words, (blocks[i - 1]?.type === 'p' ? '' : 'first') + (b.words.at(-1).endsWith(':') ? ' keep' : '')); // a lead-in stays with what it introduces
    else if (b.type === 'ul') b.items.forEach((it) => place(h('ul', {}, h('li', { html: it }))));
    else if (b.type === 'note') place(h('aside', { class: 'bk-note', html: b.words.join(' ') }));
    else if (b.type === 'board') place(figure(b));
    else if (b.type === 'boards') place(h('div', { class: 'bk-figs' }, b.list.map((x) => figure(x, true))));
    else if (b.type === 'table') {
      const cols = b.rows[0].map((_, c) => Math.min(24, Math.max(3, ...b.rows.map((r) => (r[c] ?? '').replace(/<[^>]+>/g, '').length))));
      const tpl = cols.map((w) => `minmax(0,${w}fr)`).join(' ');
      b.rows.forEach((r, k) => place(h('div', { class: 'bk-tr' + (k ? '' : ' th keep'), style: `grid-template-columns:${tpl}` }, r.map((c) => h('span', { html: c })))));
    }
  });
  const contents = (num) => {
    head = '';
    place(h('h2', { class: 'bk-toc-title' }, text.contents));
    for (const c of outline.filter((x) => x.listed)) {
      if (c.part) place(h('div', { class: 'bk-toc-part keep' }, c.no)); // the appendix gets a heading, not a number
      place(h('div', { class: 'bk-toc-ch keep', 'data-goto': num(c.anchor) },
        h('span', { class: 'no' }, c.part ? '' : c.no), h('span', { class: 't' }, c.title), h('span', { class: 'lead' }), h('span', { class: 'pg' }, num(c.anchor))));
      if (c.sections.length) {
        placeText(c.sections.map((x, k) => `<a data-goto="${num(x.anchor)}">${esc(x.title)}&nbsp;<span class="pg">${num(x.anchor)}</span></a>${k < c.sections.length - 1 ? ' ·' : ''}`), 'bk-toc-secs');
      }
    }
    newPage('text');
  };

  // title page, preface, contents (first with room for the page numbers, then filled in), chapters, appendix, index
  pages.push({ kind: 'title', head: '', html: '' });
  flow(preface);
  newPage('toc');
  const tocStart = pages.length + 1;
  contents(() => '000');
  const tocPages = pages.length - tocStart + 1;
  flow(main);
  flow(eco);
  const add = columns();
  let vol = '';
  for (const [eco1, eco2, name, line, n] of FAMILIES) {
    if (eco1[0] !== vol) { vol = eco1[0]; add(h('div', { class: 'bk-letter keep' }, vol)); }
    add(h('div', { class: 'bk-entry' }, h('span', { class: 'eco' }, eco1 === eco2 ? eco1 : `${eco1}-${eco2}`), ' ', h('b', {}, name),
      h('span', { class: 'sub' }, [line && localMoves(line, text.pieces), text.lines.replace('{n}', n)].filter(Boolean).join(' · '))));
  }
  // the index: its terms in the language's alphabetical order, under their initial letters
  newPage('index');
  head = text.index;
  place(h('h2', { class: 'bk-toc-title', 'data-anchor': 'index' }, text.index));
  const addTerm = columns(), initial = (s) => s.normalize('NFD').replace(/[̀-ͯ]/g, '')[0].toUpperCase();
  let letter = '';
  for (const term of [...terms.keys()].sort((a, b) => a.localeCompare(b, lang))) {
    if (initial(term) !== letter) { letter = initial(term); addTerm(h('div', { class: 'bk-letter keep' }, letter)); }
    addTerm(h('div', { class: 'bk-term' }, term, ' ', terms.get(term).map((n, k) => [k ? ', ' : '', h('a', { 'data-goto': n }, n)])));
  }
  newPage();
  // the contents again with the real page numbers; never longer than with the placeholders, a page shorter at most
  const tail = pages.splice(tocStart - 1);
  kind = 'toc';
  contents((a) => String(anchors[a]));
  while (pages.length - tocStart + 1 < tocPages) pages.push({ kind: 'toc', head: '', html: '' });
  pages.push(...tail.slice(tocPages));
  host.remove();
  return { lang, pages, toc: tocStart, index: anchors.index, title: TITLES[lang], subtitle: text.subtitle, ragged };
}

// ---------- the open book ----------
const reducedMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

class BookView {
  constructor(doc, text, lang, cb) {
    this.doc = doc; this.cb = cb; this.lang = lang;
    this.last = Math.floor(doc.pages.length / 2);
    this.cur = Math.min(lastSpread[lang] ?? 0, this.last);
    this.busy = false;
    this.left = h('div', { class: 'bk-side left' });
    this.right = h('div', { class: 'bk-side right' });
    this.spread = h('div', { class: 'bk-spread', onclick: (e) => this.click(e) }, this.left, this.right);
    const stage = this.stage = h('div', { class: 'bk-stage' },
      h('div', { class: 'bk-cover' }), h('div', { class: 'bk-block' }), this.spread,
      h('button', { class: 'bk-ribbon', onclick: () => this.goPage(doc.toc), 'aria-label': t('bookContents'), title: t('bookContents') }, h('span', {}, t('bookContents'))));
    const btn = (cls, label, fn, html) => h('button', { class: cls, onclick: fn, 'aria-label': label, title: label, html });
    this.prevBtn = btn('hud-btn', t('bookPrev'), () => this.flip(this.cur - 1), '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M16 6l-8 6 8 6z"/></svg>');
    this.nextBtn = btn('hud-btn', t('bookNext'), () => this.flip(this.cur + 1), '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M8 6l8 6-8 6z"/></svg>');
    this.pos = h('span', { class: 'bk-pos' });
    const link = (label, fn) => h('button', { class: 'link', onclick: fn }, label);
    this.el = h('div', { class: 'book' + (doc.ragged ? ' ragged' : ''), lang, role: 'dialog', 'aria-modal': 'true', 'aria-label': doc.title, tabindex: '-1' }, stage,
      h('div', { class: 'bk-bar' }, this.prevBtn, this.pos, this.nextBtn,
        link(t('bookContents'), () => this.goPage(doc.toc)), link(t('bookIndex'), () => this.goPage(doc.index)), link(t('close'), () => this.close())));
    this.onKey = (e) => this.key(e);
    this.onResize = () => this.fit();
    let lastWheel = 0;
    this.el.addEventListener('wheel', (e) => {
      e.preventDefault();
      if (e.timeStamp - lastWheel > 350 && Math.abs(e.deltaY) > 2) { lastWheel = e.timeStamp; this.flip(this.cur + Math.sign(e.deltaY)); }
    }, { passive: false });
    window.addEventListener('keydown', this.onKey, true);
    window.addEventListener('resize', this.onResize);
    this.focus = document.activeElement;
    (document.getElementById('ui') ?? document.body).append(this.el);
    this.fit();
    this.render();
    this.el.focus({ preventScroll: true });
    requestAnimationFrame(() => this.el.classList.add('open'));
  }

  fit() {
    const s = Math.min((innerWidth - 40) / 1140, (innerHeight - 96) / 800, 1.7);
    this.stage.style.setProperty('--s', s.toFixed(4));
  }

  page(n, side) {
    const p = this.doc.pages[n - 1];
    if (!p) return h('div', { class: `bk-page ${side} endpaper` });
    if (p.kind === 'title') {
      return h('div', { class: `bk-page ${side} title` }, h('div', { class: 'bk-titlepage' },
        h('div', { class: 'crest', 'aria-hidden': 'true', html: '<svg viewBox="0 0 100 100"><use href="#bk-bK"/></svg>' }),
        h('h1', {}, this.doc.title), h('div', { class: 'rule' }), h('p', { class: 'sub' }, this.doc.subtitle), h('p', { class: 'imprint' }, 'Marble Chess')));
    }
    return h('div', { class: `bk-page ${side} ${p.kind}` },
      p.head && h('div', { class: 'bk-head' }, side === 'left' ? this.doc.title : p.head),
      h('div', { class: 'bk-body', html: p.html }),
      h('div', { class: 'bk-foot' }, n));
  }

  render() {
    const s = this.cur;
    this.left.replaceChildren(this.page(2 * s, 'left'));
    this.right.replaceChildren(this.page(2 * s + 1, 'right'));
    this.bar();
  }

  bar() {
    const s = this.cur, n = this.doc.pages.length;
    this.pos.textContent = s === 0 ? this.doc.title : 2 * s + 1 > n ? t('bookPage', { a: 2 * s, n }) : t('bookPages', { a: 2 * s, b: 2 * s + 1, n });
    this.prevBtn.disabled = s === 0;
    this.nextBtn.disabled = s === this.last;
  }

  click(e) {
    const go = e.target.closest('[data-goto]');
    if (go) return this.goPage(+go.dataset.goto);
    if (e.target.closest('.bk-side.left')) this.flip(this.cur - 1);
    else if (e.target.closest('.bk-side.right')) this.flip(this.cur + 1);
  }

  goPage(n) { this.flip(Math.floor(n / 2)); }

  // The page turns over the spine; a longer jump riffles through a few leaves of the pages on the way.
  flip(to) {
    to = Math.max(0, Math.min(this.last, to));
    if (this.busy || to === this.cur) return;
    const from = this.cur, fwd = to > from, n = Math.min(4, Math.abs(to - from));
    this.cur = lastSpread[this.lang] = to;
    this.bar();
    this.cb.onTurn?.();
    if (reducedMotion()) return this.render();
    this.busy = true;
    const L = (s) => this.page(2 * s, 'left'), R = (s) => this.page(2 * s + 1, 'right');
    const at = (i) => from + Math.round(((to - from) * i) / n); // leaf i turns from spread at(i) to at(i + 1)
    (fwd ? this.right : this.left).replaceChildren(fwd ? R(to) : L(to));
    const dur = n > 1 ? 560 : 760;
    for (let i = 0; i < n; i++) {
      const a = at(i), b = at(i + 1), lastLeaf = i === n - 1;
      const leaf = h('div', { class: `bk-leaf ${fwd ? 'fwd' : 'back'}`, style: `--dur:${dur}ms;--delay:${i * 110}ms;--z:${n - i}px` },
        h('div', { class: 'bk-face front' }, fwd ? R(a) : L(a)),
        h('div', { class: 'bk-face back' }, fwd ? L(b) : R(b)));
      leaf.addEventListener('animationend', (e) => {
        if (e.target !== leaf) return;
        (fwd ? this.left : this.right).replaceChildren(fwd ? L(b) : R(b));
        leaf.remove();
        if (lastLeaf) { this.busy = false; this.render(); }
      });
      this.spread.append(leaf);
    }
  }

  key(e) {
    if (e.key === 'F11') return;
    e.stopPropagation();
    const k = e.key;
    if (k === 'Escape') this.close();
    else if (k === 'ArrowRight' || k === 'ArrowDown' || k === 'PageDown' || k === ' ') this.flip(this.cur + 1);
    else if (k === 'ArrowLeft' || k === 'ArrowUp' || k === 'PageUp') this.flip(this.cur - 1);
    else if (k === 'Home') this.goPage(this.doc.toc);
    else if (k === 'End') this.goPage(this.doc.index);
    else if (k === 'Tab') return; // the buttons stay reachable
    else return;
    e.preventDefault();
  }

  close() {
    if (this.closed) return;
    this.closed = true;
    window.removeEventListener('keydown', this.onKey, true);
    window.removeEventListener('resize', this.onResize);
    this.el.classList.remove('open');
    setTimeout(() => this.el.remove(), reducedMotion() ? 0 : 320);
    this.focus?.focus?.({ preventScroll: true });
    this.cb.onClose?.();
  }
}
