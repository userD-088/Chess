// Training: the positions of the player's own analysed games where they made a mistake or a blunder, to find a
// better move there. Against the computer or online only the player's moves count; with two players at one board, both sides'.
import { review, materialAfter } from './engine/analysis.js';
import { Position, WHITE, mFlags, mPromo, F_CAPTURE, F_EP } from './engine/chess.js';

// [{ id: game, ply: the move that went wrong (the puzzle is the position before it), white, kind, key, fen, stars,
// sign }], oldest game first, so a worksheet keeps its puzzles as new games come in. The books' quiz tasks (storage.js
// loadQuiz) join them from the day they were first read, with their solutions (sol), question (ask) and book (from).
export function puzzles(entries, quiz = {}) {
  const list = [];
  for (const e of entries) {
    if (e.trashed || !['ai', 'pvp', 'online'].includes(e.mode) || !e.analysis?.acc) continue; // a complete review only
    const { evals, best } = e.analysis, wf = e.startFen.split(' ')[1] !== 'b', pos = new Position(e.startFen);
    if (pos.variant) continue; // right there may be wrong in chess
    review(evals, best, e.moves, e.startFen).judgements.forEach((j, ply) => {
      const white = (ply % 2 === 0) === wf;
      if ((j === 'mistake' || j === 'blunder') && best[ply] && (e.mode === 'pvp' || white === (e.human === WHITE))) {
        list.push({
          id: e.id, ply, white, kind: j, key: `${e.id}:${ply}`, created: e.created,
          fen: pos.fen(), stars: difficulty(pos, best[ply], white ? evals[ply] : -evals[ply]), sign: resultSign(evals[ply]),
        });
      }
      pos.make(pos.moveFromUci(e.moves[ply]));
    });
  }
  for (const [key, q] of Object.entries(quiz)) {
    const pos = new Position(q.fen);
    list.push({ id: null, ply: 0, white: q.fen.split(' ')[1] === 'w', kind: 'quiz', key, created: q.at, fen: q.fen, sol: q.sol, ask: q.ask, from: q.from, stars: difficulty(pos, q.sol[0], 500), sign: '' });
  }
  return list.sort((a, b) => a.created - b.created || a.ply - b.ply);
}

// 1 to 3 stars, by what the right move looks like: taking what hangs is easy, a sacrifice or a quiet move that wins is
// hard. cp: the evaluation for the side to move.
// shortcut: read off the right move alone, not from how many other moves would also do; count those with a search
// if the stars feel off.
export function difficulty(pos, uci, cp) {
  const m = pos.moveFromUci(uci);
  if (!m) return 2;
  const gain = materialAfter(pos, m), takes = mFlags(m) & (F_CAPTURE | F_EP) || mPromo(m);
  if (takes && gain >= 1) return 1;
  if (gain <= -2) return 3;
  if (takes || cp < 300) return 2;
  pos.make(m);
  const check = pos.inCheck();
  pos.unmake();
  return check ? 2 : 3;
}

// the evaluation with the best move as the sign a chess book prints: +− white wins, ± white is better, = level, and
// the same for black
export const resultSign = (cp) => (cp >= 300 ? '+−' : cp >= 100 ? '±' : cp > -100 ? '=' : cp > -300 ? '∓' : '−+');

// The tries written on the training sheet: a line (an array of { id, j, san, struck, ok }) to each try at the puzzle.
// `cur` is the try on the board now (its moves from the puzzle on, or [] when the board is elsewhere): moves no longer
// on the board are crossed out (the solving one, ok, never is), new ones are added, a new first move starts a line.
export function logTries(tries, cur) {
  let line = tries.at(-1);
  const live = line ? line.filter((e) => !e.struck) : [];
  let k = 0;
  while (k < live.length && k < cur.length && live[k].san === cur[k]) k++;
  for (const e of live.slice(k)) if (!e.ok) e.struck = true;
  if (cur.length <= k) return;
  if (!line || (k === 0 && line.length)) tries.push((line = []));
  for (let j = k; j < cur.length; j++) line.push({ id: `${tries.length - 1}:${line.length}`, j, san: cur[j], struck: false });
}
