// Opening families for the book's appendix: for each family in openings.json (the name before ':'), its ECO range, the
// number of named lines, and the usual move order to its root position.
// A layered breadth-first search through the table's positions (at most two plies outside the table in a row) finds the
// shortest move orders. Of the positions one ply before, each position keeps as its parent the one with the largest ECO
// code not above its own: ECO numbers its lines along the usual move order, so a transposition (1.c4 Nf6 2.d4, A15)
// loses against the usual order (1.d4 Nf6 2.c4, A45). Reads the table as JSON; runs only our own engine.
// With a third file it also writes every named line with its moves, [eco, name, SAN moves], for the lexicon's list.
// usage: node scripts/opening-families.mjs public/openings.json src/book/families.json src/book/lines.json  (takes about ten minutes)
import fs from 'node:fs';
import { Position, START_FEN } from '../src/engine/chess.js';
const [src, out, linesOut] = process.argv.slice(2);
const table = JSON.parse(fs.readFileSync(src, 'utf8'));
const key = (pos) => pos.fen().split(' ', 3).join(' ');
const ecoNum = (eco) => (eco.charCodeAt(0) - 65) * 100 + +eco.slice(1);
const better = (cand, cur, own) => { // is parent ECO `cand` a better fit than `cur` for a position with ECO `own`?
  const ok = (e) => e <= own;
  if (ok(cand) !== ok(cur)) return ok(cand);
  return ok(cand) ? cand > cur : cand < cur;
};
const nodes = new Map(); // key -> { fen, eco, gap, parent, san }
const pos = new Position(START_FEN);
const k0 = key(pos);
nodes.set(k0, { fen: START_FEN, eco: 0, gap: 0, parent: null, san: null });
let level = [k0];
for (let depth = 0; depth < 20 && level.length; depth++) {
  const next = new Map();
  for (const pk of level) {
    const node = nodes.get(pk);
    pos.setFen(node.fen);
    const legal = pos.legalMoves();
    for (const m of legal) {
      const san = pos.san(m, legal);
      pos.make(m);
      const k = key(pos), row = table[k], gap = row ? 0 : node.gap + 1;
      if (!nodes.has(k) && gap <= 2) {
        const own = row ? ecoNum(row[0]) : null, old = next.get(k);
        if (!old) next.set(k, { fen: pos.fen(), eco: own ?? node.eco, gap, parent: pk, san });
        else if (own == null ? node.eco > old.eco : better(node.eco, nodes.get(old.parent).eco, own)) Object.assign(old, { parent: pk, san, ...(own == null && { eco: node.eco }) });
      }
      pos.unmake();
    }
  }
  for (const [k, n] of next) nodes.set(k, n);
  level = [...next.keys()];
}
const pathOf = (k) => { const p = []; for (let n = nodes.get(k); n.parent; n = nodes.get(n.parent)) p.unshift(n.san); return p; };
const fams = new Map();
for (const [k, [eco, name]] of Object.entries(table)) {
  const fam = name.split(':')[0], f = fams.get(fam) ?? { ecos: [], n: 0, roots: [] };
  f.ecos.push(eco); f.n++;
  if (nodes.has(k)) f.roots.push({ exact: name === fam, path: pathOf(k), eco });
  fams.set(fam, f);
}
// ECO puts the Grünfeld (D80) under 1.d4 d5, but it is reached by 1.d4 Nf6 2.c4 g6 3.Nc3 d5 (through E61): the one
// family whose usual order the rule above misses
const OVERRIDE = { 'Grünfeld Defense': 'd2d4 g8f6 c2c4 g7g6 b1c3 d7d5' };
const sans = (ucis) => { const p = new Position(START_FEN); return ucis.split(' ').map((u) => { const m = p.moveFromUci(u), s = p.san(m); p.make(m); return s; }); };
const line = (path) => path.map((s, i) => (i % 2 ? s : `${i / 2 + 1}.${s}`)).join(' ');
const rows = [...fams].map(([name, f]) => {
  f.ecos.sort();
  const root = f.roots.sort((a, b) => b.exact - a.exact || a.path.length - b.path.length || a.eco.localeCompare(b.eco))[0];
  const path = OVERRIDE[name] ? sans(OVERRIDE[name]) : root?.path;
  return [f.ecos[0], f.ecos.at(-1), name, path ? line(path) : '', f.n];
}).sort((a, b) => a[0].localeCompare(b[0]) || a[2].localeCompare(b[2]));
fs.writeFileSync(out, JSON.stringify(rows));
console.log(rows.length, 'families;', rows.filter((r) => !r[3]).length, 'without a line;', [...nodes.keys()].filter((k) => k in table).length, 'table positions reached');
if (linesOut) {
  const lines = Object.entries(table).filter(([k]) => nodes.has(k)).map(([k, [eco, name]]) => [eco, name, pathOf(k).join(' ')]);
  // shortcut: 84 lines this walk cannot reach (found by a proof-game search, kept only where natural) live only in the old
  // file and are carried over; port that search here before regenerating from a new table
  const have = new Set(lines.map(([eco, name]) => eco + name));
  if (fs.existsSync(linesOut)) lines.push(...JSON.parse(fs.readFileSync(linesOut, 'utf8')).filter(([eco, name]) => !have.has(eco + name)));
  fs.writeFileSync(linesOut, JSON.stringify(lines));
  console.log(lines.length, 'lines;', Object.keys(table).length - lines.length, 'without moves:', Object.entries(table).filter(([k]) => !nodes.has(k)).map(([, r]) => r.join(' ')).slice(0, 20));
}
