// The books in the library (three/library.js). Each one's text (src/book/en.js, de.js, and a file per book in the other
// languages: src/book/fr/ …) is a light markup, see parse(). Pages are laid out once per book and language at a fixed size, so they
// only scale with the camera and the page numbers never change. A BookView is the open book's two pages: they turn
// like paper, the contents and the index link to their pages, and the ribbon keeps the place for next time.
import { h } from './ui.js';
import { esc, words, parse, diagram, defs, playedGame, citedLine, nobreak, boardPos } from './book/markup.js';
import { Position, START_FEN, toUci } from './engine/chess.js';
import { sanMove } from './pgn.js';
import { t, getLang } from './i18n.js';
import { loadReading, saveReading } from './storage.js';
import FAMILIES from './book/families.json';
import { BOOKS } from './book/shelf.js';
import { openingOf, loadOpenings } from './openings.js';

export { BOOKS };

const TEXTS = {
  en: () => import('./book/en.js'), de: () => import('./book/de.js'), fr: () => import('./book/fr.js'), es: () => import('./book/es.js'),
  it: () => import('./book/it.js'), pt: () => import('./book/pt.js'), pl: () => import('./book/pl.js'), tr: () => import('./book/tr.js'),
  ru: () => import('./book/ru.js'), nl: () => import('./book/nl.js'),
};
const bookLang = () => (TEXTS[getLang()] ? getLang() : 'en');
const loaded = {};
const texts = async (lang = bookLang()) => (loaded[lang] ??= (await TEXTS[lang]()).default);
// each book's title and subtitle in the language it is read in (spines, covers, the shelf's bar, the book on the table)
export async function bookInfo() {
  const lang = bookLang(), x = await texts(lang);
  return Object.fromEntries(BOOKS.map((b) => [b.id, { title: x.books[b.id].title, subtitle: x.books[b.id].subtitle, lang }]));
}
const FONTS = ['500 18px "Cormorant Garamond"', 'italic 500 18px "Cormorant Garamond"', '600 18px "Cormorant Garamond"', '400 13px Jost', '500 13px Jost'];
const cache = {};

// The book `id` laid out (once) and opened where its ribbon lies. cb: { onTurn, onChange, onPlay, onReplay, onOpening,
// records, onQuizSeen, onQuiz, onBookPage }
export async function openBook(id, cb = {}) {
  const lang = bookLang(), all = await texts(lang), spec = BOOKS.find((b) => b.id === id);
  if (!document.getElementById('bk-defs')) document.body.insertAdjacentHTML('beforeend', defs());
  cache[`${id}:${lang}`] ??= await layout({ ...all, ...all.books[id], glyph: spec.glyph, register: spec.register ? await everyTerm(all, lang) : null }, lang);
  return new BookView(cache[`${id}:${lang}`], spec, lang, cb);
}

// The register's entries: every term of the other books with its pages in each, [[term, [{ book, title, pages, main }]]]
// (laying them all out once, which the first look into the register waits for).
async function everyTerm(all, lang) {
  const map = new Map();
  for (const b of BOOKS.filter((x) => !x.register)) {
    const doc = (cache[`${b.id}:${lang}`] ??= await layout({ ...all, ...all.books[b.id], glyph: b.glyph }, lang));
    for (const [term, pages] of doc.refs) map.set(term, [...(map.get(term) ?? []), { book: b.id, title: all.books[b.id].short, pages, main: doc.terms.get(term) ?? [] }]);
  }
  return [...map];
}

// Every index term the books declare in this language (their headings' {…}): the words looked for in each book's text.
const declared = {};
const termsOf = (all, lang) => (declared[lang] ??= [...new Set(Object.values(all.books)
  .flatMap((b) => [...parse(b.preface ?? ''), ...parse(b.text ?? '')]).flatMap((x) => x.terms ?? []))]);
// A term where it stands in a page's text: at a word's start, with at most three letters more (plurals, cases).
const termRe = (term) => new RegExp(`(?<![\\p{L}\\p{N}])${fold(term).replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\p{L}{0,3}(?![\\p{L}\\p{N}])`, 'u');
const MENTIONS = 10; // pages at most for a term in a book's index, its main ones first

// Where a book explains what the analysis found in a move (the texts' motifs: the book and its index term):
// { book, title, page, lang }, or null. Lays that book out once, as the register does.
export async function motifPage(kind) {
  const lang = bookLang(), all = await texts(lang), [id, term] = all.motifs?.[kind] ?? [], spec = BOOKS.find((b) => b.id === id);
  if (!spec) return null;
  const doc = (cache[`${id}:${lang}`] ??= await layout({ ...all, ...all.books[id], glyph: spec.glyph }, lang));
  const page = doc.terms.get(term)?.[0];
  return page ? { book: id, title: all.books[id].title, page, lang, term } : null;
}

// Where the lexicon explains an opening (a name as openingOf gives it): the page that cites it with its moves, else one
// of its family, else its line in the appendix, else its family there. { book, title, page, lang } or null.
export async function openingPage(name) {
  const lang = bookLang(), all = await texts(lang), id = 'openings', spec = BOOKS.find((b) => b.id === id);
  const doc = (cache[`${id}:${lang}`] ??= await layout({ ...all, ...all.books[id], glyph: spec.glyph }, lang));
  await loadOpenings();
  doc.cites ??= doc.pages.flatMap((p, i) => [...p.html.matchAll(/data-line="([^"]+)"/g)].map((m) => [i + 1, openingOf(START_FEN, m[1].split(' '))?.name ?? '']));
  const fam = name.split(':')[0], line = esc(name).replaceAll('"', '&quot;');
  const page = doc.cites.find(([, n]) => n === name)?.[0] ?? doc.cites.find(([, n]) => n.split(':')[0] === fam)?.[0]
    ?? (doc.pages.findIndex((p) => p.html.includes(`data-name="${line}"`)) + 1 || doc.terms.get(fam)?.[0]);
  return page ? { book: id, title: all.books[id].title, page, lang } : null;
}

// The page of a book's nth heading, counted through (the same in every language): { book, title, page, lang }.
export async function headingPage(id, n) {
  const lang = bookLang(), all = await texts(lang), spec = BOOKS.find((b) => b.id === id);
  const doc = (cache[`${id}:${lang}`] ??= await layout({ ...all, ...all.books[id], glyph: spec.glyph }, lang));
  return { book: id, title: all.books[id].title, page: doc.heads[n], lang };
}

// Every page of the books (the register aside) where `q` stands, in shelf order: [{ book, title, lang, page, head, before,
// hit, after }] (laying them all out once, as the register does). Case and accents do not matter.
export async function searchBooks(q) {
  const lang = bookLang(), all = await texts(lang), needle = fold(q.trim()), hits = [];
  if (needle.length < 2) return hits;
  for (const b of BOOKS.filter((x) => !x.register)) {
    const doc = (cache[`${b.id}:${lang}`] ??= await layout({ ...all, ...all.books[b.id], glyph: b.glyph }, lang));
    doc.pages.forEach((p, i) => {
      if (p.kind !== 'text') return;
      p.plain ??= plain(p.html);
      p.folded ??= fold(p.plain);
      const at = p.folded.indexOf(needle);
      if (at < 0) return;
      const from = Math.max(0, p.plain.lastIndexOf(' ', Math.max(0, at - 45)) + 1), to = p.plain.indexOf(' ', at + needle.length + 70);
      hits.push({ book: b.id, title: all.books[b.id].short, lang, page: i + 1, head: p.head, before: (from ? '…' : '') + p.plain.slice(from, at),
        hit: p.plain.slice(at, at + needle.length), after: to < 0 ? p.plain.slice(at + needle.length) : p.plain.slice(at + needle.length, to) + ' …' });
    });
  }
  return hits;
}
// one letter for one letter (so the places match the page's text): lower case, without accents
const fold = (s) => s.replace(/[^\x00-\x7f]/g, (c) => c.normalize('NFD')[0]).toLowerCase();
// a page's words without its diagrams, blocks apart by a space
const plain = (html) => {
  const el = document.createElement('div');
  el.innerHTML = html.replace(/<svg[\s\S]*?<\/svg>/g, ' ').replace(/<\/(p|div|h\d|li|figcaption|td|th)>/g, ' $&');
  return el.textContent.replace(/\u2060/g, '').replace(/\s+/g, ' ').trim();
};

// ---------- layout ----------
const ROMAN = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII'];
const localMoves = (line, pieces) => nobreak(line.replace(/[KQRBN]/g, (c) => pieces.split(' ')['KQRBN'.indexOf(c)]));
const ucisOf = (sans) => { const p = new Position(START_FEN); return sans.map((san) => { const m = sanMove(p, san); p.make(m); return toUci(m); }); };
// a line's moves from where it leaves `root` (or all of them when it never passes there), numbered: 3…Nd4 4.c3
const movesFrom = (root, sans) => {
  const from = root.every((m, i) => sans[i] === m) ? root.length : 0;
  return sans.slice(from).map((m, k) => { const i = from + k, no = (i >> 1) + 1; return i % 2 ? (k ? m : `${no}…${m}`) : `${no}.${m}`; }).join(' ');
};

// Electron ships no hyphenation dictionaries (Chrome downloads them), and justified lines without hyphens gape:
// where a long word does not break, the book is set ragged right.
const PROBE = {
  de: 'Eröffnungsgrundsätze', en: 'extraordinarily', fr: 'extraordinairement', es: 'extraordinariamente', it: 'straordinariamente',
  pt: 'extraordinariamente', pl: 'nieprawdopodobieństwo', tr: 'olağanüstülükler', ru: 'достопримечательность', nl: 'onwaarschijnlijkheid',
};
function hyphenates(lang) {
  const el = h('div', { lang, style: 'position:fixed;visibility:hidden;width:5em;hyphens:auto;-webkit-hyphens:auto' }, PROBE[lang]);
  document.body.append(el);
  const ok = el.scrollWidth <= el.clientWidth;
  el.remove();
  return ok;
}

async function layout(text, lang) {
  await Promise.all(FONTS.map((f) => document.fonts.load(f).catch(() => {})));
  await new Promise((r) => requestAnimationFrame(() => setTimeout(r))); // the note that something loads (UI.busy) is drawn first
  const ragged = !hyphenates(lang);
  // the outline first: the contents need it before any page exists
  // the opening lexicon ends with all the openings Marble Chess knows
  // (its five volumes are the appendix's sections)
  const vols = [...new Set(FAMILIES.map((f) => f[0][0]))];
  const preface = parse(text.preface ?? ''), main = parse(text.text);
  const eco = text.ecoTitle ? parse(`# ${text.ecoTitle}\n\n${text.ecoIntro.replace('{n}', FAMILIES.length)}${vols.map((v) => `\n\n## ${text.volume} ${v}`).join('')}`) : [];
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
  // many short blocks in a row (the lexicon's lines): one layout per page tells how many fit
  const placeAll = (els) => {
    let i = 0;
    while (i < els.length) {
      const start = i;
      body.append(...els.slice(i));
      while (i < els.length && els[i].offsetTop + els[i].offsetHeight <= body.clientHeight + 0.5) i++;
      if (i === els.length) return;
      els.slice(i).forEach((el) => el.remove());
      if (i === start) breakPage(); else newPage(); // not one fitted: the heading over them goes along
    }
  };
  // two columns of short entries (the index): down the left column, then the right, then on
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
  const figure = (b, small) => h('figure', { class: 'bk-fig' + (small ? ' small' : ''), html: diagram(b), 'data-pos': !!boardPos(b.pos) && b.pos, title: !!boardPos(b.pos) && text.board },
    h('figcaption', {}, h('span', { class: 'no' }, `${text.diagram} ${++figNo}`), b.caption && [' · ', h('span', { html: words(b.caption).join(' ') })]),
    b.sol && h('a', { class: 'bk-solve', 'data-quiz': b.pos, 'data-sol': b.sol.join(' '), 'data-ask': b.caption }, `▸ ${text.solve}`));
  const flow = (blocks) => blocks.forEach((b, i) => {
    if (b.type === 'h1') {
      newPage('text');
      head = b.text;
      place(h('div', { class: 'bk-chapter keep', 'data-anchor': b.chapter.anchor, 'data-terms': b.terms.join(';') || false },
        b.chapter.no && h('div', { class: 'no' }, b.chapter.no), h('h2', {}, b.text), h('div', { class: 'orn', 'aria-hidden': 'true' }, '❦')));
    } else if (b.type === 'h2') place(h('h3', { class: 'keep', 'data-anchor': b.anchor, 'data-terms': b.terms.join(';') || false }, b.text));
    else if (b.type === 'p') {
      placeText(b.words, (blocks[i - 1]?.type === 'p' ? '' : 'first') + (b.words.at(-1).endsWith(':') ? ' keep' : '')); // a lead-in stays with what it introduces
      // under an opening cited with its moves: the player's own games with it and a game to start from it (BookView.fill)
      const cite = citedLine(b.src, text.pieces);
      if (cite) place(h('div', { class: 'bk-mine', 'data-line': cite.ucis.join(' ') }));
    }
    else if (b.type === 'ul') b.items.forEach((it) => place(h('ul', {}, h('li', { html: it }))));
    else if (b.type === 'note') place(h('aside', { class: 'bk-note', html: b.words.join(' ') }));
    else if (b.type === 'board') place(figure(b));
    else if (b.type === 'moves') {
      // a game's moves, as a chess book prints them between the notes; its result where it ends
      const g = playedGame(b.game), ws = [];
      for (let i = b.from; i < b.to; i++) {
        const no = (i >> 1) + 1, san = esc(localMoves(g.sans[i], text.pieces));
        ws.push(i % 2 ? (i === b.from ? `${no}…${san}` : san) : `${no}.${san}`);
      }
      if (b.to === g.ucis.length) ws.push(nobreak(g.result));
      placeText(ws, 'bk-moves');
    } else if (b.type === 'act') {
      place(h('p', { class: 'bk-act' }, h('a', { [`data-${b.act}`]: b.arg }, `▸ ${text[b.act]}`)));
    }
    else if (b.type === 'boards') place(h('div', { class: 'bk-figs' }, b.list.map((x) => figure(x, true))));
    else if (b.type === 'table') {
      const cols = b.rows[0].map((_, c) => Math.min(24, Math.max(3, ...b.rows.map((r) => (r[c] ?? '').replace(/<[^>]+>/g, '').length))));
      const tpl = cols.map((w) => `minmax(0,${w}fr)`).join(' ');
      b.rows.forEach((r, k) => place(h('div', { class: 'bk-tr' + (k ? '' : ' th keep'), style: `grid-template-columns:${tpl}` }, r.map((c) => h('span', { html: c })))));
    }
  });
  // the contents: each chapter, under it each section on a line of its own; the register lists its letters instead
  const contents = (num) => {
    head = '';
    place(h('h2', { class: 'bk-toc-title' }, text.contents));
    if (text.register) {
      place(h('div', { class: 'bk-toc-letters' }, indexKeys().letters.map((L) =>
        h('div', { class: 'bk-toc-ch', 'data-goto': num(`L${L}`) }, h('span', { class: 't' }, L), h('span', { class: 'lead' }), h('span', { class: 'pg' }, num(`L${L}`))))));
      return newPage('text');
    }
    // a chapter stays on one page with its sections where it can; the index, unnumbered at the end, with the last one
    const blocks = [];
    for (const c of outline.filter((x) => x.listed)) {
      const lines = [
        c.part && h('div', { class: 'bk-toc-part keep' }, c.no), // the appendix gets a heading, not a number
        h('div', { class: 'bk-toc-ch' + (c.sections.length ? ' keep' : ''), 'data-goto': num(c.anchor) },
          h('span', { class: 'no' }, c.part ? '' : c.no), h('span', { class: 't' }, c.title), h('span', { class: 'lead' }), h('span', { class: 'pg' }, num(c.anchor))),
        ...c.sections.map((x) => h('div', { class: 'bk-toc-sec', 'data-goto': num(x.anchor) },
          h('span', { class: 't' }, x.title), h('span', { class: 'lead' }), h('span', { class: 'pg' }, num(x.anchor)))),
      ].filter(Boolean);
      if (!c.no && !c.sections.length && blocks.length) blocks.at(-1).push(...lines); else blocks.push(lines);
    }
    for (const lines of blocks) {
      const box = h('div', {}, lines);
      place(box);
      if (over()) { box.remove(); lines.forEach(place); } // longer than a page: line by line
    }
    newPage('text');
  };
  // the index's terms in the language's alphabetical order, with their initial letters (the register's: known at once,
  // so its contents can list the letters; a book's once its pages are laid out)
  const initial = (s) => s.normalize('NFD').replace(/[̀-ͯ]/g, '')[0].toUpperCase();
  let keys = null;
  const indexKeys = () => {
    if (keys) return keys;
    const entries = new Map(text.register ?? [...refs].map(([term, pages]) => [term, [{ pages, main: terms.get(term) ?? [] }]]));
    const see = new Map(Object.entries(text.aliases ?? {}).map(([w, to]) => [w, to.split(';').map((x) => x.trim()).filter((x) => entries.has(x))]).filter(([, to]) => to.length));
    for (const w of see.keys()) if (!entries.has(w)) entries.set(w, []);
    const sorted = [...entries.keys()].sort((a, b) => a.localeCompare(b, lang));
    return (keys = { entries, see, sorted, letters: [...new Set(sorted.map(initial))] });
  };

  // title page, preface, contents (first with room for the page numbers, then filled in), chapters, appendix, index
  pages.push({ kind: 'title', head: '', html: '' });
  flow(preface);
  newPage('toc');
  const tocStart = pages.length + 1;
  contents(() => '000');
  const tocPages = pages.length - tocStart + 1;
  flow(main);
  newPage();
  // every term of the books where it stands in this one's text (the appendix aside), unless it stands nearly everywhere
  const refs = new Map([...terms].map(([term, list]) => [term, [...list]]));
  if (!text.register) {
    const texts = pages.map((p, i) => (p.kind === 'text' && i >= tocStart - 1 ? fold(plain(p.html)) : ''));
    const most = Math.max(5, 0.3 * texts.filter(Boolean).length);
    for (const term of termsOf(text, lang)) {
      if (fold(term).length < 3) continue;
      const re = termRe(term), at = [];
      texts.forEach((x, i) => { if (x && re.test(x)) at.push(i + 1); });
      if (!at.length || at.length > most) continue;
      const main = terms.get(term) ?? [];
      refs.set(term, [...new Set([...main, ...at.filter((n) => !main.includes(n)).slice(0, Math.max(0, MENTIONS - main.length))])].sort((a, b) => a - b));
    }
  }
  if (eco.length) {
    // every family with the board of its root position, under it each named line with its moves from there on
    const heads = eco.filter((b) => b.type === 'h2'), lines = new Map();
    flow(eco.filter((b) => b.type !== 'h2'));
    for (const row of (await import('./book/lines.json')).default) {
      const fam = row[1].split(':')[0];
      lines.set(fam, [...(lines.get(fam) ?? []), row]);
    }
    let vol = '';
    for (const [eco1, eco2, name, line, n] of FAMILIES) {
      if (eco1[0] !== vol) { vol = eco1[0]; flow([heads.shift()]); }
      const root = line ? line.replace(/\d+\./g, '').split(' ') : [];
      const own = (lines.get(name) ?? []).map(([e, nm, sans]) => [e, nm === name ? '' : nm.slice(name.length + 2), sans ? sans.split(' ') : []])
        .filter(([, nm, sans]) => nm || sans.length > root.length) // the root itself is the heading
        .sort((a, b) => a[0].localeCompare(b[0]) || a[2].join(' ').localeCompare(b[2].join(' ')));
      const rootPos = ucisOf(root).join(' ') || START_FEN;
      place(h('div', { class: 'bk-fam' + (own.length ? ' keep' : ''), 'data-terms': name }, // a heading stays with its first line
        h('div', { html: diagram({ pos: rootPos }), 'data-pos': rootPos, 'data-name': name, title: text.board }),
        h('div', {}, h('span', { class: 'eco' }, eco1 === eco2 ? eco1 : `${eco1}–${eco2}`), h('b', {}, name),
          line && h('span', { class: 'mv' }, localMoves(line, text.pieces)), h('span', { class: 'n' }, text.lines.replace('{n}', n)))));
      placeAll(own.map(([e, nm, sans]) => h('div', { class: 'bk-var', 'data-sans': sans.join(' '), 'data-name': nm ? `${name}: ${nm}` : name, title: text.peek },
        h('span', { class: 'eco' }, e), nm, ' ', h('span', { class: 'mv' }, localMoves(movesFrom(root, sans), text.pieces)))));
    }
    newPage();
    for (const [term, list] of terms) refs.set(term, [...new Set([...(refs.get(term) ?? []), ...list])].sort((a, b) => a - b)); // the families' pages
  }
  // the index: its terms (the register's: every book's, each with the book) in the language's alphabetical order, under
  // their initial letters; a word that is no term points to the terms it is under ("see"), a term to related ones ("see also")
  newPage('index');
  head = text.index;
  place(h('h2', { class: 'bk-toc-title', 'data-anchor': 'index' }, text.index));
  const addTerm = columns(), { entries, see, sorted } = indexKeys();
  let letter = '';
  for (const term of sorted) {
    if (initial(term) !== letter) { letter = initial(term); addTerm(h('div', { class: 'bk-letter keep', 'data-anchor': `L${letter}` }, letter)); }
    const list = entries.get(term), to = see.get(term);
    // the pages where a term is explained stand out from those where it is only mentioned
    addTerm(h('div', { class: 'bk-term' }, term, ' ',
      list.map((r, i) => [i ? ' · ' : '', r.title && [h('span', { class: 'bk-in' }, r.title), ' '],
        r.pages.map((n, k) => [k ? ', ' : '', h('a', { 'data-goto': n, 'data-book': r.book, class: r.main.includes(n) ? 'main' : null }, n)])]),
      // in a book a reference leads to the page; in the register the term is listed right there
      to && [list.length ? ' · ' : '', h('i', {}, list.length ? text.seeAlso : text.see), ' ', to.map((x, k) => [k ? '; ' : '', text.register ? x : h('a', { class: 'bk-see', 'data-goto': entries.get(x)[0].main[0] ?? entries.get(x)[0].pages[0] }, x)])]));
  }
  newPage();
  // the contents again with the real page numbers; never longer than with the placeholders, a page shorter at most
  const tail = pages.splice(tocStart - 1);
  kind = 'toc';
  contents((a) => String(anchors[a]));
  while (pages.length - tocStart + 1 < tocPages) pages.push({ kind: 'toc', head: '', html: '' });
  pages.push(...tail.slice(tocPages));
  host.remove();
  return { lang, pages, toc: tocStart, index: anchors.index, title: text.title, subtitle: text.subtitle, glyph: text.glyph, ragged, mine: text.mine, board: text.board, terms, refs,
    heads: main.filter((b) => b.type === 'h1' || b.type === 'h2').map((b) => anchors[(b.chapter ?? b).anchor]) };
}

// ---------- the open book ----------
const reducedMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

// The two open pages (`el`, laid on the book in the library). The bar beside them reads status().
class BookView {
  constructor(doc, spec, lang, cb) {
    this.doc = doc; this.cb = cb; this.id = spec.id; this.mark = `${spec.id}:${lang}`; // where the ribbon is kept
    this.last = Math.floor(doc.pages.length / 2);
    this.cur = Math.min(loadReading()[this.mark] ?? 0, this.last);
    this.busy = false;
    this.left = h('div', { class: 'bk-side left' });
    this.right = h('div', { class: 'bk-side right' });
    // the ribbon lies in the fold where the reading stopped
    // the endpapers take the cover's colour
    const hex = (c) => '#' + c.toString(16).padStart(6, '0'), dark = (c) => hex(((c >> 16 & 255) * 0.6) << 16 | ((c >> 8 & 255) * 0.6) << 8 | (c & 255) * 0.6);
    this.el = h('div', { class: 'bk-spread' + (doc.ragged ? ' ragged' : ''), lang, style: `--ep1:${hex(spec.color)};--ep2:${dark(spec.color)}`, onclick: (e) => this.click(e) },
      this.left, this.right, h('div', { class: 'bk-band', 'aria-hidden': 'true' }));
    this.render();
  }

  page(n, side) {
    const p = this.doc.pages[n - 1];
    if (!p) return h('div', { class: `bk-page ${side} endpaper` });
    if (p.kind === 'title') {
      return h('div', { class: `bk-page ${side} title` }, h('div', { class: 'bk-titlepage' },
        h('div', { class: 'crest', 'aria-hidden': 'true', html: `<svg viewBox="0 0 100 100"><use href="#bk-b${this.doc.glyph}"/></svg>` }),
        h('h1', {}, this.doc.title), h('div', { class: 'rule' }), h('p', { class: 'sub' }, this.doc.subtitle), h('p', { class: 'imprint' }, 'Marble Chess')));
    }
    const el = h('div', { class: `bk-page ${side} ${p.kind}` },
      p.head && h('div', { class: 'bk-head' }, side === 'left' ? this.doc.title : p.head),
      h('div', { class: 'bk-body', html: p.html }),
      h('div', { class: 'bk-foot' }, n));
    this.fill(el);
    return el;
  }

  // An opening's line: how the player has fared with it (their games as they are now), and links to play it.
  fill(el) {
    const m = this.doc.mine;
    for (const box of el.querySelectorAll('.bk-mine')) {
      this.records ??= this.cb.records?.() ?? (() => ({ n: 0 }));
      const line = box.dataset.line, r = this.records(line.split(' '));
      const as = (color) => h('a', { 'data-start': line, 'data-color': color, title: m.playHint }, m[color]);
      // the opening trainer at once: it shows the line's moves, then asks them, and keeps it in the repertoire for the
      // training (✓: in it, a click on the tick takes it out); a side with no move in the line has nothing to learn
      this.rep ??= this.cb.repertoire?.() ?? new Set();
      const learn = (color) => [this.rep.has(`${color}:${line}`) && [h('a', { 'data-rep': line, 'data-color': color, class: 'on', title: m.drop }, '✓'), ' '],
        h('a', { 'data-drill': line, 'data-color': color, title: m.learnHint }, m[color])];
      const sides = ['white', 'black'].filter((c, i) => line.split(' ').length > i);
      box.replaceChildren(h('span', {}, r.n ? m.games.replace('{n}', r.n).replace('{p}', r.score) : m.none),
        h('span', {}, h('span', {}, `${m.play} `, as('white'), ' · ', as('black')), this.cb.onDrill && h('span', {}, `${m.learn} `, sides.map((c, i) => [i ? ' · ' : '', learn(c)]))));
    }
  }

  render() {
    const s = this.cur;
    this.left.replaceChildren(this.page(2 * s, 'left'));
    this.right.replaceChildren(this.page(2 * s + 1, 'right'));
    this.seen(s);
    const quiz = this.quiz();
    if (quiz.length) this.cb.onQuizSeen?.(quiz); // a quiz once open on the table goes into training
  }

  // A word the library's search found on page n, marked there until the book turns on (not when it runs across a tag).
  find(n, word) {
    const body = (n % 2 ? this.right : this.left).querySelector('.bk-body'), needle = fold(word);
    if (!body) return;
    const walk = document.createTreeWalker(body, NodeFilter.SHOW_TEXT, { acceptNode: (x) => (x.parentElement.closest('svg') ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT) });
    for (let x = walk.nextNode(); x; x = walk.nextNode()) {
      const at = fold(x.data).indexOf(needle);
      if (at < 0) continue;
      const r = document.createRange();
      r.setStart(x, at);
      r.setEnd(x, at + needle.length);
      r.surroundContents(h('mark', { class: 'bk-found' }));
      return;
    }
  }

  // Every spread once open on the table: the book is read through, a certificate in the statistics (stats.js).
  seen(s) {
    const r = loadReading(), seen = r.seen?.[this.mark] ?? [];
    if (seen.includes(s)) return;
    seen.push(s);
    const read = seen.length > this.last && !r.read?.[this.id] ? { ...r.read, [this.id]: Date.now() } : r.read;
    saveReading({ ...r, seen: { ...r.seen, [this.mark]: seen }, read });
  }

  // the quiz tasks on the open pages: { fen, sol, ask, from (the book) }
  quiz() {
    return [...this.el.querySelectorAll('.bk-side [data-quiz]')].map((a) => ({ fen: a.dataset.quiz, sol: a.dataset.sol.split(' '), ask: a.dataset.ask, from: this.doc.title }));
  }

  // what the bar shows: where the book is open, and whether it can turn on
  status() {
    const s = this.cur, n = this.doc.pages.length;
    return {
      title: this.doc.title, first: s === 0, last: s === this.last,
      pos: s === 0 ? this.doc.title : 2 * s + 1 > n ? t('bookPage', { a: 2 * s, n }) : t('bookPages', { a: 2 * s, b: 2 * s + 1, n }),
    };
  }

  click(e) {
    const quiz = e.target.closest('[data-quiz]'), all = quiz && this.quiz(), i = all ? all.findIndex((x) => x.fen === quiz.dataset.quiz) : -1;
    if (quiz) return i >= 0 && this.cb.onQuiz?.(all, i); // not on a leaf turning over
    const rep = e.target.closest('[data-rep]'); // out of the repertoire, the boxes then show it
    if (rep) return this.cb.onRepertoire?.(rep.dataset.rep.split(' '), rep.dataset.color).then(() => { this.rep = null; this.fill(this.el); });
    const drill = e.target.closest('[data-drill]');
    if (drill) return this.cb.onDrill?.(drill.dataset.drill.split(' '), drill.dataset.color);
    const act = e.target.closest('[data-play], [data-replay], [data-start]');
    if (act?.dataset.start) return this.cb.onOpening?.(act.dataset.start.split(' '), act.dataset.color);
    if (act) return act.dataset.play ? this.cb.onPlay?.(act.dataset.play) : this.cb.onReplay?.(act.dataset.replay);
    const board = e.target.closest('[data-pos]'); // a diagram (or a line's), to the board
    if (board) return this.cb.onBoard?.(boardPos(board.dataset.pos), board.dataset.name);
    const line = e.target.closest('[data-sans]');
    if (line) return this.peek(line);
    if (e.target.closest('.bk-peek')) return;
    const go = e.target.closest('[data-goto]');
    if (go?.dataset.book) return this.cb.onBookPage?.(go.dataset.book, +go.dataset.goto); // from the register into a book
    if (go) return this.goPage(+go.dataset.goto);
    if (e.target.closest('.bk-side.left')) this.flip(this.cur - 1);
    else if (e.target.closest('.bk-side.right')) this.flip(this.cur + 1);
  }

  // A line of the lexicon's appendix: its board over the page beside it (under the line, or over it near the foot),
  // until it is clicked again or another one is.
  peek(line) {
    const open = this.el.querySelector('.bk-peek');
    open?.remove();
    if (open?.dataset.sans === line.dataset.sans) return;
    const body = line.closest('.bk-body'), pos = ucisOf(line.dataset.sans.split(' ')).join(' ');
    let y = 0;
    for (let n = line; n && n !== body; n = n.offsetParent) y += n.offsetTop;
    const card = h('div', { class: 'bk-peek', 'data-sans': line.dataset.sans },
      h('div', { class: 'bk-peek-name' }, line.dataset.name),
      h('div', { html: diagram({ pos }) }),
      h('a', { class: 'bk-solve', 'data-pos': pos, 'data-name': line.dataset.name }, `▸ ${this.doc.board}`));
    body.append(card);
    const below = y + line.offsetHeight + 4, fits = below + card.offsetHeight <= body.clientHeight;
    card.style.top = `${fits ? below : Math.max(0, y - card.offsetHeight - 4)}px`;
  }

  goPage(n) { this.flip(Math.floor(n / 2)); }
  contents() { this.goPage(this.doc.toc); }
  index() { this.goPage(this.doc.index); }

  // The page turns over the spine; a longer jump riffles through a few leaves of the pages on the way.
  flip(to) {
    to = Math.max(0, Math.min(this.last, to));
    if (this.busy || to === this.cur) return;
    const from = this.cur, fwd = to > from, n = Math.min(4, Math.abs(to - from));
    this.cur = to;
    saveReading({ ...loadReading(), [this.mark]: to });
    this.cb.onChange?.();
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
      this.el.append(leaf);
    }
  }

  // Page keys; true when the key was the book's.
  key(e) {
    const k = e.key;
    if (k === 'ArrowRight' || k === 'ArrowDown' || k === 'PageDown' || k === ' ') this.flip(this.cur + 1);
    else if (k === 'ArrowLeft' || k === 'ArrowUp' || k === 'PageUp') this.flip(this.cur - 1);
    else if (k === 'Home') this.contents();
    else if (k === 'End') this.index();
    else return false;
    return true;
  }
}
