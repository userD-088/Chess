// The library's books in English, also read in every language without its own. Markup: see parse() in markup.js. The ECO
// codes are checked by test/engine.test.js.
export default {
  contents: 'Contents',
  index: 'Index',
  appendix: 'Appendix',
  diagram: 'Diagram',
  lines: 'Variations: {n}',
  pieces: 'KQRBN',
  play: 'Play it out against the computer',
  replay: 'Replay it on the board',
  solve: 'Solve',
  mine: { games: 'Your games: {n} · {p}%', none: 'Not played yet', play: 'Play as', white: 'White', black: 'Black' },

  // the index's cross references: a word that is no term points to the terms it is under ("see"), a term to related ones
  // ("see also"); each target is a term of some book (test/engine.test.js)
  see: 'see', seeAlso: 'see also',
  aliases: {
    'mate': 'checkmate', 'clock': 'chess clock', 'isolani': 'isolated pawn', 'pinned piece': 'pin', 'queen sacrifice': 'sacrifice',
    'middlegame': 'tactics; strategy', 'mating patterns': 'basic mates; back-rank mate; smothered mate', 'Spanish Game': 'Ruy Lopez',
    'castling': 'castling kingside; castling queenside', 'repetition': 'threefold repetition', 'double attack': 'fork', 'king': 'king safety; king hunt',
    'queen': 'queen mate', 'rook': 'rook ending; rook mate', 'bishop': 'bishop pair; bad bishop; wrong bishop', 'knight': 'fork; outpost',
    'pawn': "passed pawn; doubled pawns; isolated pawn; backward pawn; rook's pawn", 'Luis Ramírez de Lucena': 'Lucena position',
    'Philidor': 'Philidor position', 'Ruy López de Segura': 'Ruy Lopez',
  },

  books: {
    rules: {
      title: 'The Rules of Chess',
      subtitle: 'A pocket guide',
      short: 'Rules',
      preface: `
# Preface

This booklet sums up the rules of chess on a few pages, as laid down by FIDE, the World Chess Federation. It is meant for looking things up quickly; *The Basics of Chess* explains them at length, with many examples.
`,
      text: `
# The Game {rules of chess}

## Board and Men {starting position}

@s rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR | | | The starting position.

Chess is played on a board of 64 light and dark squares, placed so that each player has a light square in the right-hand corner. Each player has 16 men: a king, a queen, two rooks, two bishops, two knights and eight pawns. At the start the queen stands on a square of her own colour.

## Taking Turns {move}

White moves first, then the players take turns. Each move moves exactly one man; only castling moves two. A player whose turn it is must move, even if every move does harm.

## The Aim {aim of the game}

The aim is to checkmate the opponent's king: it is attacked and has no way out. A game also ends when a player resigns, when a player runs out of time, or in a draw.

# How the Men Move {moves of the pieces}

| Man | Move |
| King | one square in any direction |
| Queen | any distance straight or diagonally |
| Rook | any distance straight |
| Bishop | any distance diagonally |
| Knight | two squares straight and one to the side |
| Pawn | one square forward, two on its first move |

Only the knight may jump over other men; all the others need a clear path. A man captures by moving onto the square of an enemy man, which leaves the board. The pawn captures differently from the way it moves: one square diagonally forward. You cannot capture your own men, nor the enemy king: it is checkmated instead.

# Special Moves

## Castling {castling}

@s 4k3/8/8/8/8/8/8/R3K2R | g1 c1 | | The king moves two squares, the rook jumps over it.

Once in a game the king and a rook move together: the king goes two squares towards the rook, and the rook moves to the square the king has crossed. This is allowed only if

- neither the king nor that rook has moved yet,
- there is nothing between them,
- the king is not in check and does not cross or land on an attacked square.

## En Passant {en passant}

When a pawn advances two squares from its starting square and lands right beside an enemy pawn, that pawn may capture it on the very next move as if it had advanced only one square.

## Promotion {promotion}

When a pawn reaches the last rank, it becomes a queen, a rook, a bishop or a knight of its own colour in the same move, whichever the player chooses.

# Check and Mate

## Check {check}

A king that is attacked is in check. The check must be answered at once: by moving the king, by capturing the attacker or by putting a man in between. No move may leave or put your own king in check.

## Checkmate {checkmate}

@s f2f3 e7e5 g2g4 d8h4 | | | Fool's mate: 1.f3 e5 2.g4 Qh4#.

If the check cannot be answered, the king is checkmated. The game is over, and the player who gave mate wins.

# Draws {draw; stalemate; repetition; fifty-move rule}

The game is drawn when

- the player to move has no legal move but is not in check (*stalemate*),
- both players agree to a draw,
- the same position arises for the third time with the same player to move,
- for fifty moves neither side has moved a pawn or captured anything,
- neither side can checkmate any more, for example king against king.

@s k7/8/1Q6/8/8/8/8/7K | | | Black to move is stalemated.

# The Clock {chess clock; time forfeit}

With a clock each player has a fixed amount of thinking time. After moving, a player presses the clock and the opponent's time runs. Whoever runs out of time first loses, unless the opponent could not possibly checkmate any more: then the game is drawn. With an *increment* a few seconds are added after every move.

# At the Board {touch-move}

- If you deliberately touch one of your own men, you must move it; if you touch an enemy man, you must capture it if you can. To straighten a man on its square, say so first: *j'adoube*.
- An illegal move is taken back. In a tournament it costs time, and a second one costs the game; Marble Chess only allows legal moves.
- Do not disturb your opponent, use no outside help, and shake hands before and after the game.
`,
    },
    basics: {
      title: 'The Basics of Chess',
      subtitle: 'Board · Pieces · Rules · Notation',
      short: 'Basics',
      preface: `
# Preface

This book explains chess from the ground up: the board and the pieces, the special moves, check, mate and draw, notation and how to behave at the tournament board. To look up a rule quickly, take the little rule booklet beside it; to learn more, take *Tactics and Strategy*.

To turn a page, click the right or the left page or use the arrow keys. The mouse wheel brings the book close and moves it back again. Clicking an entry in the contents or the index opens its page; Home goes to the contents, End to the index. The red ribbon keeps your place.
`,
      text: `
# The Game

Chess is a game for two players who move in turn. There is no luck in it: whoever plans better and calculates more precisely wins. That is exactly why it has fascinated people for well over a thousand years.

## Board and Squares {chessboard; square; file; rank; diagonal}

The game is played on a board of 64 squares, alternately light and dark. It is placed so that each player has a light square in the right-hand corner nearest to them. Hence the rule “light on the right”.

The vertical columns are called *files* and are lettered a to h; the horizontal rows are called *ranks* and are numbered 1 to 8, counted from White's side. So every square has a name of its own: e4 lies on the e-file and the fourth rank. Slanting lines of squares of the same color are called *diagonals*.

## The Starting Position {starting position}

@ rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR | | | The starting position. A light square lies in the bottom right-hand corner.

At the start, the white pieces stand on the first rank, with the eight white pawns in front of them on the second. Black sets up a mirror image on the eighth and seventh ranks. From the outside in come rook, knight and bishop, with queen and king in the middle. The queen stands on her own color: the white queen on the light square d1, the black queen on the dark square d8.

## The Aim {aim of the game; capture}

White moves first, then the players take turns, making exactly one move each time. No piece may move to a square occupied by a piece of its own side. If it moves to a square occupied by an enemy piece, that piece is *captured* and taken off the board.

The aim is to checkmate the enemy king: to attack it so that it can no longer escape the attack in any way. The king itself is never captured, because the game ends before that. A game can also be decided by resignation or by running out of time, or end undecided, in a *draw*.

# The Pieces {moves of the pieces}

Each piece has its own way of moving. Except for the knight, no piece can jump over others: its path ends in front of a piece of its own side or on an enemy piece, which it captures.

## The King {king}

@ 8/8/8/8/3K4/8/8/8 | c5 d5 e5 c4 e4 c3 d3 e3 | | The king on d4 reaches eight squares.

The king moves one square in any direction. But it may never move to a square attacked by an enemy piece, because it must not put itself in check. That is also why the two kings can never stand next to each other. Once per game it may castle together with a rook; the next chapter explains how.

## The Queen {queen}

@ 8/8/8/8/3Q4/8/8/8 | a4 b4 c4 e4 f4 g4 h4 d1 d2 d3 d5 d6 d7 d8 a1 b2 c3 e5 f6 g7 h8 a7 b6 c5 e3 f2 g1 | | The queen on d4 controls 27 squares.

The queen is the strongest piece. She moves any distance in a straight line (horizontally, vertically or diagonally) as long as the way is clear. Precisely because she can do so much, she should not come out too early: otherwise lesser pieces chase her around and gain time.

## The Rook {rook}

@ 8/8/8/8/3R4/8/8/8 | a4 b4 c4 e4 f4 g4 h4 d1 d2 d3 d5 d6 d7 d8 | | The rook on d4 reaches 14 squares.

The rook moves any distance horizontally or vertically. It shows its full strength on open files and on the seventh rank; in the endgame it is often the most important piece.

## The Bishop {bishop}

@ 8/8/8/8/3B4/8/8/8 | a1 b2 c3 e5 f6 g7 h8 a7 b6 c5 e3 f2 g1 | | The bishop on d4 reaches 13 squares, all of the same color.

The bishop moves any distance diagonally. It therefore always stays on the color it starts on: each player has a light-squared and a dark-squared bishop.

## The Knight {knight}

@ 8/8/8/8/3N4/8/8/8 | c6 e6 f5 f3 e2 c2 b3 b5 | | The knight on d4 reaches eight squares.

The knight moves in the shape of an L: two squares straight ahead and one to the side. It is the only piece that jumps over others, and with every move it changes the color of its square. On the edge it loses much of its power. As the saying goes, “a knight on the rim is dim”.

## The Pawn {pawn}

@ 8/8/3p1p2/4P3/8/8/3P4/8 | d3 d4 e6 d6 f6 | | The pawn on d2 can advance one or two squares; the pawn on e5 can move to e6 or capture on d6 or f6.

The pawn moves one square straight ahead, never back. From its starting square it may also advance two squares at once. But it captures differently from the way it moves: diagonally forward, onto one of the two neighboring squares. If a piece stands directly in front of it, it is blocked.

What happens when a pawn reaches the last rank, and how it captures in passing, is explained in the next chapter.

## The Value of the Pieces {piece values; material; exchange}

For trades, players reckon roughly in pawns:

| Piece | Value |
| Pawn | 1 |
| Knight | 3 |
| Bishop | 3 |
| Rook | 5 |
| Queen | 9 |
| King | priceless |

Winning a rook for a bishop or a knight is called winning *the exchange*. The numbers are only a guide: an active piece can be worth far more than a trapped one.

# Special Moves

Three rules complete the moves of the pieces: castling, capturing en passant and promotion.

## Castling {castling; castling kingside; castling queenside}

Once per game, king and rook may move together: the king moves two squares towards the rook, and the rook jumps to the square the king has just crossed. After *castling kingside* (O-O) the white king stands on g1 and the rook on f1; after *castling queenside* (O-O-O) the king stands on c1 and the rook on d1. The same goes for Black on the eighth rank.

@s 4k3/8/8/8/8/8/PPP2PPP/R4RK1 | g1 f1 | | After castling kingside.
@s 4k3/8/8/8/8/8/PPP2PPP/2KR3R | c1 d1 | | After castling queenside.

Castling is allowed only if

- neither the king nor the rook involved has moved yet,
- all squares between king and rook are empty,
- the king is not in check,
- the king does not cross or land on a square attacked by an enemy piece.

The rook, on the other hand, may be attacked, and when castling queenside it may also cross an attacked square. In Marble Chess you castle by moving the king two squares or straight onto the rook.

> In Chess960 the king and the rooks start on other squares. After castling, however, they stand exactly as in classical chess: the king on g1 and the rook on f1, or the king on c1 and the rook on d1.

## Capturing en Passant {en passant}

@ 4k3/8/8/3pP3/8/8/8/4K3 | d6 | e5d6 | Black has just played d7-d5. White can play exd6 e.p. and takes the pawn on d5 off the board.

If a pawn advances two squares from its starting square and lands right next to an enemy pawn, that pawn may capture it as if it had advanced only one square. This is allowed only on the very next move; after that the right expires. In notation, “e.p.” is often added, for the French *en passant*, “in passing”.

## Promotion {promotion; underpromotion}

@ 8/k3P3/8/8/8/8/8/4K3 | e8 | e7e8 | The pawn moves to e8 and becomes a queen: e8=Q.

When a pawn reaches the last rank, it is turned in the same move into a queen, rook, bishop or knight of its own color. The player chooses freely, whatever pieces are still on the board. Usually one picks a queen. An *underpromotion* to a knight or a rook can be needed to avoid stalemate or to win at once with check. In Marble Chess the four pieces to choose from float above the pawn.

# Check, Mate and Draw

## Check {check}

When a piece attacks the enemy king, the king is *in check*. The check must be met at once, in one of three ways:

- the king moves to a safe square,
- the checking piece is captured,
- a piece is put in between (this does not work against knights and pawns).

A move that leaves your own king in check, or puts it there, is not allowed.

## Checkmate {checkmate; Fool's Mate}

@ f2f3 e7e5 g2g4 d8h4 | | h4e1 | Fool's Mate: the queen on h4 mates the white king.

If a check cannot be met in any of these ways, the king is *checkmated* and the game is lost. The shortest possible mate is Fool's Mate, after only two moves: 1.f3 e5 2.g4 Qh4#.

## Stalemate {stalemate}

@ k7/8/1Q6/8/8/8/8/7K | | | Black is to move, is not in check and cannot move: stalemate.

If the player to move has no legal move but is not in check, it is *stalemate*. The game ends in a draw at once, even if the opponent was far ahead. So take care, above all with plenty of material in the endgame.

## Draws {draw; threefold repetition; fifty-move rule; insufficient material}

A game ends in a draw when

- both players agree to a draw,
- the player to move is stalemated,
- the same position arises for the third time with the same player to move (threefold repetition),
- neither side has moved a pawn or captured anything in its last fifty moves (fifty-move rule),
- neither side can checkmate any more, as with king against king, or king and bishop or knight against king (insufficient material).

In tournaments, a repetition or the fifty-move rule has to be claimed from the arbiter; Marble Chess spots these cases itself and ends the game.

## Running Out of Time {time forfeit; thinking time}

When playing with a clock, whoever runs out of time first loses. There is one exception: if the opponent can no longer mate by any series of moves with the pieces left, the game is drawn.

## A Little Quiz

Two positions to solve yourself. “Solve” sets the puzzle up on the board; after that it is in your training as well.

? 6k1/5ppp/8/8/8/8/5PPP/R5K1 w - - 0 1 | a1a8 | White mates in one.
? k7/2K5/8/1Q6/8/8/8/8 w - - 0 1 | b5a6 b5a5 b5a4 b5b7 b5b8 | White mates. Beware of stalemate!

# Notation {notation}

Notation lets you write games down, replay them and pass them on. Today *algebraic notation* is used everywhere.

## Pieces and Squares {algebraic notation}

A move is described by the piece and the square it goes to, such as Nf3: a knight moves to f3. Pieces are abbreviated with capital letters; pawn moves get no letter, so “e4” means a pawn moves to e4.

| Piece | English | German |
| King | K | K |
| Queen | Q | D |
| Rook | R | T |
| Bishop | B | L |
| Knight | N | S |

## The Signs {notation signs}

- **x** captures, as in Bxf7. A capturing pawn names its file: exd5
- **+** gives check, as in Qh5+
- **#** gives mate, as in Qxf7#
- **O-O** and **O-O-O** are castling kingside and queenside
- **e8=Q** promotes to a queen
- **e.p.** stands for en passant

If two pieces of the same kind can move to the same square, the file or rank the move starts from is added: Nbd2 means the knight on the b-file moves to d2; R1e2, the rook on the first rank moves to e2.

## Annotation Symbols {annotation symbols}

Commentators judge moves with punctuation marks:

| Symbol | Meaning |
| ! | good move |
| !! | brilliant move |
| ? | mistake |
| ?? | blunder |
| !? | interesting move |
| ?! | dubious move |

The analysis in Marble Chess marks inaccuracies with ?!, mistakes with ? and blunders with ??.

## Reading a Game {scoresheet; Scholar's Mate}

Moves are numbered in pairs, White's first, then Black's. A famous example is Scholar's Mate, which many beginners have fallen for:

1.e4 e5 2.Bc4 Nc6 3.Qh5 Nf6?? 4.Qxf7#

@ e2e4 e7e5 f1c4 b8c6 d1h5 g8f6 h5f7 | | | After 4.Qxf7# the king cannot take the queen, because the bishop on c4 protects her.

At the board, both players write the game down on a *scoresheet*, just as the pen in Marble Chess writes every move on the sheet beside the board.

## PGN and FEN {PGN; FEN}

On a computer, games are usually saved as *PGN* (Portable Game Notation): first header lines such as \`[White "Morphy"]\` and \`[Result "1-0"]\`, then the moves. A single position is described by *FEN* (Forsyth-Edwards Notation) in one line, for example the starting position:

\`rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1\`

In the Marble Chess archive you can import PGN games and copy any game as PGN; in the position editor you enter a FEN.

# At the Board

Anyone who plays in a club or a tournament comes across a few rules and customs that go beyond the moves of the pieces.

## Touch-Move {touch-move; j'adoube}

If it is your move and you deliberately touch one of your own pieces, you must move it; if you touch an enemy piece, you must capture it, if you can. A piece you have let go of stays where it is. If you only want to straighten a piece, say so first: “I adjust”, or in French, *j'adoube*.

## The Chess Clock {chess clock; increment; blitz; rapid}

In tournaments each player has their own thinking time. After your move you press the clock with the same hand, which starts your opponent's time. With an *increment*, such as “15+10”, extra seconds are added after every move. Games are divided into bullet (under three minutes), blitz (up to ten minutes), rapid (under an hour) and classical games, which can last several hours.

## Fair Play {etiquette; draw offer; resignation}

- Before and after the game, the players shake hands.
- During the game you do not talk to your opponent or disturb them.
- Aids such as books, notes or computers are forbidden.
- You offer a draw after making your move and before pressing the clock.
- To resign, say so or tip over your own king.
- An illegal move is taken back; in tournaments it costs time, and the second one loses the game.
`,
    },
    tactics: {
      title: 'Tactics and Strategy',
      subtitle: 'Motifs · Combinations · Plans',
      short: 'Tactics',
      preface: `
# Preface

Tactics is the art of seizing chances, strategy the art of making them. The first part of this book shows the tactical motifs, from the fork to the sacrifice, the second the principles of strategy: the centre, the king's safety, the pawn structure, the pieces and the plan. How to turn an advantage into a win in the endgame is the subject of *The Endgame Primer*.
`,
      text: `
# Tactics {tactics}

Most games are decided by tactics: short, forcing sequences that win material or give mate. You should know the following motifs and look out for them after every move your opponent makes.

## The Fork {fork; double attack}

@ r3k3/2N5/8/8/8/8/8/4K3 | | c7e8 c7a8 | The knight on c7 attacks king and rook at once. After the king moves, the rook falls.

One piece attacks two enemy pieces at once; the opponent can only save one of them. The knight fork is especially feared, but pawns, queens and kings fork too.

## The Pin {pin}

@ 4k3/8/2n5/1B6/8/8/8/4K3 | | b5e8 | The bishop on b5 pins the knight on c6 to the king.

A piece cannot move without exposing a more valuable piece behind it. If the king stands behind it, the pin is absolute: the pinned piece may not move at all.

## The Skewer {skewer}

@ 7q/8/8/4k3/8/8/1B6/4K3 | | b2h8 | After Bb2+ the king has to leave the diagonal, and the bishop takes the queen on h8.

The counterpart of the pin: the more valuable piece stands in front and has to move away, and the piece behind it is lost.

## Discovered Attack and Double Check {discovered attack; discovered check; double check}

@ 3qk3/8/8/8/4N3/8/8/4RK2 | | e4f6 e1e8 | Nf6+ is a double check: knight and rook give check at the same time, and the king has to move.

If a piece moves away and opens the line of another piece of its side, the result is a *discovered attack*: two threats with one move. If the piece that is uncovered attacks the king, it is a *discovered check*. If both pieces give check, it is a *double check*: only a king move helps against it.

## Deflection and Decoy {deflection; decoy; overloading}

A *deflection* lures a defender away from its task, for example with a sacrifice it has to accept. A *decoy* forces an enemy piece onto a bad square, often the king into a mating net. If a piece has to do two jobs at once, it is *overloaded* and can usually do only one of them.

## The Zwischenzug {zwischenzug; intermediate move}

Instead of playing the expected reply at once, such as taking back, you first slip in a stronger move: usually a check or a threat that the opponent has to answer. This *intermediate move* is known everywhere by its German name, the *Zwischenzug*. Players who look for one often find twists their opponent has missed.

## Typical Mating Patterns {back-rank mate; smothered mate}

@s 3R2k1/5ppp/8/8/8/8/8/6K1 | | | Back-rank mate: Rd8#
@s 6rk/5Npp/8/8/8/8/8/6K1 | | | Smothered mate: Nf7#

Some mating patterns come up again and again:

- *Back-rank mate*: the king is shut in behind its own pawns, and a rook or the queen mates on the back rank.
- *Smothered mate*: a knight mates a king that is hemmed in by its own pieces.

## The Sacrifice {sacrifice; combination; Opera Game}

@ e2e4 e7e5 g1f3 d7d6 d2d4 c8g4 d4e5 g4f3 d1f3 d6e5 f1c4 g8f6 f3b3 d8e7 b1c3 c7c6 c1g5 b7b5 c3b5 c6b5 c4b5 b8d7 e1c1 a8d8 d1d7 d8d7 h1d1 e7e6 b5d7 f6d7 b3b8 d7b8 d1d8 | | | The Opera Game ended with 16.Qb8+ Nxb8 17.Rd8#.

A *combination* joins several motifs, often with a *sacrifice*: you give up material on purpose to get more back or to give mate. The most famous example was played by Paul Morphy in 1858 in a box at the Paris Opera, against the Duke Karl of Brunswick and Count Isouard: after a queen sacrifice he mated with his last rook.

## A Little Quiz

Four positions decided by a motif from this chapter. Which one, the puzzle does not say.

? r2q3k/pp4pp/8/6N1/8/8/PP3PPP/R5K1 w - - 0 1 | g5f7 | White wins material.
? r5k1/pp4pp/8/3q4/8/1P6/P3BPPP/R5K1 w - - 0 1 | e2c4 | White wins material.
? 4q3/8/8/4k3/8/8/5PPP/R5K1 w - - 0 1 | a1e1 | White wins material.
? r6k/pp4pp/7N/3Q4/8/8/5PPP/6K1 w - - 0 1 | d5g8 | White mates in two.

# Strategy {strategy}

Strategy means having a plan. A saying attributed to Savielly Tartakower puts it like this: tactics is knowing what to do when there is something to do; strategy is knowing what to do when there is nothing to do.

## The Center {center; space advantage}

Whoever controls the center has more space and can bring their pieces to either wing faster. Pieces in the middle are more mobile: a knight on e5 reaches eight squares, one on a1 only two. More space also means the opponent finds it harder to regroup.

## King Safety {king safety}

In the opening and the middlegame, a king in the middle of the board is in danger. After castling, its pawns protect it. Don't push them without good reason, because every pawn move leaves holes through which enemy pieces can get in. Only in the endgame, once the queens are off, does the king become a strong, active piece.

## Pawn Structure {pawn structure; doubled pawns; isolated pawn; backward pawn; passed pawn}

@ 8/5ppp/3p4/P7/4P3/2P5/2P3PP/8 | a5 c2 c3 e4 | | White has a passed pawn on a5, doubled pawns on c2 and c3 and an isolated pawn on e4.

“Pawns are the soul of chess”, wrote François-André Danican Philidor in 1749. Because pawns cannot move back, a pawn structure lasts a long time and shapes the plans of both sides.

- *Doubled pawns* stand one behind the other on the same file and cannot protect each other.
- An *isolated pawn* has no pawns of its own side on the neighboring files; pieces have to protect it.
- A *backward pawn* has fallen behind its neighbors; the square in front of it often becomes a strong point for the opponent.
- A *passed pawn* has no enemy pawns ahead of it, neither on its own file nor on the files next to it. Passed pawns must be pushed!

## Good and Bad Bishops {bad bishop; bishop pair}

A bishop whose own pawns are fixed on its color is *bad*: it bites on granite. So put your pawns on the color your bishop does not control. The two bishops together, the *bishop pair*, are often stronger than bishop and knight in open positions.

## Knights and Outposts {outpost}

@ r4rk1/pp3ppp/3p4/3N4/4P3/8/PPP2PPP/R4RK1 | d5 | | The knight on d5 stands on an outpost: the pawn on e4 protects it, and no black pawn can drive it away.

Knights need firm footholds. An *outpost* is a square in the opponent's half that one of your pawns protects and that no enemy pawn can attack any more. That is the ideal place for a knight.

## Rooks and Open Files {open file; seventh rank}

Rooks need open files, that is, files without pawns. From there they often break into the seventh rank, where they attack pawns and shut the enemy king in on its back rank. Two rooks on the seventh rank often decide the game.

## Trades and Plans {trading pieces; plan}

Whoever has more material should trade pieces, but not pawns: the emptier the board, the more the advantage tells. Whoever is behind avoids trades and looks for complications. Every move should serve a plan: create a weakness and attack it, open a file, improve your pieces. The question “Which is my worst piece?” often leads to the best move.
`,
    },
    endgame: {
      title: 'The Endgame Primer',
      subtitle: 'Basic Mates · Pawns · Rooks',
      short: 'Endgame',
      preface: `
# Preface

The endgame shows what an advantage is worth. This primer explains the positions and rules every chess player should know: how to mate with a queen or a rook, when a pawn can run home on its own, what the opposition is about, and how to win or hold rook endings.

Under some diagrams you will find *Play it out against the computer*. It puts the position on the board, and you play it out against the strongest computer opponent, who defends stubbornly and attacks precisely. These practice games do not count in your statistics.
`,
      text: `
# The King in the Endgame {endgame}

Once the queens and most of the pieces are off, the endgame begins. Now other laws apply than in the middlegame:

- The king becomes a fighting piece. Bring it to the centre and to the pawns.
- Passed pawns must be pushed: a pawn that no enemy pawn can stop is often worth as much as a piece.
- The side with more material trades pieces, not pawns; the side with less trades pawns.
- Stalemate is the weaker side's last hope. When winning, keep an eye on the enemy king's flight squares.

# The Basic Mates {basic mates}

King and queen or king and rook always mate a lone king, but only on the edge of the board. The art lies in driving it there.

## Mate with the Queen {queen mate}

@ 8/8/8/4k3/8/8/8/3QK3 w - - 0 1 | | | White to move mates in at most ten moves.

The queen hems the king in: it stays a knight's move away from it and follows it, so that its cage shrinks with every move. Once the king is on the edge, your own king comes up until the queen can give mate, protected by the king or along the edge.

! play

@s 4k3/4Q3/4K3/8/8/8/8/8 | | | Mate on the edge.
@s k7/8/1Q6/8/8/8/8/K7 | | | Careful: Black to move is stalemated.

When the king has only one or two squares left, stalemate looms. Always leave it a move until your own king has arrived.

## Mate with the Rook {rook mate}

@ 8/8/8/4k3/8/8/8/R3K3 w - - 0 1 | | | White to move: the rook cuts off, the king pushes.

The rook alone can only cut the king off, not drive it back; that is the job of your own king. It stands opposite the enemy king with one square between them, and the rook gives check: the king must go back a rank. If it has no move just then, the rook makes a waiting move. On the edge, a check along the last rank is mate.

! play

@ R3k3/8/4K3/8/8/8/8/8 | | | Rook mate: the rook holds the eighth rank, the king the flight squares.

## Bishops and Knights {bishop pair; bishop and knight; two knights}

@s 7k/8/4BBK1/8/8/8/8/8 | | | Mate with two bishops.

Two bishops can also mate together with the king: side by side they form a wall that drives the king into a corner. Bishop and knight manage it too, but only in a corner of the bishop's colour and after up to 33 moves of precise work. Two knights alone cannot force mate, let alone a single bishop or knight.

# Pawn Endings {pawn ending}

With only kings and pawns left, a single tempo often decides. Two rules help with the counting.

## The Rule of the Square {rule of the square; passed pawn}

@ 8/8/8/5k2/P7/8/8/7K w - - 0 1 | a4 e4 e8 a8 | a4a8 | White to move: the king is outside the square, and the pawn runs through.

Can a king still catch a passed pawn? Picture a square with one side running from the pawn to its promotion square. If the king can step into this square on its move, it catches the pawn; otherwise the pawn queens. If the side with the pawn is to move, the king must already be inside. A pawn on its starting rank counts as one square further on, because of its double step.

In the diagram the square runs from a4 to e8. With Black to move, the king would step in with Ke5; with White to move it is too late.

! play

## The Opposition {opposition; key square}

@ 4k3/8/4K3/4P3/8/8/8/8 w - - 0 1 | d6 f6 | | White to move wins with Kd6 or Kf6.

When the kings face each other on a line with one square between them, the player who is not to move has the *opposition*: the other must step aside and let the enemy king pass.

With king and pawn against king, the side whose king gets in front of the pawn wins. The decisive squares, the *key squares*, lie two ranks in front of the pawn; once the pawn is on the fifth or sixth rank, the squares right in front of it count too. If the king reaches one of them, the game is won. In the diagram it already stands on one: after 1.Kd6 Kd8 2.e6 Ke8 3.e7 Kf7 4.Kd7 the pawn becomes a queen.

! play

## The Rook's Pawn {rook's pawn}

@ k7/8/K7/P7/8/8/8/8 | | | A draw: the black king does not leave the corner.

With a pawn on the a- or h-file these rules are no help: once the defending king reaches the corner in front of the pawn, it cannot be driven out without being stalemated. The ending is a draw.

## A Little Quiz

Two pawn endings in which exactly one move wins.

? 8/8/8/4k3/8/3K4/4P3/8 w - - 0 1 | d3e3 | White to play and win.
? 8/8/8/7k/8/1P6/8/7K w - - 0 1 | b3b4 | White to play and win.

# Rook Endings {rook ending}

Rook endings are the most common endings of all. Two positions are a must: one for winning, one for holding.

## The Lucena Position {Lucena position; building a bridge}

@ 1K1k4/1P6/8/8/8/8/r7/2R5 w - - 0 1 | | | White to move wins by building a bridge.

The white king stands in front of its pawn on the seventh rank, its rook cuts off the black king, and the black rook keeps the white king tied down with checks. White wins by building a *bridge*: 1.Rd1+ Ke7 2.Rd4! The rook goes to the fourth rank. Now the king steps out, and when the checks come from the side, the rook steps in between: 2…Ra1 3.Kc7 Rc1+ 4.Kb6 Rb1+ 5.Kc6 Rc1+ 6.Kb5 Rb1+ 7.Rb4.

! play

## The Philidor Position {Philidor position}

@ 3k4/8/r7/3PK3/8/8/8/7R b - - 0 1 | | | Black to move holds the draw.

The defending king stands in front of the pawn, its rook on the third rank as seen from the defender. There it keeps the white king out: as long as the pawn stays put, the rook waits on that rank. Once the pawn advances to the sixth rank, the rook goes all the way back at once and checks from behind, because now the white king finds no shelter from it. Here you play Black.

! play

## Rooks Belong Behind Passed Pawns {Tarrasch rule}

A rook behind a passed pawn grows stronger with every step the pawn takes, a rook in front of it ever weaker. This holds for your own passed pawns as for the opponent's; after the great teacher Siegbert Tarrasch it is called the *Tarrasch rule*. And an active rook that attacks and gives check is often worth a pawn in the endgame.

# Small Fortresses {fortress}

Sometimes the weaker side holds a draw despite less material, because the opponent can no longer break into its position. This is called a *fortress*.

## The Wrong Bishop {wrong bishop}

@ 7k/8/8/7P/2B5/8/8/6K1 | h8 | | The bishop does not control the promotion square h8: a draw.

With bishop and rook's pawn you only win if the bishop controls the promotion square. If it is of the other colour, the enemy king entrenches itself in the corner, and the game is drawn, even with several pawns on the same edge file.

## Not Enough to Mate {insufficient material}

King and knight or king and bishop cannot mate, and two knights cannot force mate either. Trading down into such an ending saves the game. When neither side can mate any more, Marble Chess ends the game by itself.
`,
    },
    openings: {
      title: 'The Opening Lexicon',
      subtitle: 'From A00 to E99',
      short: 'Openings',
      preface: `
# Preface

This lexicon presents the most important openings, from the open games to the flank openings, with their main ideas and typical move orders. The appendix lists every opening family Marble Chess knows, with its code from the *Encyclopaedia of Chess Openings*.
`,
      text: `
# Openings {opening}

The opening is the phase in which both sides bring their pieces into play. Its principles matter more than memorized move orders; whoever understands them will find their way even in unfamiliar positions.

## Principles {development; center}

- Occupy or control the center, the squares e4, d4, e5 and d5.
- Develop knights and bishops first, and move each piece only once if you can.
- Bring your king to safety by castling.
- Don't bring your queen out too early.
- Connect your rooks and put them on open files.
- Don't grab a pawn at any price if your opponent gains development for it.

Every opening has a code from the *Encyclopaedia of Chess Openings* (ECO), such as C60 for the Ruy Lopez. The appendix lists all openings with their codes.

## Open Games {open games; Italian Game; Ruy Lopez; King's Gambit}

After 1.e4 e5 come the *open games*, with quick piece play.

**Italian Game** (C50): 1.e4 e5 2.Nf3 Nc6 3.Bc4. The bishop aims at f7, the weakest point in Black's camp. It is one of the oldest openings and is played quietly, as the Giuoco Piano, or sharply, for example in the Evans Gambit with 3…Bc5 4.b4.

**Ruy Lopez** (C60): 1.e4 e5 2.Nf3 Nc6 3.Bb5. Also called the Spanish Game, after the Spanish priest Ruy López de Segura. White puts pressure on the defender of the e5 pawn; to this day the Ruy Lopez is one of the most deeply researched openings.

@s e2e4 e7e5 g1f3 b8c6 f1c4 | | | Italian Game
@s e2e4 e7e5 g1f3 b8c6 f1b5 | | | Ruy Lopez

**Scotch Game** (C44): 1.e4 e5 2.Nf3 Nc6 3.d4 opens the center at once.

**Petrov's Defense** (C42): 1.e4 e5 2.Nf3 Nf6, also called the Russian Game. Black strikes back at once; solid and hard to crack.

**King's Gambit** (C30): 1.e4 e5 2.f4. White gives up a pawn for quick development and an attack on f7. It was the opening of the Romantics of the 19th century.

## Semi-Open Games {semi-open games; Sicilian Defense; French Defense; Caro-Kann Defense}

If Black does not answer 1.e4 with 1…e5, the game is called *semi-open*.

**Sicilian Defense** (B20): 1.e4 c5. The most popular reply to 1.e4: Black fights for d4 with a wing pawn, the position becomes unbalanced, and both sides play to win.

**French Defense** (C00): 1.e4 e6 2.d4 d5. Solid, with a firm pawn chain; the bishop on c8, however, often stays shut in for a long time.

@s e2e4 c7c5 | | | Sicilian Defense
@s e2e4 e7e6 d2d4 d7d5 | | | French Defense

**Caro-Kann Defense** (B10): 1.e4 c6, usually followed by 2.d4 d5. As solid as the French, but the bishop on c8 gets out before …e6.

**Scandinavian Defense** (B01): 1.e4 d5 attacks the e4 pawn at once.

**Alekhine Defense** (B02): 1.e4 Nf6 lures White's pawns forward in order to attack them later.

**Pirc Defense** (B07): 1.e4 d6 2.d4 Nf6 3.Nc3 g6. At first Black leaves the center to White and attacks it later.

## Closed Games {closed games; Queen's Gambit; Slav Defense}

After 1.d4 d5 the game is called *closed*: the pawn structure is firmer, the fight slower and more strategic.

**Queen's Gambit** (D06): 1.d4 d5 2.c4. White offers a pawn to undermine Black's center. If Black accepts (2…dxc4, D20), White usually wins the pawn back soon; the gambit is declined in the classical way with 2…e6 (D30) or in the Slav way with 2…c6 (D10).

@s d2d4 d7d5 c2c4 | | | Queen's Gambit
@s d2d4 d7d5 c2c4 c7c6 | | | Slav Defense

**London System**: 1.d4 with Bf4, e3, Nf3 and c3. A comfortable setup that White can play against almost any reply.

## Indian Defenses {Indian defenses; King's Indian Defense; Nimzo-Indian Defense; Grünfeld Defense}

Today Black often answers 1.d4 with 1…Nf6. Instead of occupying the center with pawns, Black controls it with pieces at first.

**King's Indian Defense** (E61): 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7. Black lets White build a big center and attacks it later with …e5 or …c5; often both sides attack on opposite wings.

**Nimzo-Indian Defense** (E20): 1.d4 Nf6 2.c4 e6 3.Nc3 Bb4. Black pins the knight and fights for the e4 square.

@s d2d4 g8f6 c2c4 g7g6 b1c3 f8g7 | | | King's Indian Defense
@s d2d4 g8f6 c2c4 e7e6 b1c3 f8b4 | | | Nimzo-Indian Defense

**Grünfeld Defense** (D80): 1.d4 Nf6 2.c4 g6 3.Nc3 d5. Black attacks White's center at once with pawns and pieces.

**Queen's Indian Defense** (E12): 1.d4 Nf6 2.c4 e6 3.Nf3 b6.

**Dutch Defense** (A80): 1.d4 f5 fights for the e4 square with the f-pawn.

**Benoni Defense** (A60): 1.d4 Nf6 2.c4 c5 3.d5 e6. Unbalanced and combative.

## Flank Openings {flank openings; English Opening; Réti Opening}

Not every opening starts with a center pawn.

**English Opening** (A10): 1.c4 controls d5 from the side and often leads to positions with the colors reversed, such as a Sicilian with White.

**Réti Opening** (A09): 1.Nf3 d5 2.c4. White attacks Black's center from the wing.

**King's Indian Attack** (A07): Nf3, g3, Bg2, O-O, d3 and e4. A setup that works against almost anything.

## Gambits {gambit}

A *gambit* is an opening in which a player gives up material, usually a pawn, to develop faster or to attack. Famous ones are the King's Gambit, the Evans Gambit and the Scotch Gambit. The Queen's Gambit, on the other hand, is not a true sacrifice, because White almost always wins the pawn back.
`,
      ecoTitle: 'All Openings',
      ecoIntro: `
The *Encyclopaedia of Chess Openings* sorts all openings into five volumes, with codes from A00 to E99:

| Volume | Contents |
| A | Flank openings, rare replies to 1.d4, Benoni and Dutch |
| B | Semi-open games except the French |
| C | Open games and the French Defense |
| D | Closed games and the Grünfeld |
| E | Indian defenses |

The following pages list all {n} opening families that Marble Chess recognizes, with their codes, the moves of their basic form and the number of their named variations.
`,
    },
    classics: {
      title: 'Immortal Games',
      subtitle: 'Masterpieces to Replay',
      short: 'Classics',
      preface: `
# Preface

Ten games that made chess history, from the *Immortal Game* of 1851 to Kasparov's masterpiece of 1999. Each one is given here with all its moves and short notes; diagrams show the decisive moments.

*Replay it on the board* puts the game on the board. There you can step through it move by move, see the computer's evaluation and try moves of your own. When you close the game, the book lies open on the table again.
`,
      text: `
# The Romantic Era {Romantic era}

In the 19th century chess was a fight with the visor up. Players chose gambits, sacrificed material for the attack and accepted every sacrifice. The finest games of that time are still replayed today.

## The Immortal Game {Immortal Game; Anderssen; Kieseritzky; King's Gambit}

*Adolf Anderssen – Lionel Kieseritzky, London 1851*

This game was played for pleasure, during the first international tournament in history. Kieseritzky himself passed the moves on to his chess club in Paris; the Viennese master Ernst Falkbeer later gave it its name.

= immortal 0-34

After the King's Gambit Black has won material, but White is far ahead in development. Now Anderssen gives up both rooks.

@ immortal 34 | | f4d6 | After 17…Qxb2 Black threatens to take both rooks. Anderssen answers with 18.Bd6!! and lets it happen.

= immortal 34-45

With 22.Qf6+ White finally gives up the queen as well. He mates with the three minor pieces he has left.

@ immortal 45 | | | The final position after 23.Be7#.

! replay immortal

## The Evergreen Game {Evergreen Game; Dufresne; Evans Gambit}

*Adolf Anderssen – Jean Dufresne, Berlin 1852*

A year later Anderssen played a game that Wilhelm Steinitz called the evergreen in Anderssen's laurel wreath.

= evergreen 0-36

Both kings are in danger, and Black threatens on the g-file. Anderssen pays no attention.

@ evergreen 36 | | a1d1 | With 19.Rad1!! White leaves the knight on f3 hanging and puts the rook on the d-file.

= evergreen 36-47

The queen sacrifice 21.Qxd7+!! opens the d-file, the double check 22.Bf5+ drives the king back, and the bishop gives mate.

! replay evergreen

## The Opera Game {Opera Game; Morphy}

*Paul Morphy – Duke Karl of Brunswick and Count Isouard, Paris 1858*

Morphy played this game in the Duke's box while Bellini's *Norma* was performed on stage. His two opponents consulted each other, yet they stood no chance against the American.

= opera 0-18

White is far ahead in development, Black has hardly moved his pieces. Morphy opens the game with sacrifices.

= opera 18-33

@ opera 33 | | | After 17.Rd8# White has only a rook and a bishop left, but they are enough.

The game is a textbook example: quick development, open lines and pieces working together beat material.

! replay opera

# The Great Masters {masters}

Around the turn of the 20th century the game became a science. Steinitz taught the principles of position play, Lasker the art of the fight. Combinations still came, but they grew out of the position.

## The Double Bishop Sacrifice {bishop sacrifice; Emanuel Lasker; Johann Hermann Bauer}

*Emanuel Lasker – Johann Hermann Bauer, Amsterdam 1889*

The future world champion Emanuel Lasker was twenty years old at the time. In this game he found a sacrifice that has borne his name ever since.

= lasker 0-28

@ lasker 28 | | d3h7 | After 14…Nxh5 White sacrifices both bishops: 15.Bxh7+ and 17.Bxg7.

= lasker 28-43

The bishops have smashed the king's position. With 22.Qd7 the queen attacks both black bishops and wins one of them back; the rest is technique.

= lasker 43-75

! replay lasker

## Steinitz's Masterpiece {Steinitz; Bardeleben}

*Wilhelm Steinitz – Curt von Bardeleben, Hastings 1895*

The former world champion Steinitz was nearly sixty when he played this game at Hastings. It won the tournament's brilliancy prize.

= hastings 0-42

@ hastings 42 | | e1e7 | After 21…Ke8 White sacrifices the rook: 22.Rxe7+!

Black cannot take the rook without his position collapsing. The rook gives check after check along the seventh rank, while the white queen and the rook on c1 stand attacked the whole time.

= hastings 42-49

After 25.Rxh7+ Bardeleben left the hall without a word and did not come back; he lost on time. Steinitz then showed the spectators the mate in ten that would have followed.

! replay hastings

## Mate in Eleven Moves {Réti; Tartakower; Caro-Kann Defense}

*Richard Réti – Savielly Tartakower, Vienna 1910*

One of the shortest master games: Tartakower takes one knight too many, and Réti mates after a queen sacrifice.

= reti 0-16

@ reti 16 | | d3d8 | After 8…Nxe4 there follows 9.Qd8+!! Kxd8.

= reti 16-21

After the double check 10.Bg5+ the king cannot go back to e8, or 11.Rd8# follows.

! replay reti

## The King Hunt {king hunt; Edward Lasker; George Alan Thomas}

*Edward Lasker – George Alan Thomas, London 1912*

= kinghunt 0-20

@ kinghunt 20 | | h5h7 | After 10…Qe7 White sacrifices the queen: 11.Qxh7+!!

= kinghunt 20-35

After the queen sacrifice the white pieces chase the black king from h8 right across the board to g1. There a modest king move mates it; long castling would have done the same.

@ kinghunt 35 | | | After 18.Kd2# the black king stands on g1, in the middle of White's camp.

! replay kinghunt

# The 20th Century and Beyond {modern era}

## The Game of the Century {Game of the Century; Bobby Fischer; Donald Byrne}

*Donald Byrne – Robert James Fischer, New York 1956*

Bobby Fischer was thirteen years old when he played this game. The chess journalist Hans Kmoch called it the Game of the Century.

= century 0-33

@ century 33 | | g4e6 | After 17.Kf1 Fischer sacrifices the queen: 17…Be6!!

= century 33-82

For the queen Black gets a rook, two bishops and a pawn. His pieces work together and White's do not, and in the end they drive the white king into mate with checks.

! replay century

## The Machine Wins {Deep Blue; Kasparov; computer chess}

*Deep Blue – Garry Kasparov, New York 1997*

The sixth and last game of the rematch against IBM's chess computer. Kasparov chose the Caro-Kann Defense and with 7…h6 played a move known to be weak.

= deepblue 0-14

@ deepblue 15 | | | After 8.Nxe6: White sacrifices a knight to keep the black king stuck in the centre.

= deepblue 14-37

Kasparov resigned after the 19th move. Deep Blue won the match 3½ to 2½; for the first time a computer had beaten a reigning world champion in a match.

! replay deepblue

## Kasparov's Immortal {Kasparov; Topalov}

*Garry Kasparov – Veselin Topalov, Wijk aan Zee 1999*

= topalov 0-46

@ topalov 46 | | d1d4 | After 23…Qd6 Kasparov sacrifices the rook: 24.Rxd4!!

= topalov 46-87

After the rook sacrifice the black king, hunted by queen and rook, wanders from a7 all the way to e1. Kasparov had to calculate the sacrifice many moves deep; it is regarded as one of the finest combinations in the history of chess.

! replay topalov
`,
    },
    history: {
      title: 'A Short History of Chess',
      subtitle: 'From India to the present day',
      short: 'History',
      preface: `
# Preface

From India by way of Persia and the Arab world to Europe, out of the coffee houses into the world championships and finally into the computer: a short walk through fifteen centuries of chess.
`,
      text: `
# The History of Chess {history of chess}

## Origins {chaturanga; shatranj}

The oldest certain traces of chess lead to India in the 6th century. *Chaturanga* copied the four branches of an army: foot soldiers, horsemen, elephants and chariots. In Persia the game was called *shatranj*, and after the Arab conquest of Persia it spread across the whole Islamic world. The Persian *shah*, the king, gave the game its name in many languages, and *shah mat*, “the king is helpless”, became checkmate.

## The Middle Ages {Middle Ages}

By around the year 1000 the game had reached Europe through Moorish Spain and through Italy; soon it was played at royal courts and in monasteries. The pieces were still weak: the forerunner of the queen, the vizier, moved only one square diagonally, and the bishop, then an elephant, jumped exactly two squares diagonally. A game could therefore drag on for hours.

## The New Queen {Luis Ramírez de Lucena; Ruy López de Segura}

Towards the end of the 15th century the rules changed in Spain and Italy: queen and bishop gained their present long-range moves. The game became faster and more aggressive; in Italy people spoke of chess *alla rabiosa*, with the “mad” queen. In 1497 the textbook of Luis Ramírez de Lucena appeared in Salamanca, and in 1561 that of the priest Ruy López de Segura, after whom the Ruy Lopez is named. Castling and capturing en passant took hold over the following centuries.

## Coffee Houses and Masters {Philidor; Café de la Régence}

In the 18th century the Café de la Régence in Paris became the center of the chess world. Here played François-André Danican Philidor, a composer of operas and the strongest player of his time. His book *L'Analyze des échecs* of 1749 was the first to recognize the strategic importance of the pawns.

## The Romantic Era {Anderssen; Morphy; Staunton pieces}

In 1851 the first international tournament was held in London; it was won by Adolf Anderssen from Breslau. In the same year he played the “Immortal Game” against Lionel Kieseritzky, in which he gave up a bishop, both rooks and his queen. In 1858 the young American Paul Morphy traveled to Europe and beat the leading masters. Since 1849 chess pieces have been made to the pattern that Nathaniel Cooke designed and the English master Howard Staunton made known; these *Staunton pieces* are still the standard today.

## The World Champions {world champion; Steinitz; Emanuel Lasker}

In 1886 Wilhelm Steinitz beat Johannes Zukertort in the first official match for the world championship. Steinitz founded positional thinking: an attack must rest on advantages in the position. His successor Emanuel Lasker held the title for 27 years, longer than anyone else.

| Year | World Champion |
| 1886 | Wilhelm Steinitz |
| 1894 | Emanuel Lasker |
| 1921 | José Raúl Capablanca |
| 1927 | Alexander Alekhine |
| 1935 | Max Euwe |
| 1937 | Alexander Alekhine |
| 1948 | Mikhail Botvinnik |
| 1957 | Vasily Smyslov |
| 1958 | Mikhail Botvinnik |
| 1960 | Mikhail Tal |
| 1961 | Mikhail Botvinnik |
| 1963 | Tigran Petrosian |
| 1969 | Boris Spassky |
| 1972 | Bobby Fischer |
| 1975 | Anatoly Karpov |
| 1985 | Garry Kasparov |
| 2000 | Vladimir Kramnik |
| 2007 | Viswanathan Anand |
| 2013 | Magnus Carlsen |
| 2023 | Ding Liren |
| 2024 | Gukesh Dommaraju |

The table gives the year in which the title was won. From 1993 to 2006 the title was split; until it was reunited, the table follows the classical line.

## The 20th Century {FIDE; Chess Olympiad; hypermodern school; Elo rating}

In 1924 the World Chess Federation, FIDE, was founded in Paris. In 1927 the first official Chess Olympiad was held in London, and Vera Menchik became the first women's world champion. The “hypermoderns” around Aron Nimzowitsch and Richard Réti showed that the center can also be controlled from a distance. After the Second World War the Soviet school of chess shaped the game for decades; in 1972 Bobby Fischer broke its rule in a match in Reykjavík that the whole world followed. Since 1970 FIDE has measured playing strength with the *Elo rating*, named after the physicist Arpad Elo.

## Humans and Machines {computer chess; Deep Blue; AlphaZero}

Around 1950 Claude Shannon and Alan Turing described how a computer could play chess; Turing still worked through his program by hand, on paper. In 1997 IBM's Deep Blue beat world champion Garry Kasparov in a six-game match. Today chess programs play far better than any human; since AlphaZero (2017) they have learned with neural networks. They have become indispensable training partners for players of every level, just like the analysis in Marble Chess.

## Chess Today {Chess960; online chess}

In 1996 Bobby Fischer presented a variant with 960 possible starting positions in which memorized openings are of no use: *Chess960*, which you can also choose in Marble Chess. Since the pandemic of 2020 and the TV series “The Queen's Gambit”, more people play chess than ever before, most of them online. In 2014 Magnus Carlsen reached an Elo rating of 2882, higher than any player before him; Judit Polgár is so far the only woman to have reached the world's top ten. In 2024 India's Gukesh Dommaraju became the youngest world champion in history, at 18.
`,
    },
    register: {
      title: 'General Index',
      subtitle: 'All the Books from A to Z',
      short: 'Index',
      preface: `
# Preface

This index lists the terms of every book in the library. After each term come the books it appears in and the pages there; a click on a page number takes that book off the shelf and opens it at that place.

Cross references lead from a word to the term it is listed under: pinned piece, *see* pin. Where a related term helps, it says *see also*.
`,
      text: '',
    },
  },
};
