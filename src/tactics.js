// Tactics puzzles: a collection picked from the Lichess puzzle database (public/puzzles.csv, made by scripts/puzzles.py),
// and the player's puzzle rating. In a puzzle the first move is the opponent's, then the player finds theirs.
let loading = null;
export const loadTactics = () => (loading ??= fetch('./puzzles.csv').then((r) => r.text()).then(parseTactics).catch(() => { loading = null; return []; }));

export const parseTactics = (text) => text.trim().split('\n').map((line) => {
  const [id, fen, moves, rating] = line.split(',');
  return { id, fen: fen + ' 0 1', ucis: moves.split(' '), rating: +rating };
});

// The puzzle of a day ('2026-12-25'): the same for everyone, neither among the easiest nor the hardest.
export function dailyPuzzle(list, day) {
  const middle = list.filter((p) => p.rating >= 1000 && p.rating < 1900);
  return middle[(Math.floor(Date.parse(day) / 864e5) * 761) % middle.length]; // 761 is prime: no puzzle comes twice before all have come
}

// One not seen yet that is about as hard as the player is strong (after all have been seen, any such).
export function nextPuzzle(list, rating, seen) {
  const fresh = list.filter((p) => !seen.includes(p.id));
  const near = (fresh.length ? fresh : [...list]).sort((a, b) => Math.abs(a.rating - rating) - Math.abs(b.rating - rating)).slice(0, 40);
  return near[Math.floor(Math.random() * near.length)];
}

// The rating after a puzzle (solved at the first try, or not), as Elo has it for a game: in big steps at first, to find
// the player's level, then in small ones. n: the puzzles before this one.
export function ratePuzzle(rating, n, puzzle, solved) {
  const expected = 1 / (1 + 10 ** ((puzzle - rating) / 400)), k = n < 10 ? 80 : n < 40 ? 40 : 20;
  return Math.max(100, Math.round(rating + k * ((solved ? 1 : 0) - expected)));
}
