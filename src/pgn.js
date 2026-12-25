// Games from PGN text (one or many): the tags, then the moves in SAN, each checked against the legal moves.
// Comments, variations, NAGs and move numbers are skipped. A game that goes wrong (an impossible move, a bad start
// position, an unknown variant) comes back with an error and no moves.
import { Position, START_FEN, fenProblem, findUci, toUci, mFrom, mTo, mFlags, mPromo, sqName, F_CASTLE, WHITE } from './engine/chess.js';

export const PGN_MAX_GAMES = 300;
const MAX_PLIES = 1200;
// lichess and chess.com name these; anything else (Crazyhouse, Atomic, …) has rules this board does not know
const KNOWN = /^(|standard|chess960|fischerandom|fischer random|from position|freestyle)$/i;
const GOAL = [[/^king of the hill$/i, ' hill'], [/^(three|3)[- ]?checks?$/i, ' 3check']]; // our name for them, a field of the FEN

const TOKEN = /\[\s*([A-Za-z0-9_]+)\s+"((?:[^"\\]|\\.)*)"\s*\]|\{[^}]*\}?|;[^\n]*|^%[^\n]*|\(|\)|\$\d+|(1-0|0-1|1\/2-1\/2|½-½|\*)(?![\w-])|\d+[.…]+|[^\s{}()[\];$]+/gm;
const SAN = /^([PNBRQK])?([a-h])?([1-8])?x?([a-h][1-8])(?:=?([NBRQnbrq]))?$/;
const RESULT = { '1-0': '1-0', '0-1': '0-1', '1/2-1/2': '1/2-1/2', '½-½': '1/2-1/2' };

// The legal move a SAN text names (any amount of disambiguation, "x" or "=" left out, 0-0 for O-O), or null.
export function sanMove(pos, text, legal = pos.legalMoves()) {
  const s = text.replace(/[+#!?]+$/, '').replace(/^0-0(-0)?$/, (m) => m.replace(/0/g, 'O'));
  if (s === 'O-O' || s === 'O-O-O') {
    const list = legal.filter((m) => mFlags(m) & F_CASTLE && (mTo(m) > mFrom(m)) === (s === 'O-O'));
    return list.length === 1 ? list[0] : null;
  }
  const p = SAN.exec(s);
  if (!p) return null;
  const type = 'PNBRQK'.indexOf(p[1] || 'P') + 1, promo = p[5] ? 'PNBRQK'.indexOf(p[5].toUpperCase()) + 1 : 0;
  const list = legal.filter((m) => {
    const from = sqName(mFrom(m));
    return !(mFlags(m) & F_CASTLE) && (pos.board[mFrom(m)] & 7) === type && sqName(mTo(m)) === p[4] && mPromo(m) === promo &&
      (!p[2] || from[0] === p[2]) && (!p[3] || from[1] === p[3]);
  });
  return list.length === 1 ? list[0] : null;
}

// The move a player typed: in the notation of their language (letters: its king, queen, rook, bishop and knight), in the
// English one where the letter is not one of theirs, or from square to square. null: there is no such move.
export function typedMove(pos, text, letters) {
  const legal = pos.legalMoves(), s = text.replace(/\s/g, ''), uci = s.toLowerCase().replace('-', '');
  if (/^([a-h][1-8]){2}[qrbn]?$/.test(uci)) return findUci(legal, uci) ?? findUci(legal, uci + 'q');
  const own = letters.map((l, i) => [l, 'KQRBN'[i]]).sort((a, b) => b[0].length - a[0].length); // Russian: Кр before К
  const letter = (x) => own.find(([l]) => x.startsWith(l));
  const typed = /^[a-h]/.test(s) ? s : s[0]?.toUpperCase() + s.slice(1); // "sf3" is "Sf3", but "bxc3" is the pawn
  const l = letter(typed), san = (l ? l[1] + typed.slice(l[0].length) : typed).replace(/^[o0](-?[o0]){1,2}$/i, (x) => (x.replace(/-/g, '').length > 2 ? 'O-O-O' : 'O-O'));
  return sanMove(pos, san.replace(/([18])=?([^\d=+#]+)([+#]?)$/, (_, r, p, end) => `${r}=${letter(p.toUpperCase())?.[1] ?? p}${end}`), legal);
}

// { games: [{ tags, fen, ucis, result ('1-0' | '0-1' | '1/2-1/2' | null), error: null | { key, move } }], more }
// more: the text holds further games past PGN_MAX_GAMES.
export function parsePgn(text) {
  const games = [];
  let g, depth, pos, more = false;
  const begin = () => { g = { tags: {}, fen: START_FEN, ucis: [], result: null, error: null, ended: false, moved: false }; pos = null; depth = 0; };
  const end = () => { if (g.moved || g.ended || Object.keys(g.tags).length) games.push(g); };
  const next = () => { end(); begin(); more = games.length >= PGN_MAX_GAMES; };
  const fail = (key, move = '') => { g.error = { key, move }; g.ucis = []; };
  begin();
  for (const m of String(text).replace(/^﻿/, '').replace(/\r\n?/g, '\n').matchAll(TOKEN)) {
    const tok = m[0];
    if (m[1] !== undefined) { // a tag: after moves or a result it starts the next game
      if (g.moved || g.ended) { next(); if (more) break; }
      g.tags[m[1]] = m[2].replace(/\\(.)/g, '$1');
      continue;
    }
    if (tok === '(') { depth++; continue; }
    if (tok === ')') { depth = Math.max(0, depth - 1); continue; }
    if (depth || '{;%$'.includes(tok[0]) || /^\d+[.…]+$/.test(tok)) continue;
    if (m[3] !== undefined) { g.result = RESULT[tok] ?? null; g.ended = true; continue; }
    if (/^([!?]+|e\.p\.)$/.test(tok)) continue; // a lone annotation, "e.p." after an en-passant capture
    if (g.ended) { next(); if (more) break; } // moves after a result without tags in between: the next game
    g.moved = true;
    if (g.error) continue;
    if (!pos) {
      const goal = GOAL.find(([name]) => name.test(g.tags.Variant || ''))?.[1] ?? '';
      if (!goal && !KNOWN.test(g.tags.Variant || '')) { fail('pgnVariant', g.tags.Variant); continue; }
      if (g.tags.FEN) {
        if (fenProblem(g.tags.FEN)) { fail('pgnFen'); continue; }
        g.fen = new Position(g.tags.FEN.trim()).fen();
      }
      g.fen += goal;
      pos = new Position(g.fen);
    }
    const mv = sanMove(pos, tok);
    if (!mv) { fail('pgnMove', `${pos.fullmove}${pos.side === WHITE ? '.' : '…'} ${tok}`); continue; }
    if (g.ucis.length >= MAX_PLIES) { fail('pgnLong'); continue; }
    g.ucis.push(toUci(mv));
    pos.make(mv);
  }
  if (!more) end();
  for (const x of games) {
    if (!x.ended) x.result = RESULT[x.tags.Result] ?? null; // the Result tag stands in for a missing result token
    if (!x.error && !x.ucis.length) x.error = { key: 'pgnEmpty', move: '' };
    delete x.ended; delete x.moved;
  }
  return { games, more };
}
