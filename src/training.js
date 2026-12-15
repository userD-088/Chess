// Training: the positions of the player's own analysed games where they made a mistake or a blunder, to find a
// better move there. Against the computer only the player's moves count; with two players at one board, both sides'.
import { review } from './engine/analysis.js';
import { WHITE } from './engine/chess.js';

// [{ id: game, ply: the move that went wrong (the puzzle is the position before it), white, kind, key }], newest first
export function puzzles(entries) {
  const list = [];
  for (const e of entries) {
    if (e.trashed || !(e.mode === 'ai' || e.mode === 'pvp') || !e.analysis?.acc) continue; // a complete review only
    const { evals, best } = e.analysis, wf = e.startFen.split(' ')[1] !== 'b';
    review(evals, best, e.moves, e.startFen).judgements.forEach((j, ply) => {
      const white = (ply % 2 === 0) === wf;
      if ((j === 'mistake' || j === 'blunder') && best[ply] && (e.mode === 'pvp' || white === (e.human === WHITE))) {
        list.push({ id: e.id, ply, white, kind: j, key: `${e.id}:${ply}`, created: e.created });
      }
    });
  }
  return list.sort((a, b) => b.created - a.created || a.ply - b.ply);
}
