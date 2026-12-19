// The library's books in English, also read in every language without its own. Markup: see parse() in markup.js. The ECO
// codes are checked by test/engine.test.js.
export default {
  contents: 'Contents',
  index: 'Index',
  appendix: 'Appendix',
  diagram: 'Diagram',
  volume: 'Volume',
  lines: 'Variations: {n}',
  pieces: 'K Q R B N', // as written in the books: K Q R B N, each one capital and perhaps a small letter
  play: 'Play it out against the computer',
  replay: 'Replay it on the board',
  solve: 'Solve',
  board: 'View on the board',
  peek: 'Show the board',
  // what the analysis names in a move: the book and the index term that explain it (book.js motifPage)
  motifs: { mate: ['tactics', 'mating pattern'], fork: ['tactics', 'fork'], loose: ['tactics', 'loose piece'], hung: ['basics', 'hanging piece'],
    // the endings the analysis names (engine/analysis.js endingOf)
    pawns: ['endgame', 'pawn ending'], square: ['endgame', 'rule of the square'], opposition: ['endgame', 'opposition'],
    edgePawn: ['endgame', "rook's pawn"], queenMate: ['endgame', 'queen mate'], rookMate: ['endgame', 'rook mate'],
    twoBishops: ['endgame', 'bishop pair'], twoKnights: ['endgame', 'two knights'], bishopKnight: ['endgame', 'bishop and knight'],
    minor: ['endgame', 'minor piece ending'], bishopVsKnight: ['endgame', 'bishop against knight'],
    oppositeBishops: ['endgame', 'opposite-colored bishops'], knights: ['endgame', 'knight ending'], rooks: ['endgame', 'rook ending'],
    lucena: ['endgame', 'Lucena position'], philidor: ['endgame', 'Philidor position'], cutOff: ['endgame', 'king cut off'],
    rookPawn: ['endgame', 'rook against pawn'], rookUp: ['endgame', 'extra pawn'], queenPawn: ['endgame', 'queen against pawn'],
    queenRook: ['endgame', 'queen against rook'], rookBishop: ['endgame', 'rook against bishop'], rookKnight: ['endgame', 'rook against knight'],
    wrongBishop: ['endgame', 'wrong bishop'], insufficient: ['endgame', 'insufficient material'], queens: ['endgame', 'queen ending'],
  },
  mine: { games: 'Your games: {n} · {p}%', none: 'Not played yet', play: 'Play as', learn: 'Practise as', playHint: 'A game against the computer that starts with this opening', learnHint: 'The opening trainer shows you the moves, then asks them. The line goes into your repertoire and comes back in the training.', drop: 'In your repertoire – click to take the line out', white: 'White', black: 'Black' },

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

Chess is played on a board of 64 light and dark squares, placed so that each player has a light square in the right-hand corner. Each player has 16 men: a king, a queen, two rooks, two bishops, two knights and eight pawns. At the start the queen stands on a square of her own color.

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

@s 4k3/8/8/3pP3/8/8/8/4K3 w - d6 0 1 | d6 | e5d6 | Black has just played d7-d5; White captures exd6 en passant.

When a pawn advances two squares from its starting square and lands right beside an enemy pawn, that pawn may capture it on the very next move as if it had advanced only one square. The capturing pawn lands on the square that was skipped, and the captured pawn disappears from the board. Whoever does not use the chance at once loses it.

## Promotion {promotion}

@s 4k3/1P6/8/8/8/8/8/4K3 w - - 0 1 | b8 | b7b8 | With b7-b8 the pawn becomes a queen, rook, bishop or knight.

When a pawn reaches the last rank, it becomes a queen, a rook, a bishop or a knight of its own color in the same move, whichever the player chooses. So there may be several queens on the board at once. Nearly always one chooses the queen; choosing a weaker piece is called *underpromotion*.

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
- the same position arises for the third time with the same player to move and the same possible moves, and a player claims the draw; at the fifth time the game ends by itself,
- for fifty moves neither side has moved a pawn or captured anything, and a player claims the draw; after 75 such moves the game ends by itself,
- neither side can checkmate any more, not even with the clumsiest moves of the opponent (a *dead position*), for example king against king, king and bishop against king, or king and knight against king.

In Marble Chess the game ends by itself already at the third repetition and after fifty moves.

@s k7/8/1Q6/8/8/8/8/7K | | | Black to move is stalemated.

## Threefold Repetition {threefold repetition}

A position counts as repeated only if it is the same in every respect: the same men on the same squares, the same player to move and the same possible moves, so the castling rights and the right to capture en passant must be the same too. The repetitions need not follow one another; it is enough that the position arises three times in the course of the game.

The draw does not come by itself: the player to move claims it from the arbiter, either because the position has just arisen for the third time or because his next move will bring it about. In the second case he writes the move down without playing it and then makes the claim. If the claim is wrong, the game goes on and the opponent receives two extra minutes. Since 2014 the game ends by itself at the fifth repetition, even if nobody claims it.

Repetition is a weapon of defense. A player who is losing looks for a perpetual check or a position in which the opponent cannot avoid repeating moves; the player who is winning must find a way to make progress.

## The Fifty-Move Rule {fifty-move rule; seventy-five-move rule}

Fifty moves means fifty moves by each side: a hundred half-moves in which no pawn has moved and nothing has been captured. Every pawn move and every capture starts the count again. As with repetition, the player to move claims the draw; since 2014 the game ends by itself after 75 such moves, unless the last move gave mate.

The rule is old; it can already be found in the 16th century. It is meant for endgames that cannot be won but could be played on forever. When computers began to solve endgames completely in the 1980s, they found positions that are won but need more than fifty moves, such as king, rook and bishop against king and rook. For some of these endings FIDE allowed a hundred moves for a while, but in 1992 it returned to fifty for all of them: in a real game nobody plays such endings without mistakes anyway. Today's endgame tables know wins that take more than five hundred moves without a capture or a pawn move.

## Dead Positions {dead position; insufficient material}

A position is *dead* when neither side can checkmate, not even with the worst possible help from the opponent. The game is then drawn at once, without a claim. With king against king, king and bishop against king, king and knight against king, and king and bishop against king and bishop with both bishops on squares of the same color, no mate is possible at all.

It is different with two knights against a lone king: no mate can be forced, but if the defender blunders, it can happen. So the position is not dead, and the game goes on until it is drawn by repetition or by the fifty-move rule.

The difference matters when the time runs out. Whoever oversteps the time loses, unless the opponent could not checkmate by any series of legal moves. King and knight against a lone king is therefore a draw even on time, but king and knight against king and pawn is not: as long as the pawn is on the board, a mate is conceivable, for instance when the defender's own pawn takes away his king's flight square.

| Material | Can the game end in mate? |
| King against king | no |
| King and bishop against king | no |
| King and knight against king | no |
| King and two knights against king | yes, but not by force |
| King and knight against king and pawn | yes, but almost never by force |
| King and rook against king | yes, by force |

# The Clock {chess clock; time forfeit}

With a clock each player has a fixed amount of thinking time. After moving, a player presses the clock and the opponent's time runs. Whoever runs out of time first loses, unless the opponent could not possibly checkmate any more: then the game is drawn. With an *increment* a few seconds are added after every move. It was invented by Bobby Fischer: it keeps a player from losing a won position only because the time runs out.

| Kind | Thinking time per player |
| Classical | an hour or more, at big events often 90 minutes for 40 moves, then 30 minutes, plus 30 seconds per move |
| Rapid | more than 10 and less than 60 minutes |
| Blitz | 10 minutes or less |
| Bullet | less than three minutes, popular online |

## Increment and Delay {increment; delay}

With an *increment* the clock adds a fixed number of seconds after every move; with 90 minutes plus 30 seconds a move, a player always has at least half a minute for each move, however short of time he is. With the *delay* devised by David Bronstein, the clock adds back after each move the time used, but at most the agreed seconds: a player never gains time, but quick moves cost him none. A simple delay works in the same way, only the clock waits the agreed seconds before it starts to run.

Increments only became possible with the electronic clocks of the late 1980s. The mechanical clocks before them had a small red *flag* that the minute hand lifted and that fell at the full hour. To this day people say that a player's flag has fallen when his time has run out.

## Armageddon {Armageddon}

When a match or tournament must have a winner and every tie-break has failed to find one, an *Armageddon* game decides: White gets more time than Black, for example five minutes against four, but a draw is enough for Black to win. The colors are often drawn by lot; sometimes the players bid how little time they would accept in return for the draw odds.

Armageddon became famous through the Norway Chess tournament: from 2019 every drawn classical game there was followed at once by an Armageddon game, so that every round produced a winner.

# At the Board {touch-move}

- If you deliberately touch one of your own men, you must move it; if you touch an enemy man, you must capture it if you can. To straighten a man on its square, say so first: *j'adoube*.
- An illegal move is taken back. In a tournament the opponent gets two extra minutes the first time, and a second illegal move loses the game; Marble Chess only allows legal moves.
- A draw is offered after making your move and before pressing the clock.
- In games with a long time limit each player writes down all the moves on a scoresheet.
- Mobile phones and other electronic devices are forbidden in the playing hall; a player found carrying one usually loses the game.
- Do not disturb your opponent, use no outside help, and shake hands before and after the game.

## The Arbiter {arbiter}

In a tournament the *arbiter* sees that the rules are kept. He decides claims for a draw by repetition or by the fifty-move rule, deals with illegal moves, watches the clocks in time trouble and settles disputes. In fast games he often steps in only when a player makes a claim, and he never gives advice about the game.

If something goes wrong at the board, stop the clock and call the arbiter instead of arguing with your opponent. Against his decision you can usually appeal to an appeals committee. Arbiters are trained and examined; the highest title is that of International Arbiter, awarded by FIDE.

# Chess960 {Chess960}

In Chess960, also called Fischer Random Chess, the pieces on the back rank are drawn by lot before each game; the pawns stand as usual. Two conditions apply: the bishops stand on squares of opposite colors, and the king stands somewhere between the two rooks. Black's pieces mirror White's. This gives 960 possible starting positions, one of them the usual one.

@s bqnbrkrn/pppppppp/8/8/8/8/PPPPPPPP/BQNBRKRN | | | One of the 960 starting positions.

All rules stay the same; only castling is generalized: after castling short, king and rook stand on g1 and f1 as in ordinary chess, after castling long on c1 and d1. All squares between the king and rook and their destination squares must be empty, apart from the king and rook themselves, and the king may not be in check or pass over an attacked square.

# Other Ways to Play {chess variants}

Chess960 is only one of many variants. Hundreds have been invented; a few are played by many people, above all online, and some of them sharpen skills that are useful in ordinary chess too.

## Crazyhouse and Bughouse {crazyhouse; bughouse}

In *crazyhouse* a captured man changes sides: instead of moving, a player may put a man he has captured back on any empty square as one of his own, though a pawn not on the first or last rank. The game becomes wild, for there is never a quiet moment; in Japanese shogi the same idea is centuries old.

*Bughouse* is crazyhouse for four: two teams of two play on two boards side by side, the partners with opposite colors. Whatever one partner captures goes to the other, who can drop it on his board. The partners talk to each other during the game and ask for the pieces they need.

## Three-Check and King of the Hill {three-check; King of the Hill}

In *three-check* a player also wins by giving check for the third time. In *King of the Hill* he also wins by bringing his king to one of the four center squares d4, e4, d5 and e5. Both variants train the eye for the king: in three-check every check counts, and in King of the Hill the kings march boldly forward, which in ordinary chess is usually suicide.

## Losing Chess {losing chess}

In *losing chess*, also called antichess, everything is turned around: capturing is compulsory, the king is an ordinary piece without check, and whoever loses all his men or cannot move any more wins. A player with several captures may choose among them. Strong players have studied the variant deeply; in 2016 a computer proof showed that White wins after 1.e3.

# Tournaments {tournament}

Anyone who plays in a club or at tournaments meets rules that go beyond the game on the board: how players are paired, how points are counted, what a rating means and how a title is earned.

## Tournament Systems {round robin; Swiss system; knockout}

In a *round robin* everyone plays everyone, in a double round robin twice, once with White and once with Black. The Candidates Tournament, whose winner challenges the world champion, is played this way. With many participants that takes too long. Then the *Swiss system* is used, first applied at Zurich in 1895: there is a fixed number of rounds, and in each round players with the same score meet. So the best soon face each other without everyone having to play everyone.

In a *knockout* event, whoever loses a match is out; a match is often two games, followed by rapid and blitz games if it is tied. The FIDE World Cup is played this way.

| Round | Board 1 | Board 2 |
| 1 | 1 – 4 | 2 – 3 |
| 2 | 4 – 3 | 1 – 2 |
| 3 | 2 – 4 | 3 – 1 |

The table shows a round robin with four players; the one named first has White.

## Points and Tiebreaks {tiebreak; Buchholz; Sonneborn-Berger}

A win scores one point, a draw half a point, a loss nothing. If several players finish on the same score, the *tiebreak* decides. For the *Buchholz* score you add up the points of all your opponents: whoever met stronger opponents comes first. For the *Sonneborn-Berger* score you count the points of the opponents you beat in full and those of the opponents you drew with by half. Other tiebreaks are the direct encounter and the number of wins. When a title is at stake, a playoff with a shorter time control is often played.

## Team Matches {team match; Chess Olympiad}

In a team match two teams play each other on several boards, usually four to eight. The players sit in order of strength, the strongest on board one, and the colors alternate from board to board. Each game brings board points, and the team with more board points wins the match and receives the match points. Many countries have leagues in which clubs meet over a whole season.

The largest team event is the *Chess Olympiad*, held since 1927, mostly every two years. Teams from nearly every country in the world play there on four boards, in an open section and a women's section.

## The Elo Rating {Elo rating; rating}

The Elo rating estimates playing strength. The difference between two ratings tells how many points one may expect on average against the other. Whoever scores better than expected rises; otherwise the rating falls. How much it moves depends on the development coefficient: new players gain and lose points faster than experienced ones, so that their rating soon matches their strength.

| Difference | expected score of the stronger |
| 0 | 50% |
| 100 | 64% |
| 200 | 76% |
| 300 | 85% |
| 400 | 91% |

A good club player is rated around 1800 to 2000, grandmasters usually above 2500, and the world's elite above 2750. Marble Chess estimates your strength on the same principle; the player's passport in the statistics shows its course.

## Titles {grandmaster; international master; FIDE master}

FIDE awards titles for life. It introduced the *grandmaster* and *international master* titles in 1950. For these two titles you need a minimum rating and several *norms*: particularly strong results in tournaments with titled players from different countries, over at least 27 games in all. The FIDE master and candidate master titles come with the rating alone. There are also titles for women; all the other titles are open to them as well.

| Title | Abbreviation | Rating |
| Grandmaster | GM | 2500 |
| International Master | IM | 2400 |
| FIDE Master | FM | 2300 |
| Candidate Master | CM | 2200 |
| Woman Grandmaster | WGM | 2300 |
| Woman International Master | WIM | 2200 |
| Woman FIDE Master | WFM | 2100 |
| Woman Candidate Master | WCM | 2000 |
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

## Pieces as a Team {battery; coordination}

A piece on its own rarely achieves much; pieces become strong together. When a queen and a bishop stand one behind the other on a diagonal, or two rooks on a file, it is called a *battery*: the rear piece backs up the front one, and together they attack a square twice. For example, queen and bishop aim at h7 together, or two doubled rooks break in along an open file.

Teamwork counts in defense too: pieces that protect each other are hard to attack, while an unprotected piece is an easy target. Hence the rule of thumb: every piece should be protected or have a job to do.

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

# Learning to Play Well

Whoever knows the rules can play chess; playing it well is another matter. This chapter gives you a few signposts that help from the very first day.

## The Three Phases of a Game {phases of the game}

A game has three stages that merge into one another. In the *opening* both sides bring their pieces into play, put the king in safety and fight for the center. In the *middlegame* most of the pieces are still on the board; here plans, attacks and combinations decide. In the *endgame* only a few men are left, the king becomes a fighting piece, and the pawns race to promote. *The Opening Lexicon*, *Tactics and Strategy* and *The Endgame Primer* are each devoted to one of these stages.

## Opening Principles {opening principles; development}

- Occupy or control the center with pawns, for example with e4 or d4.
- Develop the knights and bishops, usually the knights first.
- If possible, do not move the same piece twice in the opening.
- Do not bring the queen out too early, or smaller pieces will chase her and you lose time.
- Castle early, so that your king is safe and the rooks are connected.
- Put the rooks on open or half-open files.

@ e2e4 e7e5 g1f3 b8c6 f1c4 f8c5 c2c3 g8f6 d2d4 | | | Italian Game after 5.d4: the minor pieces are developed, and White builds a pawn center with c3 and d4.

## Stopping Scholar's Mate {Scholar's Mate}

Many beginners fall for Scholar's Mate, in which queen and bishop aim at f7 together. The defense is simple once you see the threat: after 1.e4 e5 2.Bc4 Nc6 3.Qh5, 3…g6 blocks the diagonal to f7 and attacks the queen at the same time. A mistake would be 3…Nf6?? because of 4.Qxf7#.

@ e2e4 e7e5 f1c4 b8c6 d1h5 g7g6 | f7 | | After 3…g6 the queen must move; after 4.Qf3, 4…Nf6 covers f7.

## How to Find a Move {thinking method; candidate moves}

Before every move a quick look by a fixed routine pays off:

- What does my opponent want with the last move? What does it attack, what can it capture, where can it give check?
- What checks, captures and threats do I have myself?
- Which two or three moves are serious options? Compare these *candidate moves* instead of falling in love with the first one.
- Before I move: does my move leave something unprotected, or allow my opponent a check, a fork, a capture?

## Counting Attackers and Defenders {attackers and defenders}

Before you capture, or before you leave a piece where it stands, count: how often is the square attacked, and how often is it defended? If a piece is attacked more often than it is defended, it can usually be won; if it is defended as often as it is attacked, capturing only leads to a series of trades.

Counting alone is not enough, though, for the values count too. A rook defended twice is still lost if a pawn attacks it. And in a series of captures on one square the cheapest piece goes first: whoever starts with the queen often loses it to a cheaper piece.

@ e2e4 e7e5 g1f3 b8c6 f1c4 f8c5 c2c3 g8f6 d2d4 | | f3e5 d4e5 c6e5 | After 5.d4 the pawn on e5 is attacked twice, by pawn and knight, and defended only once; the pawn on d4 also attacks the bishop. Black solves both problems with 5…exd4.

## Typical Beginner's Mistakes {beginner's mistakes; hanging piece}

- Leaving pieces *hanging*: an attacked piece that is not protected is lost.
- Attacking too early with the queen and forgetting development.
- Leaving your own king in the center when the lines open.
- Thinking only about your own plans and overlooking the opponent's threats.
- Stalemating with a big material advantage: make sure the enemy king still has a move.
- Playing too fast although there is enough time on the clock.

## When to Trade {trading pieces}

A trade is never neutral, even when both sides give up the same amount. A few rules of thumb help with the decision:

- When you are ahead in material, trade pieces: with fewer men on the board, the advantage weighs more.
- When you are under attack, trade off the attacking pieces; when you are attacking, avoid trades.
- Do not trade a good piece for a bad one of your opponent's, such as an active knight for a bishop locked in behind its own pawns.
- Trade so that you stand better afterwards, not just to simplify the position.

Before every capture it pays to count: how often is the square attacked, how often defended, and what is each piece involved worth?

## Managing Your Time {time management; time trouble}

With a clock, thinking time is as much a part of the game as the pieces. Whoever spends a long time over familiar moves in the opening gets into *time trouble* later and must move quickly in the hardest phase; that is when most mistakes happen. Take your time at the important moments: when your opponent threatens something new, when a trade changes the position or when you choose a plan. Play simple moves, such as recapturing after a trade, briskly.

A game lost on time is just as lost as one in which you are mated. So look at the clock regularly, and get used to staying calm in tight moments by playing games with an increment.

## Your First Endgames {basic mates}

Many games are decided in the endgame, and even a little knowledge brings many half and whole points there. Learn the basic mates first: mate with the queen and mate with the rook. Once you have mastered them, you will never again throw away a win when your opponent has only his king left. Next come king and pawn against king, with the opposition and the rule of the square.

The *Endgame Primer* explains all these positions. Under many diagrams you can play the position out against the computer until you could do it in your sleep.

## Chess Proverbs {chess proverbs}

Many rules of thumb have come down to us as sayings. Like every rule in chess they have exceptions, but they are right far more often than they are wrong.

| Saying | What it means |
| A knight on the rim is dim. | On the edge a knight controls at most half as many squares. |
| When you see a good move, look for a better one. | Do not play the first good idea at once; compare it with others. |
| Rooks belong behind passed pawns. | From behind, a rook drives its own pawn forward or holds back the enemy's. |
| The threat is stronger than the execution. | A threat ties the opponent down; carried out, it is often only a trade. |
| Every pawn move creates a weakness. | Pawns never move back; the squares they leave behind stay weak. |
| The pawns are the soul of chess. | The pawn structure decides where the pieces belong. |

The saying about the better move is attributed to Emanuel Lasker, the one about the threat to Aron Nimzowitsch or Savielly Tartakower, the rule about the rooks to Siegbert Tarrasch, and the soul of chess to Philidor.

## How to Improve {training}

You improve fastest by solving tactics puzzles regularly, for most games between amateurs are decided by a tactical mistake. Just as important is replaying your own games: where did I overlook something, where would a better plan have been possible? The analysis in Marble Chess shows you the most important moments, and *Training* has positions from your own games.

Play longer games rather than only blitz, learn the basic mates and the most important endgames, and replay the master games from *Immortal Games*. You learn a great deal by trying to guess before every move what the master played.
`,
    },
    tactics: {
      title: 'Tactics and Strategy',
      subtitle: 'Motifs · Combinations · Plans',
      short: 'Tactics',
      preface: `
# Preface

Tactics is the art of seizing chances, strategy the art of making them. The first part of this book shows the tactical motifs, from the fork to the sacrifice, the second the principles of strategy: the center, the king's safety, the pawn structure, the pieces and the plan. The examples range from simple motifs to positions such as masters have to solve at the board, and many of them come from famous games. How to turn an advantage into a win in the endgame is the subject of *The Endgame Primer*.
`,
      text: `
# Tactics {tactics}

Most games are decided by tactics: short, forcing sequences that win material or give mate. You should know the following motifs and look out for them after every move your opponent makes. Behind almost every combination lies one of them, often several at once.

## The Value of the Pieces {piece values; exchange}

To count material, the pieces are given values in pawns:

| Piece | Value | Remark |
| Pawn | 1 | gains value with every step |
| Knight | 3 | strong in closed positions |
| Bishop | 3 | a little stronger in open positions |
| Rook | 5 | needs open files |
| Queen | 9 | about as much as two rooks |

Whoever trades a rook for a bishop or knight wins the *exchange*. The bishop pair is worth about half a pawn more than two single minor pieces. The values are only a guide: a knight on a strong square can do more than a rook shut in, and a pawn on the seventh rank is often worth as much as a piece. What counts is what the pieces can do in the position.

## How to Find Tactics {candidate moves; loose piece}

Tactics grow out of weaknesses: an unprotected piece, a king shut in, an overloaded defender. In every position, look at the *forcing* moves first, because they leave the opponent the fewest replies:

- **Checks**: every check deserves a look, even the unlikely one.
- **Captures**: what is hanging? What is defended once but attacked twice?
- **Threats**: which moves attack something or threaten mate?

The English grandmaster John Nunn coined a rule of thumb: *loose pieces drop off.* Unprotected pieces are the target of nearly every fork, skewer and discovered attack. Keep your own pieces protected, and among your opponent's pieces count which one only seems to be safe.

A look at your own position matters just as much. Before you move, ask yourself: what does my opponent threaten after my move? Many games are lost not to a brilliant combination but to an overlooked capture. This last look is called the *blunder check*.

## The Fork {fork; double attack}

@ r3k3/2N5/8/8/8/8/8/4K3 | | c7e8 c7a8 | The knight on c7 attacks king and rook at once. After the king moves, the rook falls.

One piece attacks two of the opponent's at the same time; only one can be saved. The knight fork is especially feared, because the knight attacks pieces that cannot attack it back. But pawns, queens and kings fork too. The queen finds double attacks most often, frequently a check that hits a loose piece at the same time.

A knight fork of king and queen is called a *royal fork*, one of king, queen and rook a *family fork*. To find forks, look for the squares from which a knight hits two valuable pieces, then ask how to get there, if need be with a sacrifice that lures a piece onto the right square.

@ e2e4 e7e5 g1f3 b8c6 f1c4 g8f6 b1c3 f6e4 c3e4 d7d5 | | d5c4 d5e4 | The fork trick: after 4…Nxe4 5.Nxe4 d5 the pawn forks bishop and knight, and Black regains the piece.

The *fork trick* is a typical opening motif: you seem to give a piece away and win it back with a pawn fork, often gaining the center as well.

## The Pin {pin}

@ 4k3/8/2n5/1B6/8/8/8/4K3 | | b5e8 | The bishop on b5 pins the knight on c6 to the king.

A piece cannot move without exposing a more valuable piece behind it. If the king stands behind, the pin is *absolute*: the pinned piece may not move at all. If only the queen or a rook stands behind, it is *relative*: moving is allowed but costs material.

You exploit a pin by attacking the pinned piece again, best of all with a pawn, because the pinned piece cannot step aside. The pinned side in turn tries to break the pin: it puts a piece in between, moves the king or queen off the line, or drives the pinning piece away with a pawn.

@ e2e4 e7e5 g1f3 d7d6 f1c4 c8g4 b1c3 g7g6 f3e5 g4d1 c4f7 e8e7 c3d5 | | | Légal's mate: 5.Nxe5! Bxd1? 6.Bxf7+ Ke7 7.Nd5#.

That a relative pin is no absolute one is shown by *Légal's mate*, named after the French master Legall de Kermeur, who is said to have played it around 1750 in the Café de la Régence in Paris. After 1.e4 e5 2.Nf3 d6 3.Bc4 Bg4 4.Nc3 g6? White simply moves the pinned knight away: 5.Nxe5! If Black takes the queen, the three white minor pieces give mate. 5…dxe5 is better, but after 6.Qxg4 White has won a pawn.

## The Skewer {skewer; X-ray}

@ 7q/8/8/4k3/8/8/1B6/4K3 | | b2h8 | After Bb2+ the king must leave the diagonal, and the bishop takes the queen on h8.

The counterpart of the pin: the more valuable piece stands in front, must step aside, and the piece behind it is lost. Skewers arise above all on long files and diagonals, often with a check against the king.

Related is the *x-ray*: a piece acts through another. If two white rooks stand one behind the other on a file, the rear one defends a square the front one attacks, even if the front one is captured there.

## Discovered Attack and Double Check {discovered attack; discovered check; double check; windmill}

@ 3qk3/8/8/8/4N3/8/8/4RK2 | | e4f6 e1e8 | Nf6+ is a double check: knight and rook give check at once, the king must move.

If a piece moves away and opens the line of another piece of its own, a *discovered attack* arises: two threats with one move. If the unmasked piece attacks the king, it is a *discovered check*. The moving piece may then do almost anything, even take the queen or sacrifice itself, because the opponent must first meet the check. If both pieces give check, it is a *double check*: only a king move helps, neither capturing nor interposing will do.

@ 5n1k/pq3pR1/5B1p/8/8/8/5PPP/6K1 w - - 0 1 | | g7f7 g7b7 | The windmill: 1.Rxf7+ Kg8 2.Rg7+ Kh8 3.Rxb7+ and so on.

Its strongest form is the *windmill*: a rook swings between two squares, giving direct check and discovered check in turn, while it sweeps up piece after piece. The most famous example was played by Carlos Torre in Moscow in 1925 against the former world champion Emanuel Lasker: after a queen sacrifice his rook cleared half the seventh rank with nothing but checks.

## Deflection and Decoy {deflection; decoy; overloading}

A *deflection* lures a defender away from its task, for instance with a sacrifice it must accept. A *decoy* forces an enemy piece onto an unfavorable square, often the king into a mating net. If a piece must fulfill two tasks at once, it is *overloaded* and can usually fulfill only one of them.

@ 2r1r1k1/1p3ppp/3p1b2/pq1P4/6Q1/5N2/PP2RPPP/4R1K1 w - - 2 19 | e8 | | White to play: the black queen must guard e8. After 19.Qc4! Qd7 20.Qc7! Qb5 21.a4! Qxa4 22.Re4! Qb5 23.Qxb7! Black resigned.

The most famous example of overloading is the game Adams against Torre, New Orleans 1920, though its authenticity is doubted. The black queen and the rook on c8 must both guard the rook on e8, for otherwise White mates on the back rank with Rxe8+ and Rxe8. White offers his queen four times in a row: each time it may not be taken, because the capturing piece would leave the back rank. In the end the black queen can no longer guard e8.

> A sacrifice that may not be accepted is often stronger than one that must be: it works as a threat as long as it stays on the board.

## The In-between Move {zwischenzug; intermediate move; Elephant trap}

Instead of playing the expected reply at once, such as recapturing, you insert a stronger move first: usually a check or a threat that the opponent must answer. This is known by its German name, *Zwischenzug*. Whoever looks for in-between moves often finds turns the opponent has overlooked.

@ d2d4 d7d5 c2c4 e7e6 b1c3 g8f6 c1g5 b8d7 c4d5 e6d5 c3d5 f6d5 g5d8 | | f8b4 | The Elephant trap: Black does not recapture at once but first plays 7…Bb4+!

A textbook example is the *Elephant trap* in the Queen's Gambit: 1.d4 d5 2.c4 e6 3.Nc3 Nf6 4.Bg5 Nbd7 5.cxd5 exd5 6.Nxd5? White believes the knight on f6 is pinned. But after 6…Nxd5! 7.Bxd8 Black does not take back the queen; he gives check first with 7…Bb4+! After 8.Qd2 Bxd2+ 9.Kxd2 Kxd8 Black is a piece up.

## Clearance and Interference {clearance; interference; desperado}

In a *clearance*, a piece moves away, often with check or as a sacrifice, to free a square or a line for another piece of its own. Typical is a knight sacrificing itself on h6 so that the queen can come in on g7, or a pawn rushing forward to open a diagonal for the bishop.

*Interference* is the counterpart: you put a piece between two enemy pieces that protect each other, or between a defender and the square it must guard. Often a pawn move blocking a diagonal is enough.

A *desperado*, finally, is a piece that is lost anyway and sells itself as dearly as possible first: it takes whatever it can before it is taken itself.

## The Quiet Move {quiet move}

Not every combination consists of checks and captures. Sometimes, in the middle of a combination, comes an inconspicuous move that takes nothing and gives no check, but sets up a threat against which there is no longer any defense. Such *quiet moves* are the hardest to find, because when calculating you look at the forcing moves first, and the opponent overlooks them just as easily.

Typical is a move that takes away the enemy king's last flight square, cuts off a piece or brings one more piece into the attack. When a combination almost works, it is worth asking: is there a calm move after which the opponent can do nothing? Quiet moves decide endgames too, for example waiting moves that put the opponent in zugzwang.

## Trapped Pieces {trapped piece}

A piece that has no safe square left is *trapped*, and often it is lost even though it is not yet attacked. The most famous victims are bishops that take a pawn on the edge: after Bxa7 the move …b6 cuts off the bishop's way back, and the king or a rook comes to fetch it. Knights on the edge and queens that go pawn-hunting deep in the enemy camp are in the same danger.

@ 2kr3r/B1p2ppp/1p6/8/8/8/PPP2PPP/3R2K1 w - - 0 1 | b8 | c8b7 | The bishop on a7 is trapped: the king covers b8, and on b6 the bishop would be taken. With …Kb7 Black will fetch it.

So before you take a pawn deep in the enemy camp, ask how your piece will get back. Conversely, it pays to look for moves that take away an enemy piece's last squares.

## Typical Mating Patterns {mating pattern; back-rank mate; smothered mate; Arabian mate; Anastasia's mate; Boden's mate; epaulette mate}

Some mating patterns recur so often that a strong player recognizes them at a glance. They are the goal of many combinations: whoever knows the picture looks for the way to it.

@s 3R2k1/5ppp/8/8/8/8/8/6K1 | | | Back-rank mate
@s 6rk/5Npp/8/8/8/8/8/6K1 | | | Smothered mate

- *Back-rank mate*: the king is shut in behind its own pawns, and a rook or the queen mates on the back rank. A flight square, such as h3 or h6 at the right moment, prevents it.
- *Smothered mate*: a knight mates a king surrounded by its own pieces.

@s 7k/7R/5N2/8/8/8/8/6K1 | | | Arabian mate
@s 8/4N1pk/8/7R/8/8/8/6K1 | | | Anastasia's mate

- *Arabian mate*: rook and knight work together; the knight protects the rook and the flight square. It is described already in Arabic manuscripts of the Middle Ages.
- *Anastasia's mate*: a knight on e7 takes the squares g6 and g8 from the king, and a rook mates on the h-file. The name comes from a novel by Wilhelm Heinse from 1803.

@s 2kr4/p2n4/B1p5/8/5B2/8/8/6K1 | | | Boden's mate
@s 3rkr2/8/4Q3/8/8/8/8/4K3 | | | Epaulette mate

- *Boden's mate*: two bishops on crossing diagonals mate a king that has castled long. Named after Samuel Boden, who played it in 1853.
- *Epaulette mate*: the king's own rooks stand to its left and right like epaulettes and take away its flight squares.

@s 6k1/5pQp/5P2/8/8/8/8/6K1 | | | Mate with a pawn's support
@s 5rk1/5pp1/4p3/6NQ/8/8/5PPP/6K1 b - - 0 1 | h7 | | After the bishop sacrifice, Qh7# is threatened.

- *Mate with a pawn's support*: a pawn on f6 protects the queen on g7. Whoever has a pawn on f6 or f3 in front of the enemy king should always think of this picture.
- *The classic bishop sacrifice*: White takes on h7 with the bishop (Bxh7+ Kxh7), jumps to g5 with check and brings the queen to h5. It is also called the *Greek gift* and works only if the knight on f6 is missing, no defender safely controls g5, and the queen reaches h5 quickly.

## The Sacrifice {sacrifice; combination; Opera Game}

@ e2e4 e7e5 g1f3 d7d6 d2d4 c8g4 d4e5 g4f3 d1f3 d6e5 f1c4 g8f6 f3b3 d8e7 b1c3 c7c6 c1g5 b7b5 c3b5 c6b5 c4b5 b8d7 e1c1 a8d8 d1d7 d8d7 h1d1 e7e6 b5d7 f6d7 b3b8 d7b8 d1d8 | | | The Opera Game ended with 16.Qb8+ Nxb8 17.Rd8#.

A *combination* links several motifs, often with a *sacrifice*: you give up material on purpose to get more back or to give mate. The most famous example was played by Paul Morphy in 1858 in a box of the Paris Opera against the Duke Karl of Brunswick and Count Isouard: after a queen sacrifice he mated with his last rook.

Two kinds of sacrifice are distinguished. A *calculable* sacrifice leads in a clear sequence to mate or a gain of material; it is really an exchange with a delay. A *real* sacrifice, by contrast, gives material for advantages that cannot be calculated to the end: a lead in development, an open king, the initiative. The Austrian attacking player Rudolf Spielmann, who wrote a whole book on the sacrifice, is said to have remarked that he saw Alekhine's combinations just as well; he only never got the positions in which they were possible.

## Rescue at the Last Moment {perpetual check; stalemate trap}

@ 7k/5Q2/8/8/3q4/7p/r6P/7K w - - 0 1 | | f7g8 | White to move saves himself: 1.Qg8+! Kxg8, and White is stalemated.

Even a player in a bad position has tactical resources. The most important is *perpetual check*: if the enemy king cannot escape the checks, the game is drawn. Just as saving is a *stalemate trap*. If only one of your pieces can still move, you sacrifice exactly that piece so that the opponent must take it. After that you have no move left and are stalemated.

In the diagram Black is a rook up and winning. But the white king cannot move, and the pawn on h2 is blocked. After 1.Qg8+! Black must take the queen, and White is stalemated. Whoever is ahead should therefore check before every move whether it allows the opponent a stalemate or a perpetual check. Here you play White.

! play

## Calculation {calculation; candidate moves}

Whoever wants to play a combination must calculate it in the head, without touching the pieces. The Soviet grandmaster Alexander Kotov described a method for this that is still taught today:

- First look for all *candidate moves*, the moves that come into question at all, and note them in your head.
- Then calculate each branch once and thoroughly instead of jumping back and forth between the lines.
- At the end of every line, assess the position that arises and compare the results.
- Calculate forcing moves deeper than quiet ones: after a check the opponent has little choice, after a quiet move a great deal.

You must be able to picture the position at the end of a line as if it stood on the board. This ability grows with practice: with puzzles, with replaying games in your head and with solving studies. It is also a good habit, once you have found a winning move, to look once more for a better one. A saying attributed to Emanuel Lasker puts it this way: when you see a good move, look for a better one.

## Small Quiz

Eight positions in which a motif of this chapter decides. The puzzle does not tell you which one.

? r2q3k/pp4pp/8/6N1/8/8/PP3PPP/R5K1 w - - 0 1 | g5f7 | White wins material.
? r5k1/pp4pp/8/3q4/8/1P6/P3BPPP/R5K1 w - - 0 1 | e2c4 | White wins material.

? 4q3/8/8/4k3/8/8/5PPP/R5K1 w - - 0 1 | a1e1 | White wins material.
? r6k/pp4pp/7N/3Q4/8/8/5PPP/6K1 w - - 0 1 | d5g8 | White mates in two.

? 2rq2k1/5ppp/8/8/8/8/2Q2PPP/2R3K1 w - - 0 1 | c2c8 | White wins material.
? r6k/6pp/8/4N3/2Q5/8/6PP/7K w - - 0 1 | e5f7 | White mates in four.

? r1bBkb1r/pppn1ppp/8/3n4/3P4/8/PP2PPPP/R2QKBNR b KQkq - 0 7 | f8b4 | Black to play wins a piece.
? 2r1r1k1/1p3ppp/3p1b2/pq1P4/6Q1/5N2/PP2RPPP/4R1K1 w - - 2 19 | g4c4 | White to play. The black queen has too much to do.

# Strategy {strategy}

Strategy means: having a plan. A quip attributed to Savielly Tartakower puts it this way: tactics is knowing what to do when there is something to do; strategy is knowing what to do when there is nothing to do.

## The Elements of the Position {evaluation; Steinitz}

Wilhelm Steinitz, the first world champion, was the first to break a position down systematically into its elements. Whoever is to move and sees no tactics checks them one by one:

- **Material**: who has more, and what is it worth in this position?
- **King safety**: whose king is more exposed, who can attack?
- **Pawn structure**: where are the weaknesses, passed pawns, open files?
- **Piece activity**: which pieces stand well, which badly, who controls the important squares?
- **Space and center**: who has more freedom of movement?
- **Development**: who has more pieces in play, who has not castled yet?

From these elements Steinitz derived laws that still hold. An advantage usually arises from many small advantages accumulated one by one. Only the side with an advantage may attack, and it must, or the advantage is lost. The side at a disadvantage defends and waits for its chance. The *imbalance* of a position, such as bishop against knight or space against a solid structure, gives both sides their plan.

## The Center {center; space advantage; hypermodernism}

Whoever controls the center has more space and brings the pieces to both wings faster. Pieces in the middle are more mobile: a knight on e5 reaches eight squares, one on a1 only two. More space also means the opponent can regroup less easily.

The classical school around Siegbert Tarrasch demanded that the center be occupied with pawns. The *hypermoderns* of the 1920s, above all Aron Nimzowitsch and Richard Réti, showed that it can also be controlled from a distance, with fianchettoed bishops and knights, in order to attack a big pawn center later. Both views belong to every master's equipment today.

By the pawns in the center one distinguishes:

- The *open center*: the central pawns have been exchanged. Development and piece play count; bishops and rooks become strong.
- The *closed center*: the pawns are locked. Play shifts to the wings, knights gain in value, and plans ripen slowly.
- The *mobile center*: one side can advance its central pawns and push the opponent back; the other must attack them before they roll.
- The *tension center*: the pawns face each other without exchanging. Whoever releases the tension at the right moment often seizes the initiative.

@ d2d4 g8f6 c2c4 g7g6 b1c3 f8g7 e2e4 d7d6 g1f3 e8g8 f1e2 e7e5 e1g1 b8c6 d4d5 c6e7 | | c4c5 f7f5 | A closed center from the King's Indian Defense: White attacks on the queenside, Black on the kingside.

## Space and Development {development; initiative; tempo}

A *tempo* is a move. Whoever wastes tempi in the opening, for instance by moving the same piece several times, falls behind in development, and that takes its revenge above all in open positions. A lead in development is a passing advantage, though: it must be used before the opponent catches up, usually by opening the position.

Whoever has the *initiative* makes threats the opponent must answer; he sets the course of events. The initiative is often worth more than a pawn. A space advantage gives your own pieces room and cramps the enemy's. Whoever has little space should exchange pieces, for every piece exchanged makes the rest more mobile. Whoever has a lot of space avoids exchanges.

## King Safety {king safety; pawn storm}

In the opening and middlegame a king in the center of the board is in danger. After castling its pawns protect it. Do not push them without reason, for every pawn move creates holes into which enemy pieces can penetrate. Only in the endgame, when the queens are off, does the king become a strong, active piece.

If the sides have castled on opposite wings, tempo often decides: whoever throws his pawns at the enemy king first opens lines for rooks and queen. Such a *pawn storm* costs the attacker nothing, because the storming pawns do not protect his own king. If both sides have castled on the same wing, a pawn storm is risky, because it exposes your own king.

An old rule says: attack on the wing your pawn chain points to. A white chain d4 and e5 points to the kingside, and there lie White's chances. The opponent looks for counterplay on the other side.

## Opposite-side Castling {opposite-side castling}

When the kings have castled to different sides, one short and the other long, the game usually becomes sharp. Each side can push its pawns against the enemy king without exposing its own. A race begins: whoever first opens lines against the enemy king often wins the game.

In such positions every tempo counts for more than a pawn. You sacrifice material without hesitation to open a file, and you defend only as much as necessary, because every defensive move slows your own attack. A well-known example is the Yugoslav Attack against the Dragon Variation from the *Opening Lexicon*: White castles long and storms with the h- and g-pawns, while Black attacks on the queenside.

## Open and Closed Positions {open position; closed position}

How a position should be played depends above all on the center pawns. When they have been exchanged, the position is *open*: the lines are free, bishops and rooks come into their own, and a lead in development counts double, because the enemy king can be attacked quickly. Here every tempo matters, and tactics decide.

When the center pawns are locked against each other, the position is *closed*. Then knights are often better than bishops, the play is slower, and both sides maneuver behind their pawns. The pawn chains show the plan: you play on the wing your pawns point to, as White does on the kingside with pawns on d4 and e5, and you prepare a pawn break that opens lines where your own pieces stand better.

In between lie positions with *half-open* files, files on which only the opponent still has a pawn, such as the c-file for Black in the Sicilian Defense.

## The Pawn Structure {pawn structure; doubled pawns; isolated pawn; backward pawn; passed pawn; hanging pawns; pawn chain}

@ 8/5ppp/3p4/P7/4P3/2P5/2P3PP/8 | a5 c2 c3 e4 | | White has a passed pawn on a5, doubled pawns on c2 and c3 and an isolated pawn on e4.

"Pawns are the soul of chess," wrote François-André Danican Philidor in 1749. Because pawns cannot move back, every pawn structure lasts a long time and shapes the plans of both sides.

- *Doubled pawns* stand one behind the other on the same file and cannot protect each other. In return they often open a file for a rook.
- An *isolated pawn* has no pawns of its own on the neighboring files; it must be protected by pieces, and the square in front of it becomes a base for the opponent.
- A *backward pawn* has stayed behind its neighbors and cannot advance safely; the square in front of it often becomes the opponent's outpost.
- *Hanging pawns* are two pawns side by side, say on c4 and d4, without neighbors. They are mobile and control many squares, but when one advances, holes appear.
- A *passed pawn* has no enemy pawns in front of it, neither on its file nor on the neighboring files. Passed pawns must be pushed!

## The Isolated Queen's Pawn {isolani; blockade}

@ e2e4 c7c6 d2d4 d7d5 e4d5 c6d5 c2c4 g8f6 b1c3 e7e6 g1f3 f8e7 c4d5 f6d5 f1d3 b8c6 e1g1 e8g8 | d4 d5 e5 | | White has an isolated queen's pawn. He attacks; Black blockades the square d5.

One of the most important structures of chess strategy arises from many openings, such as the Queen's Gambit, the Caro-Kann Defense or the French. The white pawn on d4 has no neighbors. That has two sides.

For White: the pawn controls the squares e5 and c5, where his knights settle. The half-open c- and e-files belong to his rooks. White has more space and usually attacking chances on the kingside. Often he releases the tension with the break d4-d5, which opens the position at the right moment.

For Black: no white pawn can ever attack the square d5 in front of the pawn. There Black places a piece, best of all a knight, which *blockades* the pawn. With every exchange of pieces White's attacking power fades, and in the endgame the isolated pawn is only a weakness. Nimzowitsch summed it up: first restrain, then blockade, then destroy.

## Pawn Chains and the Minority Attack {pawn chain; minority attack; pawn majority}

@s e2e4 e7e6 d2d4 d7d5 e4e5 c7c5 c2c3 b8c6 g1f3 d8b6 | d4 | | French: Black attacks d4, the base of the white chain.
@s d2d4 d7d5 c2c4 e7e6 b1c3 g8f6 c1g5 f8e7 e2e3 e8g8 g1f3 b8d7 c4d5 e6d5 f1d3 c7c6 d1c2 f8e8 e1g1 d7f8 a1b1 | b2 b4 b5 | | The Carlsbad structure: White plans b4 and b5.

A *pawn chain* consists of pawns standing diagonally behind one another and protecting each other, such as d4 and e5. Nimzowitsch taught that a chain should be attacked at its *base*, the rearmost pawn, for if the base falls, the whole chain loses its hold. That is why in the French Defense Black attacks the pawn d4 with …c5, not the pawn e5.

A *pawn majority* exists when one side has more pawns on a wing than the other. A healthy majority can force a passed pawn, and a queenside majority is especially valuable in the endgame, because its passed pawn arises far away from the kings.

Surprisingly, one sometimes attacks with the *minority*. In the *minority attack* of the Carlsbad structure, White advances his two a- and b-pawns against Black's three a-, b- and c-pawns. After b4-b5 and the exchange on c6, Black is left with a weak pawn on c6 or d5, which the white pieces then besiege.

## Passed Pawns {passed pawn; blockade; outside passed pawn}

A passed pawn is the stronger the further it has advanced. A *protected* passed pawn is defended by a pawn of its own, *connected* passed pawns protect each other and together are hard to stop. An *outside* passed pawn stands far from the action and draws the enemy king away while your own king cleans up on the other wing.

Against a passed pawn the *blockade* helps: a piece places itself in front of it and stops it. The best blockader is the knight, because it loses none of its power in front of the pawn and jumps on from there. A queen or rook as blockader, on the other hand, is a waste.

## Weak Squares {weak square; hole; color complex}

A *weak square* is a square that can no longer be protected by a pawn of one's own. If it lies in your own half, it is also called a *hole*: an enemy piece can settle there for good. Holes arise from pawn moves, and because pawns do not move back, they remain forever.

If a bishop is missing, often all squares of its color become weak: one speaks of a weak *color complex*. Whoever exchanges his dark-squared bishop after …g6, for instance, must live with holes on f6 and h6 into which an enemy queen or knight penetrates.

## Good and Bad Bishops {bad bishop; bishop pair; opposite-colored bishops}

A bishop whose own pawns are fixed on its color is *bad*: it bites on granite. So put your pawns rather on the color your bishop does not control. Both bishops together, the *bishop pair*, are often stronger than bishop and knight in open positions, because together they control squares of both colors.

*Opposite-colored bishops* have two faces. In the middlegame they favor the attacker, for his bishop attacks squares the enemy bishop can never defend. In the endgame, by contrast, they often lead to a draw, even two pawns down, because the defender turns the squares of one color into a fortress.

## Bishop against Knight {bishop against knight}

Whether a bishop or a knight is stronger depends on the position. The bishop loves open positions with pawns on both wings, for it crosses the board in one move. The knight loves closed positions and firm bases; it can attack squares of both colors and jumps over pawn chains.

A good knight on an outpost against a bad bishop stuck behind its own pawns is the classic picture of a strategic advantage. Conversely, a bishop against a knight in an endgame with pawns on both wings is often decisively superior.

## Knights and Outposts {outpost}

@ r4rk1/pp3ppp/3p4/3N4/4P3/8/PPP2PPP/R4RK1 | d5 | | The knight on d5 stands on an outpost: the pawn e4 protects it, and no black pawn can drive it away.

Knights need firm bases. An *outpost* is a square in the enemy half that a pawn of your own protects and that no enemy pawn can attack any more. For a knight it is the ideal place. It is often worth investing many moves to bring a knight there, and exchanging beforehand an enemy piece that could control the same square.

@ e2e4 c7c5 g1f3 b8c6 d2d4 c5d4 f3d4 g8f6 b1c3 e7e5 d4b5 d7d6 c1g5 a7a6 b5a3 b7b5 g5f6 g7f6 c3d5 | d5 | | From the Sveshnikov Variation: the knight on d5 and the backward pawn d6 shape the game.

## Rooks and Open Files {open file; half-open file; seventh rank}

Rooks need open files, files without pawns. A *half-open* file has only enemy pawns; there the rook attacks a pawn. From an open file rooks often penetrate to the seventh rank, where they attack pawns and shut the enemy king in on the back rank. Two rooks on the seventh, the *pigs*, as chess slang has it, often decide the game.

If there is no open file, you create one, usually with a pawn lever. And if an open file belongs to both sides, it goes to whoever doubles rooks there first or controls the entry squares.

## Prophylaxis {prophylaxis}

Nimzowitsch called it *prophylaxis*: preventing the opponent's plans before he can carry them out. World champion Tigran Petrosian made a whole style of it, and Anatoly Karpov was a master of it as well. The basic question is: what would my opponent do if it were his move now? Often the best move is one that thwarts this plan instead of pursuing one's own.

A small example is the flight square h3, which prevents a back-rank mate and at the same time denies the square g4 to the enemy pieces. A large example is a knight that takes a long road to occupy a square through which the opponent would otherwise break in.

## The Worst Piece {worst piece}

When neither an attack nor a combination is in sight, a simple question helps: which of my pieces stands worst? A bishop behind its own pawns, a knight on the rim, a rook that is not yet in play. Bring that piece to a better square, and often the plan for the next moves follows from it.

Ask the same question about your opponent: which of his pieces is weak, and how do I keep it from improving? Many grandmasters win their games not with spectacular sacrifices but by improving their pieces move by move until the opponent has no good moves left.

## Exchanges and the Plan {trading pieces; plan; principle of two weaknesses}

Whoever has more material should exchange pieces, but not pawns: the emptier the board, the more clearly the advantage counts. Whoever is at a disadvantage avoids exchanges and seeks complications. Trade your bad pieces for your opponent's good ones, and trade the pieces that defend his weaknesses. Keep the pieces that attack.

Every move should serve a plan: create a weakness and attack it, open a file, improve your own pieces. The question "Which is my worst piece?" often leads to the best move. A plan grows out of the position: where are the weaknesses? Which squares do I need? Where do my pieces belong?

A single weakness can often be defended. The *principle of two weaknesses* says: whoever creates a second weakness on the other wing overloads the defense, for the enemy pieces cannot be in two places at once. Connected with it is a principle made famous by the trainer Mikhail Shereshevsky in his book on endgame strategy: do not hurry! Whoever has the advantage improves his position calmly before striking the decisive blow and gives the opponent no counterchances.

> A saying attributed to Nimzowitsch runs: the threat is stronger than its execution. A threat ties the opponent down; a threat carried out sets him free.

## The Exchange Sacrifice {exchange sacrifice}

Giving up a rook for a bishop or knight is called an *exchange sacrifice*. Tactically it serves to open an attack or to strip the king of its cover. But there is also the positional exchange sacrifice: you give the exchange because the minor piece will then be stronger than the rook, for instance a knight on an outpost that cannot be attacked, or because the enemy pawn structure is wrecked.

A master of this art was Tigran Petrosian. In the Candidates Tournament at Zurich in 1953, against Samuel Reshevsky, he offered the exchange with 25…Re6 in order to bring his knight to d5 and blockade the white center pawns. Ever since, the move has been a model of a sacrifice that brings not an attack but a better position.

## From Middlegame to Endgame {simplification}

Many games are decided in the transition to the endgame. Before you exchange, picture the endgame that results: is the king active? Is there an outside passed pawn? Is the bishop good or bad? An extra pawn almost always wins a pawn endgame, often not a rook endgame, and rarely one with opposite-colored bishops.

Whoever has an advantage simplifies into an endgame he knows for sure. That is why studying endgames pays even for players who prefer to attack: whoever knows which endgames are won also knows which exchanges to aim for in the middlegame. More on this in the *Endgame Primer*.
`,
    },
    endgame: {
      title: 'The Endgame Primer',
      subtitle: 'Basic Mates · Pawns · Rooks',
      short: 'Endgame',
      preface: `
# Preface

The endgame shows what an advantage is worth. This primer explains the positions and rules every chess player should know: how to mate with a queen or a rook, when a pawn can run home on its own, what the opposition is about, and how to win or hold rook endings. Then come the endings with minor pieces, queen against rook, fortresses in which the weaker side saves itself, and famous studies, the works of art of the endgame.

Under some diagrams you will find *Play it out against the computer*. It puts the position on the board, and you play it out against the strongest computer opponent, who defends stubbornly and attacks precisely. These practice games do not count in your statistics.
`,
      text: `
# The King in the Endgame {endgame}

Once the queens and most pieces are exchanged, the endgame begins. Now different laws apply than in the middlegame:

- The king becomes a fighting piece. Bring it to the center and to the pawns.
- Passed pawns must be pushed: a pawn that no enemy pawn can stop any more is often worth as much as a piece.
- Whoever is ahead in material trades pieces, not pawns; whoever is behind trades pawns.
- Stalemate is the last resort of the weaker side. Whoever is winning keeps an eye on the enemy king's flight squares.
- Do not hurry: in the endgame little runs away. Whoever has the advantage first improves king and pieces before seeking the decision.

One idea keeps returning in the endgame: *zugzwang*. That is the name for a position in which the side to move would rather not move at all, because every move worsens its position. In the middlegame zugzwang is rare; in endgames with few pieces it decides whole games.

# The Basic Mates {basic mates}

King and queen or king and rook always mate a lone king, but only at the edge of the board. The art lies in driving it there.

## Mate with the Queen {queen mate}

@ 8/8/8/4k3/8/8/8/3QK3 w - - 0 1 | | | White to move mates in at most ten moves.

The queen hems the king in: it stands a knight's move away from it and follows it, so that its cage gets smaller with every move. Once it is at the edge, your own king comes up until the queen can mate, protected by the king or on the edge rank.

! play

@s 4k3/4Q3/4K3/8/8/8/8/8 | | | Mate at the edge.
@s k7/8/1Q6/8/8/8/8/K7 | | | Careful: with Black to move it is stalemate.

When the king has only one or two squares left, stalemate looms. Always leave it a move until your own king has arrived.

## Mate with the Rook {rook mate}

@ 8/8/8/4k3/8/8/8/R3K3 w - - 0 1 | | | White to move: the rook cuts off, the king pushes.

The rook alone can only cut the king off, not push it back; your own king does that. It places itself opposite the enemy king with one square between them, and the rook gives check: the king must go back a rank. If it has no move just then, the rook makes a waiting move. At the edge, the check on the edge rank is mate. With exact play it takes at most 16 moves.

! play

@ R3k3/8/4K3/8/8/8/8/8 | | | Rook mate: the rook controls the eighth rank, the king the flight squares.

## Two Bishops {bishop pair; two knights}

@ 7k/8/4BBK1/8/8/8/8/8 | | | Mate with two bishops.

Two bishops together with the king mate as well: side by side they form a wall the enemy king cannot cross, and with every move they push this wall a little further. The mate succeeds only in a corner and takes at most 19 moves with exact play.

Two knights alone, by contrast, cannot force mate: the defending king always escapes, or it is stalemated. Curiously this changes when the defender still has a pawn, for then he has moves and can no longer be stalemated. The Russian study composer Alexei Troitzky examined at the beginning of the 20th century how far this pawn may have advanced; his limit is called the *Troitzky line*.

## Bishop and Knight {bishop and knight; W maneuver}

@ 8/8/8/4k3/8/8/8/2B1KN2 w - - 0 1 | | | White to move wins, but only in a light-squared corner. It can take up to 33 moves.

The hardest basic mate: king, bishop and knight mate only in a corner of the color the bishop controls. First the king is driven to the edge. If it flees into the wrong corner, it must be driven along the edge into the right one. For this there is a sequence in which the knight draws a W on the board: the *W maneuver*.

Whoever has once won this endgame against a good defender understands how king, bishop and knight must work together. It rarely occurs in tournament practice, yet even grandmasters have spoiled it. The fifty-move rule is a real opponent here.

! play

# Pawn Endgames {pawn ending}

When only kings and pawns are left, a single tempo often decides. Pawn endgames can be calculated more precisely than any other phase of the game, and whoever masters them knows in every simplification whether it wins. One extra pawn is almost always enough here.

## The Rule of the Square {rule of the square; passed pawn}

@ 8/8/8/5k2/P7/8/8/7K w - - 0 1 | a4 e4 e8 a8 | a4a8 | White to move: the king is outside the square, the pawn queens.

Can a king still catch a passed pawn? Imagine a square, one side of which runs from the pawn to its queening square. If the king can step into this square with its move, it catches the pawn; otherwise the pawn runs through. If the side with the pawn is to move, the king must already stand inside. A pawn on its starting rank counts, because of the double step, as if it stood one square further.

In the diagram the square runs from a4 to e8. With Black to move the king would step in with Ke5; with White to move it is too late for that.

! play

## The Opposition {opposition; key square; distant opposition}

@ 4k3/8/4K3/4P3/8/8/8/8 w - - 0 1 | d6 f6 | | White to move wins with Kd6 or Kf6.

When the kings face each other on a file with one square between them, the one *not* to move has the *opposition*: the other must step aside and give way.

With king and pawn against king, the side whose king gets in front of the pawn wins. The decisive squares, the *key squares*, lie two ranks in front of the pawn; once the pawn is on the fifth or sixth rank, the squares directly in front of it count too. If the king reaches one of them, the game is won. In the diagram it stands on one already: after 1.Kd6 Kd8 2.e6 Ke8 3.e7 Kf7 4.Kd7 the pawn queens.

! play

When the kings stand on a file with three or five squares between them, one speaks of the *distant opposition*. It too belongs to the side not to move, and whoever holds it can turn it into a close opposition with every step. There is also diagonal opposition. Common to all forms: the distance is odd, and the other side must move.

## Zugzwang and Triangulation {zugzwang; triangulation; mutual zugzwang}

In some positions whoever is to move loses, no matter which side: a *mutual zugzwang*. Whoever has the choice then tries to pass the move to the opponent. A pawn that can still advance a square is a valuable *spare tempo* for this.

If there are no pawn moves left, *triangulation* often helps: your king walks a triangle in three moves and stands on the same square again, while the enemy king, whose squares are more limited, needs only two moves for the same return or cannot step aside at all. After the triangle the same position has arisen, but with the opponent to move.

## The Outside Passed Pawn {outside passed pawn}

@ 8/6pp/8/4k3/P7/4K3/6PP/8 w - - 0 1 | a4 | | White has an outside passed pawn and wins.

A passed pawn far away from the other pawns is usually decisive in a pawn endgame. The enemy king must stop it and in doing so moves away from its own pawns. Meanwhile the king of the stronger side marches to the other wing and cleans up there. Often one even sacrifices the outside passed pawn just to lure the enemy king away.

In the diagram White advances the a-pawn. The black king catches it but then stands in the corner, while the white king takes the pawns on g7 and h7 and queens a pawn itself.

! play

## The Breakthrough {breakthrough}

@ 7k/ppp5/8/PPP5/8/8/8/7K w - - 0 1 | | b5b6 | White to move breaks through: 1.b6!

Three pawns against three on neighboring files, and both kings far away: the side whose pawns have already reached the fifth rank wins with a *breakthrough*. After 1.b6! Black takes with one of the two pawns. 1…axb6 is met by 2.c6! bxc6 3.a6, 1…cxb6 by 2.a6! bxa6 3.c6, and in both cases a white pawn reaches the queening square before the black king arrives.

! play

## The Rook's Pawn {rook's pawn}

@ k7/8/K7/P7/8/8/8/8 | | | Draw: the black king does not leave the corner.

With a pawn on the a- or h-file these rules no longer help: if the defending king reaches the corner in front of the pawn, it cannot be driven out without being stalemated. The endgame is a draw. It is even enough for the defending king to control the squares in front of the pawn, say on c7 or c8 against a pawn on a5.

## The Protected Passed Pawn {protected passed pawn}

A passed pawn defended by a pawn of its own is called a *protected passed pawn*. In a pawn ending it is worth its weight in gold: the enemy king cannot take it, because the square is covered, and yet it may never stray far from it, or the pawn runs. The king is tied to it as if by a chain.

Your own king, meanwhile, is free. It walks over to the other wing and takes the pawns there while the enemy king can only watch. That is why a protected passed pawn is often worth more than an extra pawn elsewhere. Whoever faces one must attack the pawn that guards it or create a passed pawn of their own before the enemy king reaches their pawns.

## Shouldering {shouldering}

In a race the kings can block each other's way. A king that steps into the path of the enemy king, so that it has to make a detour, *shoulders* it away. Since a detour costs moves, shouldering often decides pawn endings: the defending king arrives one move too late.

The same idea works in rook endings, where the rook drives the enemy king to the wrong side with a check, and in races between two passed pawns. A king's path across the board is often surprisingly flexible: the Réti study that follows shows how a king can pursue two goals at once along a diagonal without losing any time.

## The Réti Study {Réti study; study}

@ 7K/8/k1P5/7p/8/8/8/8 w - - 0 1 | | h8g7 | White to move draws, although he cannot catch the black pawn.

In 1921 Richard Réti published a study that looks like a conjuring trick. The white king stands far outside the square of the pawn on h5, and the black king guards the white pawn. But the king moves diagonally, and on the diagonal it pursues two goals at once: 1.Kg7! h4 2.Kf6 Kb6 3.Ke5! Now it either catches the h-pawn or supports its own pawn: 3…h3 4.Kd6 h2 5.c7 h1Q 6.c8Q with a draw, and 3…Kxc6 is met by 4.Kf4, and the king is inside the square.

The lesson of the study: a king on the diagonal advances just as fast as on a straight line, and on the way it can create threats in two directions. Here you play White and must find the draw.

! play

## Small Quiz

Four pawn endgames in which exactly one move reaches the goal.

? 8/8/8/4k3/8/3K4/4P3/8 w - - 0 1 | d3e3 | White to move wins.
? 8/8/8/7k/8/1P6/8/7K w - - 0 1 | b3b4 | White to move wins.

? 7k/ppp5/8/PPP5/8/8/8/7K w - - 0 1 | b5b6 | White to move wins.
? 7K/8/k1P5/7p/8/8/8/8 w - - 0 1 | h8g7 | White to move draws.

# Minor Piece Endgames {minor piece ending}

In endgames with bishops and knights, the pawn structure matters most: it decides which piece is strong and which is weak. The king is even more important here than in rook endgames, for the minor pieces alone can hardly stop an active king.

## Bishop against Knight {bishop against knight}

With pawns on both wings the bishop is usually superior to the knight: it switches from one wing to the other in one move, while the knight needs three or four moves for that. A passed pawn on the edge is especially unpleasant for the knight, for there it has few squares from which to stop it.

If all pawns are on one wing or the position is closed, the knight becomes equal or even stronger, above all against a bad bishop whose own pawns are fixed on its color. Whoever has the bishop therefore puts his pawns on the other color, and whoever has the knight tries to fix the enemy pawns on the bishop's color.

## Opposite-colored Bishops {opposite-colored bishops}

If each side has only one bishop, and they run on different colors, the endgame is often drawn even two pawns down. The defender puts king and bishop on the squares in front of the pawns that his bishop controls, and no enemy piece gets past them. The stronger side has winning chances mainly with two passed pawns far apart: then one bishop cannot stop both and the king cannot be everywhere at once.

## Same-colored Bishops {same-colored bishops}

When both bishops run on the same color, they fight for the same squares, and an extra pawn wins far more often than with opposite-colored bishops. A bishop attacks the enemy pawns that stand on its color; so you put your own pawns on the other color, where the enemy bishop cannot reach them.

With bishop and one pawn against bishop, the defender usually draws if his king stands in front of the pawn on a square the enemy bishop cannot attack: from there it cannot be driven away. If the king is not in front of the pawn, the attacker tries to push the enemy bishop off the diagonal on which it stops the pawn, often by putting his own bishop in its way.

## Knight Endgames {knight ending}

Mikhail Botvinnik said that knight endgames are really pawn endgames. What he meant: as in pawn endgames, king position, tempo and passed pawns decide, and an extra pawn usually wins. A knight needs many moves to switch sides, and against a far-advanced passed pawn it is often helpless. In return, knights allow surprising forks that no other combination of pieces offers.

## Knight against Pawns {knight against pawn}

A knight stops a lone passed pawn if it reaches a square in front of it in time; once it stands in front of the pawn, it is hard to drive away. It has the most trouble with a rook's pawn: on the edge it has few squares, and a pawn on the seventh rank supported by its king often cannot be held.

Against two connected passed pawns a knight on its own is usually helpless, against two widely separated ones even more so. Here the king must help. The reverse also holds: against a knight, create passed pawns on both wings or on the edge, where the knight is slowest. It needs many moves to get from one wing to the other, and in the endgame those are exactly the moves it lacks.

# Rook Endgames {rook ending}

Rook endgames are the most common endgames of all; roughly every second game that reaches an endgame ends up in one. A quip attributed to Savielly Tartakower says all rook endgames are drawn. It is not quite like that, but an extra pawn is often not enough here. Two positions you must know: one for winning, the other for holding.

## The Lucena Position {Lucena position; building a bridge}

@ 1K1k4/1P6/8/8/8/8/r7/2R5 w - - 0 1 | | | White to move wins by building a bridge.

The white king stands in front of its pawn on the seventh rank, its rook cuts off the black king, and the black rook holds the white king with checks. White wins by building a *bridge*: 1.Rd1+ Ke7 2.Rd4! The rook goes to the fourth rank. Now the king steps out, and against the checks from the side the rook interposes: 2…Ra1 3.Kc7 Rc1+ 4.Kb6 Rb1+ 5.Kc6 Rc1+ 6.Kb5 Rb1+ 7.Rb4.

! play

## The Philidor Position {Philidor position}

@ 3k4/8/r7/3PK3/8/8/8/7R b - - 0 1 | | | Black to move draws.

The defending king stands in front of the pawn, its rook on the third rank as seen from it. There it keeps the white king out: as long as the pawn does not advance, the rook waits on this rank. If the pawn moves to the sixth rank, the rook goes all the way back at once and gives check after check, for now the white king finds no shelter in front of it. Here you play Black.

! play

## The King Cut Off {king cut off}

If the defending king cannot get in front of the pawn, everything depends on how far it is cut off. If the enemy rook stands on a file between it and the pawn, a king cut off by one file usually still arrives in time. If it is cut off by two files or more, a pawn already on the fourth rank as a rule wins: the white king escorts it forward, and in the end the Lucena position arises.

Cutting off along a rank is just as important. If the defending king stands on the fifth rank and the pawn is still on the second, a rook on the fourth rank can keep the king away from the pawn for a long time.

## The Short Side and the Long Side {short side; long side}

A pawn divides the board into a short side and a long side. A pawn on the e-file, for example, has three files of room towards the h-file and four towards the a-file. The defending king belongs on the short side, the defending rook on the long side: only from a great distance can it check from the side without the enemy king attacking it. As a rule of thumb, at least three files should lie between rook and pawn.

## Rooks Belong Behind Passed Pawns {Tarrasch rule}

A rook behind a passed pawn gets stronger with every step of the pawn, a rook in front of it weaker and weaker. That holds for your own passed pawns as well as for the opponent's; after the teacher Siegbert Tarrasch it is called the *Tarrasch rule*. In addition: an active rook that attacks and gives check is often worth a pawn in the endgame. A passive rook that only defends a pawn, on the other hand, often loses the whole game.

## The Rook on the Seventh Rank {seventh rank}

A rook that breaks into the seventh rank is one of the strongest weapons in the endgame. There stand the enemy pawns that have not yet moved, and it attacks them from the side, where they can only defend one another. At the same time it shuts the enemy king in on the back rank. Two rooks on the seventh rank are often decisive: they win the pawns one after another, force a perpetual check or mate the trapped king.

That is why it often pays to give up a pawn if your rook reaches the seventh rank in return. The defender, for his part, tries to secure the seventh rank with his rook or king before the opponent gets there.

## Rook against Pawn {rook against pawn}

A rook almost always beats a lone pawn if its own king arrives in time. It becomes problematic when the pawn has already advanced far and its king escorts it while one's own king stands far away. Then every tempo counts. A useful trick is shouldering away: the rook gives check and forces the enemy king to step aside, away from the square one's own king is heading for.

## A Pawn Up {extra pawn}

With four pawns against three on the same wing, a rook endgame is usually drawn if the defender plays accurately. Three against two on one wing is often held as well. The chances are much better if the extra pawn is a passed pawn on the other wing. Then it ties down the enemy rook, and one's own king penetrates the position.

If the passed pawn is on the edge and one's own rook in front of it, say the pawn on a6 and the rook on a8, the opponent defends with his rook from the side, on the sixth rank behind the pawn. This defense is named after the Czech study composer Josef Vančura, who described it in 1924.

## Two Connected Passed Pawns against a Rook {connected passed pawns}

Two connected passed pawns are a match for a rook if they are far enough advanced and the enemy king is far away. A rule of thumb: two connected passed pawns on the sixth rank beat a rook on its own, for as soon as one of them steps onto the seventh rank, the rook can stop it only by giving itself up.

Further back the rook usually wins: it attacks the pawns from behind or from the side and forces them to advance one at a time until its king comes to help. With his king in front of the pawns, the defender often holds even against pawns on the fifth rank. As so often in the endgame, the position of the kings decides.

# Queen and Rook against Less {queen against pawn; queen against rook}

Some endgames with a large material advantage are harder than they look.

## Queen against Pawn {queen against pawn}

@s 6Q1/6K1/8/8/8/8/3pk3/8 w - - 0 1 | | | Against the d-pawn the queen wins.
@s 6Q1/6K1/8/8/8/8/1kp5/8 w - - 0 1 | | | Against the c-pawn on the seventh rank it is only a draw.

If a pawn, escorted by its king, stands on the second-to-last rank, the queen wins against a center or knight's pawn: with checks and pins it forces the king in front of the pawn, and each time one's own king gains a move to come closer. Against a bishop's or rook's pawn this does not work, because the defending king goes into the corner, where capturing the pawn stalemates it. If one's own king is close enough, one wins there too.

## Queen against Rook {queen against rook}

The queen wins against the rook, but it is one of the hardest tasks of the endgame. The rook stays near its king, and the queen must drive the two apart with checks and double attacks. Philidor showed as early as 1777 the position everything leads to: the defending king at the edge, the rook in front of it, and the queen forces the rook with a waiting move to separate from its king.

## Rook against a Minor Piece {rook against bishop; rook against knight}

A rook against a lone bishop or knight is usually a draw. Against the bishop the king flees into the corner whose color the bishop does not control: in the other corner mate threatens. Against the knight the king stays in the center if possible, and the knight keeps close to it; at the edge or in the corner the knight is easily trapped.

# Queen Endgames {queen ending}

When only the queens and a few pawns remain, two things matter above all: passed pawns and the safety of the kings. The queen is so mobile that it can intervene almost anywhere; a single far-advanced passed pawn ties down the enemy queen. More important than an extra pawn is often whose passed pawn is further advanced and whose king is better sheltered.

## Perpetual Check {perpetual check}

The defender's strongest weapon in a queen ending is *perpetual check*: the queen gives check after check, and the enemy king finds no shelter. If it cannot escape the checks, the game is drawn, because sooner or later the position repeats. Whoever is ahead therefore looks after his king first. A few pawns of your own to hide behind are worth more in a queen ending than an extra pawn on the board.

## Queen and Pawn against Queen {cross-check}

With queen and pawn against queen, the position of the defending king decides. If it stands in front of the pawn, the game is usually drawn. If it is far away, the stronger side has good winning chances, but the road is long: with every step of the pawn the king must escape the checks. The *cross-check* helps here: a check is blocked by the queen, which gives check itself as it steps in between. Then the enemy queen must exchange or stop checking.

Surprisingly, the king often seeks shelter not beside its own pawn but near the enemy king. There the enemy queen can hardly give check any more without allowing a cross-check.

# Small Fortresses {fortress}

Sometimes the weaker side holds the draw despite less material, because the opponent can no longer break into its position. This is called a *fortress*.

## The Wrong Bishop {wrong bishop}

@ 7k/8/8/7P/2B5/8/8/6K1 | h8 | | The bishop does not control the queening square h8: a draw.

With bishop and rook's pawn you only win if the bishop controls the queening square. If it is of the other color, the enemy king entrenches itself in the corner, and it is a draw, even with several pawns on the same rook's file.

## Not Enough to Mate {insufficient material}

King and knight or king and bishop cannot give mate, and two knights cannot force mate either. Whoever exchanges into such an endgame saves the draw. If neither side can mate any more, Marble Chess ends the game by itself.

# Studies {study}

A *study* is a composed position in which one side wins or draws by a surprising, unique way. Studies are the art form of the endgame: they show ideas in pure form, and whoever solves them trains calculation better than with any other exercise.

## The Saavedra Position {Saavedra position; underpromotion}

@ 8/8/1KP5/3r4/8/8/8/k7 w - - 0 1 | | c6c7 | White to move wins.

The most famous study in chess history arose in Glasgow in 1895. Georges Barbier had published the position as a draw, but the Spanish priest Fernando Saavedra found the win: 1.c7 Rd6+ 2.Kb5 Rd5+ 3.Kb4 Rd4+ 4.Kb3 Rd3+ 5.Kc2. Now the pawn seems to queen, but 5…Rd4! sets a trap: after 6.c8Q? Rc4+! 7.Qxc4 Black is stalemated.

So White promotes to a rook: 6.c8R!! Now 7.Ra8 mate is threatened, Black must play 6…Ra4, and after 7.Kb3! both mate on c1 and the capture of the rook are threatened. Such an *underpromotion* to a weaker piece rarely occurs in games; in studies it is a favorite motif.

! play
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

The opening is the phase in which both sides bring their pieces into play. More important than memorized move orders are its principles and plans; whoever understands them finds their way even in unfamiliar positions.

## Principles {development; center}

- Occupy or control the center, the squares e4, d4, e5 and d5.
- Develop knights and bishops first, and move each piece only once if you can.
- Bring your king to safety by castling.
- Do not bring the queen out too early.
- Connect the rooks and put them on open files.
- Do not grab a pawn at any price if your opponent gains development for it.

Every opening has a code from the *Encyclopaedia of Chess Openings* (ECO), for example C60 for the Ruy Lopez. The following chapters present the most important openings with their main lines and plans; the appendix lists all openings with a diagram and their moves.

## How to Learn an Opening {repertoire; opening trainer}

A *repertoire* is the selection of openings you play yourself: a first move with its follow-ups as White, and as Black one answer each to 1.e4 and to 1.d4. For each opening, learn the ideas first: where do the pieces belong, which pawn break frees the game, where do you attack? Then replay master games in your opening, and after each of your own games check where you left the theory. Whoever understands the plans needs to memorize far less.

The *opening trainer* helps with this. Under every line in this book you find *Play as*: it starts a game against the computer with exactly these moves. *Practise as* starts the trainer. It shows you the moves of your side on the board, you play them after it, and right away it asks them again without help; the book plays the opponent’s replies. The line goes into your repertoire, a tick marks it here in the book, and it comes back in the training: played without a mistake after a day, then after three days, a week and later and later, after a mistake the very next day. What is due is shown in the training under *Opening trainer*.

# Open Games {open games}

After 1.e4 e5 come the *open games*. Both sides have advanced a center pawn, the bishops' diagonals are free, and the position often opens early. The fight turns around the pawn on e5, which White usually attacks with 2.Nf3, and around the point f7.

## The Italian Game {Italian Game; Giuoco Piano; Evans Gambit; Two Knights Defense}

**Italian Game** (C50): 1.e4 e5 2.Nf3 Nc6 3.Bc4. The bishop aims at f7, the weakest point in Black's camp. It is one of the oldest openings; Greco already played it in the 17th century.

**Giuoco Piano** (C53): 1.e4 e5 2.Nf3 Nc6 3.Bc4 Bc5 4.c3. White prepares d4 and wants to build a big pawn center. Today masters prefer the quiet *Giuoco Pianissimo* with 4.d3: White forgoes an immediate fight, maneuvers with Nbd2-f1-g3 and attacks later on the kingside or with d4.

**Evans Gambit** (C51): 1.e4 e5 2.Nf3 Nc6 3.Bc4 Bc5 4.b4. White sacrifices a pawn to gain time for the center with c3 and d4. Anderssen's Evergreen Game began this way, and Kasparov brought the gambit out once more in 1995.

@s e2e4 e7e5 g1f3 b8c6 f1c4 f8c5 c2c3 | | | Giuoco Piano
@s e2e4 e7e5 g1f3 b8c6 f1c4 g8f6 | | | Two Knights Defense

**Two Knights Defense** (C55): 1.e4 e5 2.Nf3 Nc6 3.Bc4 Nf6. Black develops and attacks e4. After 4.Ng5 d5 5.exd5 the best is 5…Na5 (C58): Black gives up a pawn for quick development. Whoever plays 5…Nxd5? instead risks the *Fried Liver Attack* (C57) after 6.Nxf7 Kxf7, in which the black king is chased into the open.

## The Ruy Lopez {Ruy Lopez; Berlin Defense; Marshall Attack}

**Ruy Lopez** (C60): 1.e4 e5 2.Nf3 Nc6 3.Bb5. White attacks the defender of the pawn on e5 but does not yet threaten to win it, for after Bxc6 and Nxe5 Black regains the pawn with …Qd4. The pressure on the center, however, lasts the whole game. For over a hundred years the Ruy Lopez has been the most important opening of the world's elite.

**Closed Ruy Lopez** (C92): 1.e4 e5 2.Nf3 Nc6 3.Bb5 a6 4.Ba4 Nf6 5.O-O Be7 6.Re1 b5 7.Bb3 d6 8.c3 O-O 9.h3. White holds the center with c3, d4 and h3, brings the knight via d2 and f1 to g3 and attacks on the kingside; Black plays on the queenside with …Na5, …c5 and …Qc7, as in the Chigorin Defense (C96). The games are long and full of maneuvering.

@s e2e4 e7e5 g1f3 b8c6 f1b5 | | | Ruy Lopez
@s e2e4 e7e5 g1f3 b8c6 f1b5 a7a6 b5a4 g8f6 e1g1 f8e7 f1e1 b7b5 a4b3 d7d6 c2c3 e8g8 h2h3 | | | Closed Ruy Lopez

**Berlin Defense** (C65): 1.e4 e5 2.Nf3 Nc6 3.Bb5 Nf6. After 4.O-O Nxe4 5.d4 Nd6 6.Bxc6 dxc6 7.dxe5 Nf5 8.Qxd8+ Kxd8 comes the *Berlin Wall* (C67): the queens are off, Black has the bishop pair but doubled pawns and a king in the center. Kramnik set it against Kasparov in their world championship match of 2000, and Kasparov could not crack it; since then it has been regarded as one of the most reliable answers to 1.e4.

**Marshall Attack** (C89): 1.e4 e5 2.Nf3 Nc6 3.Bb5 a6 4.Ba4 Nf6 5.O-O Be7 6.Re1 b5 7.Bb3 O-O 8.c3 d5. Black sacrifices a pawn for a dangerous attack on the white king. Frank Marshall is said to have saved it for years for Capablanca, who nevertheless refuted it in 1918; today the sacrifice is considered sound.

**Exchange Variation** (C68): 1.e4 e5 2.Nf3 Nc6 3.Bb5 a6 4.Bxc6 dxc6. White gives up the bishop pair to damage Black's pawn structure: in the endgame White's kingside majority can create a passed pawn, Black's queenside majority cannot. Fischer played it with great success.

**Open Ruy Lopez** (C80): 1.e4 e5 2.Nf3 Nc6 3.Bb5 a6 4.Ba4 Nf6 5.O-O Nxe4. Black takes the pawn on e4 and later gives it back in order to develop his pieces quickly.

## More Open Games {Scotch Game; Petrov's Defense; King's Gambit; Vienna Game; Four Knights Game}

**Scotch Game** (C45): 1.e4 e5 2.Nf3 Nc6 3.d4 exd4 4.Nxd4. White opens the center at once and gets free piece play; Kasparov made it fashionable again in the 1990s. With 4.Bc4 instead of 4.Nxd4 it becomes the *Scotch Gambit* (C44).

**Petrov's Defense** (C42): 1.e4 e5 2.Nf3 Nf6. Black counterattacks instead of defending. After 3.Nxe5 he must first play 3…d6: the immediate 3…Nxe4? fails to 4.Qe2, and after 4…Nf6?? 5.Nc6+ wins the queen by discovered check. The Petrov is considered especially solid and drawish.

**King's Gambit** (C30): 1.e4 e5 2.f4. White sacrifices a pawn to open the f-file and occupy the center with d4. After 2…exf4 (C33) wild positions arise; Black can also decline with 2…d5 (C31), the *Falkbeer Countergambit*, or quietly with 2…Bc5. In the 19th century the King's Gambit was the opening par excellence.

@s e2e4 e7e5 g1f3 b8c6 d2d4 e5d4 f3d4 | | | Scotch Game
@s e2e4 e7e5 f2f4 | | | King's Gambit

**Vienna Game** (C25): 1.e4 e5 2.Nc3. White protects e4 and prepares f4, a King's Gambit with more preparation.

**Four Knights Game** (C47): 1.e4 e5 2.Nf3 Nc6 3.Nc3 Nf6. Both sides develop their knights symmetrically; quiet, but full of traps for the careless.

**Philidor Defense** (C41): 1.e4 e5 2.Nf3 d6. Black protects e5 with a pawn but stands somewhat cramped.

# Semi-Open Games {semi-open games}

If Black answers 1.e4 with something other than 1…e5, the games are called *semi-open*. Usually an unbalanced center arises, and Black seeks counterplay somewhere other than where White plays.

## The Sicilian Defense {Sicilian Defense; Najdorf Variation; Dragon Variation; Scheveningen Variation; Sveshnikov Variation}

**Sicilian Defense** (B20): 1.e4 c5. The most popular answer to 1.e4. Black fights for d4 with a wing pawn; after 2.Nf3 and 3.d4 he trades his c-pawn for White's d-pawn and then has two center pawns against one. White gets a lead in development and space, Black the half-open c-file and counterplay on the queenside. Often the two sides castle on opposite wings, and whoever attacks first wins.

**Najdorf Variation** (B90): 1.e4 c5 2.Nf3 d6 3.d4 cxd4 4.Nxd4 Nf6 5.Nc3 a6. The little pawn move keeps the white pieces away from b5 and prepares …e5 or …e6 and …b5. Fischer and Kasparov played it all their lives; it is considered the most deeply researched opening of all. Against 6.Be3 Black often answers 6…e5, against 6.Bg5 6…e6 with the Poisoned Pawn …Qb6.

**Dragon Variation** (B70): 1.e4 c5 2.Nf3 d6 3.d4 cxd4 4.Nxd4 Nf6 5.Nc3 g6. The bishop on g7 works along the long diagonal like a fire-breathing dragon. In the *Yugoslav Attack* with Be3, f3, Qd2 and Bc4 (B77) White castles long and storms with the pawns to h4 and h5; Black replies with an attack along the c-file, often with the exchange sacrifice …Rxc3.

@s e2e4 c7c5 g1f3 d7d6 d2d4 c5d4 f3d4 g8f6 b1c3 a7a6 | | | Najdorf Variation
@s e2e4 c7c5 g1f3 d7d6 d2d4 c5d4 f3d4 g8f6 b1c3 g7g6 | | | Dragon Variation

**Scheveningen Variation** (B80): 1.e4 c5 2.Nf3 d6 3.d4 cxd4 4.Nxd4 Nf6 5.Nc3 e6. A small but tough center with the pawns on d6 and e6; White often attacks with g4 and g5, the *Keres Attack*.

**Sveshnikov Variation** (B33): 1.e4 c5 2.Nf3 Nc6 3.d4 cxd4 4.Nxd4 Nf6 5.Nc3 e5. Black accepts a hole on d5 and a backward pawn on d6 and gets active pieces and time in return. After 6.Ndb5 d6 7.Bg5 a6 8.Na3 b5 positions arise in which dynamics fight against structure.

**Taimanov Variation** (B44): 1.e4 c5 2.Nf3 e6 3.d4 cxd4 4.Nxd4 Nc6. Flexible; the bishop on f8 and the pawn on d7 wait until it is clear where they belong.

Whoever wants to avoid the Open Sicilian plays the *Alapin Variation* (B22) with 1.e4 c5 2.c3, to build a pawn center with d4, the *Closed Sicilian* (B23) with 2.Nc3, the *Rossolimo Variation* (B30) with 2.Nf3 Nc6 3.Bb5, or the *Morra Gambit* (B21) with 2.d4 cxd4 3.c3.

## The French Defense {French Defense; Winawer Variation; Advance Variation; Tarrasch Variation}

**French Defense** (C00): 1.e4 e6 2.d4 d5. Black attacks e4 and gets a firm pawn chain. Its drawback is the bishop on c8, which often stays shut in behind the pawn on e6 for a long time; its strength is the clear plans with …c5 and …f6 against White's chain.

**Advance Variation** (C02): 1.e4 e6 2.d4 d5 3.e5. White gains space. Black attacks the base of the chain with …c5, brings the queen to b6 and the knight to c6 to besiege d4.

**Winawer Variation** (C15): 1.e4 e6 2.d4 d5 3.Nc3 Bb4. After 4.e5 c5 5.a3 Bxc3+ 6.bxc3 White has the bishop pair and space but doubled pawns; Black attacks on the queenside, White on the kingside, for instance with Qg4 against the pawn on g7.

@s e2e4 e7e6 d2d4 d7d5 e4e5 | | | Advance Variation
@s e2e4 e7e6 d2d4 d7d5 b1c3 f8b4 | | | Winawer Variation

**Classical Variation** (C11): 1.e4 e6 2.d4 d5 3.Nc3 Nf6. Black develops and keeps up the pressure on e4.

**Tarrasch Variation** (C03): 1.e4 e6 2.d4 d5 3.Nd2. White avoids the pin …Bb4 and keeps the option of c3; after …c5 an isolated queen's pawn often arises.

**Rubinstein Variation** (C10): 1.e4 e6 2.d4 d5 3.Nc3 dxe4. Black gives up the center in order to stand quietly and safely.

## The Caro-Kann and Other Defenses {Caro-Kann Defense; Scandinavian Defense; Alekhine's Defense; Pirc Defense; Modern Defense}

**Caro-Kann Defense** (B12): 1.e4 c6 2.d4 d5. As solid as the French, but the bishop on c8 gets into play before …e6. In the *Classical Variation* (B18) with 3.Nc3 dxe4 4.Nxe4 Bf5 Black trades a center pawn and puts the bishop on an active square. Karpov preferred 4…Nd7 (B17).

**Advance Variation** (B12): 1.e4 c6 2.d4 d5 3.e5. Black develops the bishop to f5 before closing the chain with …e6.

**Panov Attack** (B13): 1.e4 c6 2.d4 d5 3.exd5 cxd5 4.c4. White plays against an isolated queen's pawn or keeps one himself, with active piece play.

@s e2e4 c7c6 d2d4 d7d5 b1c3 d5e4 c3e4 c8f5 | | | Classical Caro-Kann
@s e2e4 d7d5 e4d5 d8d5 b1c3 d5a5 | | | Scandinavian Defense

**Scandinavian Defense** (B01): 1.e4 d5 2.exd5 Qxd5 3.Nc3 Qa5. Black loses time with the queen but gets a clear, solid position. More modern is 3…Qd6.

**Alekhine's Defense** (B04): 1.e4 Nf6 2.e5 Nd5 3.d4 d6 4.Nf3. Black lures the white pawns forward in order to attack them later. In the *Four Pawns Attack* (B03) with 4.c4 Nb6 5.f4 White accepts the challenge.

**Pirc Defense** (B07): 1.e4 d6 2.d4 Nf6 3.Nc3 g6. Black at first leaves the center to White, puts the bishop on g7 and attacks later with …c5 or …e5. Sharpest is the *Austrian Attack* (B09) with 4.f4. The *Modern Defense* (B06) with 1.e4 g6 is even more flexible.

# Closed Games {closed games}

After 1.d4 d5 the games are called *closed*: the pawn structure is firmer, the fight slower and more strategic. White almost always tries to undermine Black's center with c4.

## The Queen's Gambit {Queen's Gambit; Orthodox Defense; Tarrasch Defense}

**Queen's Gambit** (D06): 1.d4 d5 2.c4. White offers a pawn to divert the pawn on d5 from the center. It is not a real gambit, because White almost always wins the pawn back.

**Queen's Gambit Accepted** (D20): 1.d4 d5 2.c4 dxc4. Black gives up the center for a moment and later plays …c5 and …e6; White regains the pawn with e3 and Bxc4.

**Queen's Gambit Declined** (D30): 1.d4 d5 2.c4 e6. Black holds d5 with a pawn. The *Orthodox Defense* (D60) with 3.Nc3 Nf6 4.Bg5 Be7 5.e3 O-O 6.Nf3 Nbd7 was the opening of the world championship matches of Capablanca and Alekhine; Black frees himself with …c5 or …e5. In the *Tartakower Defense* (D58) he puts the bishop on b7 with …h6 and …b6.

**Exchange Variation** (D35): 1.d4 d5 2.c4 e6 3.Nc3 Nf6 4.cxd5 exd5. The *Carlsbad structure* arises, in which White often weakens Black's queenside pawns with the minority attack b4–b5.

@s d2d4 d7d5 c2c4 e7e6 b1c3 g8f6 c1g5 f8e7 e2e3 e8g8 g1f3 b8d7 | | | Orthodox Defense
@s d2d4 d7d5 c2c4 c7c6 g1f3 g8f6 b1c3 e7e6 | | | Semi-Slav Defense

**Tarrasch Defense** (D32): 1.d4 d5 2.c4 e6 3.Nc3 c5. Black accepts an isolated queen's pawn and gets free piece play in return.

## The Slav and Semi-Slav {Slav Defense; Semi-Slav Defense; Meran Variation}

**Slav Defense** (D10): 1.d4 d5 2.c4 c6. Black holds d5 with the c-pawn and leaves the way open for the bishop on c8. In the main line (D17) with 3.Nf3 Nf6 4.Nc3 dxc4 5.a4 Bf5 Black develops the bishop actively before playing …e6.

**Semi-Slav Defense** (D43): 1.d4 d5 2.c4 c6 3.Nf3 Nf6 4.Nc3 e6. Black combines Slav and orthodox ideas. In the *Meran Variation* (D47) with 5.e3 Nbd7 6.Bd3 dxc4 7.Bxc4 b5 he gains time against the bishop and prepares …c5; the *Botvinnik System* (D44) with 5.Bg5 dxc4 leads to the sharpest positions of this opening.

## Systems and Countergambits {London System; Colle System; Catalan Opening; Albin Countergambit}

**London System** (D02): 1.d4 d5 2.Nf3 Nf6 3.Bf4. White sets up the pieces by a fixed pattern, with Bf4, e3, c3, Bd3 and Nbd2, almost regardless of what Black plays. The setup is easy to learn and popular with players of every level.

**Colle System** (D05): 1.d4 d5 2.Nf3 Nf6 3.e3 e6 4.Bd3. White prepares the advance e4 and then attacks the king.

**Catalan Opening** (E01): 1.d4 Nf6 2.c4 e6 3.g3 d5 4.Bg2. The fianchettoed bishop presses on the queenside; White often gives up the pawn on c4 for a while in exchange for lasting pressure. Kramnik and Carlsen won many games with it.

**Albin Countergambit** (D08): 1.d4 d5 2.c4 e5. Black sacrifices a pawn for a wedge on d4; notorious is the trap with …Bb4+ and …dxe3, which ends with an underpromotion to a knight.

# Indian Defenses {Indian defenses}

Against 1.d4 Black today often answers 1…Nf6. Instead of occupying the center with pawns, he first controls it with pieces and decides on a pawn structure only later. These ideas of the hypermoderns shape the openings after 1.d4 to this day.

## The King's Indian Defense {King's Indian Defense; Classical System; Sämisch Variation; Four Pawns Attack}

**King's Indian Defense** (E61): 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7. Black lets White build a big center with c4, d4 and e4 and attacks it later with …e5 or …c5.

**Classical System** (E92): 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.Nf3 O-O 6.Be2 e5. After 7.O-O Nc6 8.d5 Ne7 White closes the center, and a race begins: White attacks on the queenside with c5, Black on the kingside with …f5, …f4 and …g5. Fischer and Kasparov won famous attacking games this way.

**Sämisch Variation** (E80): 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.f3. White supports e4 and prepares Be3, Qd2 and often castling long with a pawn storm.

**Four Pawns Attack** (E76): 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.f4. The biggest possible center, but also the most vulnerable.

@s d2d4 g8f6 c2c4 g7g6 b1c3 f8g7 e2e4 d7d6 g1f3 e8g8 f1e2 e7e5 | | | Classical System
@s d2d4 g8f6 c2c4 e7e6 b1c3 f8b4 | | | Nimzo-Indian Defense

## The Nimzo-Indian and Queen's Indian {Nimzo-Indian Defense; Queen's Indian Defense; Bogo-Indian Defense}

**Nimzo-Indian Defense** (E20): 1.d4 Nf6 2.c4 e6 3.Nc3 Bb4. Black pins the knight and fights for the square e4; often he gives the bishop for the knight and damages White's pawn structure. The main answers are the *Rubinstein Variation* (E40) with 4.e3, the *Classical Variation* (E32) with 4.Qc2, which aims to keep the bishop pair without doubled pawns, and the *Sämisch Variation* (E24) with 4.a3, in which White accepts the doubled pawns at once.

**Queen's Indian Defense** (E12): 1.d4 Nf6 2.c4 e6 3.Nf3 b6. The bishop goes to b7 and controls e4 from the side. Against the fianchetto with 4.g3 (E15) quiet, subtle positions arise.

**Bogo-Indian Defense** (E11): 1.d4 Nf6 2.c4 e6 3.Nf3 Bb4+. A relative of the Nimzo-Indian when White avoids Nc3.

## The Grünfeld, Benoni and Dutch {Grünfeld Defense; Benoni Defense; Benko Gambit; Dutch Defense}

**Grünfeld Defense** (D80): 1.d4 Nf6 2.c4 g6 3.Nc3 d5. Black lets White build a big pawn center and attacks it at once with pieces and pawns. In the *Exchange Variation* (D85) with 4.cxd5 Nxd5 5.e4 Nxc3 6.bxc3 Bg7 the bishop on g7 and the pawn break …c5 press on d4. Kasparov played it in many of his most important games.

**Modern Benoni** (A70): 1.d4 Nf6 2.c4 c5 3.d5 e6 4.Nc3 exd5 5.cxd5 d6 6.e4 g6 7.Nf3 Bg7. Unbalanced pawn majorities: White has his in the center and pushes with e5, Black his on the queenside with …b5. A fight to the finish.

**Benko Gambit** (A57): 1.d4 Nf6 2.c4 c5 3.d5 b5. Black sacrifices a pawn for lasting pressure on the a- and b-files; often this pressure lasts into the endgame.

@s d2d4 g8f6 c2c4 g7g6 b1c3 d7d5 | | | Grünfeld Defense
@s d2d4 f7f5 | | | Dutch Defense

**Dutch Defense** (A80): 1.d4 f5. Black fights for e4 with the f-pawn and prepares an attack on the kingside, but weakens his king. One distinguishes the *Leningrad System* with …g6 and …Bg7 and the *Stonewall* with the pawns on f5, e6, d5 and c6.

# Flank Openings {flank openings}

Not every opening begins with a center pawn. In the *flank openings* White at first controls the center from the side and stays flexible; often the game later turns into a Queen's Gambit or an Indian position with colors reversed.

## The English, the Réti and the King's Indian Attack {English Opening; Réti Opening; King's Indian Attack}

**English Opening** (A10): 1.c4. White controls d5 from the side. After 1…e5 (A20) a Sicilian with colors reversed and an extra tempo for White arises, after 1…c5 (A30) the *Symmetrical Variation*. Botvinnik and Kasparov made the English a weapon of the world's elite.

**Réti Opening** (A09): 1.Nf3 d5 2.c4. White attacks Black's center from the wing, entirely in the spirit of the hypermoderns around Richard Réti.

**King's Indian Attack** (A07): 1.Nf3 d5 2.g3. White plays Bg2, O-O, d3, Nbd2 and e4, a setup that works against almost anything and often leads to an attack on the kingside. Fischer also played it against the French with 1.e4 e6 2.d3.

**Bird's Opening** (A02): 1.f4 and the **Nimzo-Larsen Attack** (A01): 1.b3 are rarer, but not worse than their reputation.

@s c2c4 e7e5 | | | English Opening
@s g1f3 d7d5 c2c4 | | | Réti Opening

## Gambits {gambit}

A *gambit* is an opening in which material is sacrificed, usually a pawn, to develop faster or to attack. Famous ones are the King's Gambit, the Evans Gambit and the Scotch Gambit; the *Danish Gambit* (C21) with 1.e4 e5 2.d4 exd4 3.c3 even gives up two pawns. The Queen's Gambit, on the other hand, is no real sacrifice, because White almost always regains the pawn. Against a gambit: take the material only if you can keep it, and give it back at the right moment to catch up in development.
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

The following pages list all {n} opening families that Marble Chess recognizes: each with a diagram of its basic form, its codes, its moves and the number of its named variations, followed by the variations themselves with their moves. These begin where the basic form ends.
`,
    },
    classics: {
      title: 'Immortal Games',
      subtitle: 'Masterpieces to Replay',
      short: 'Classics',
      preface: `
# Preface

Twenty-three games that made chess history, from the *Immortal Game* of 1851 to Kasparov's game against the whole world in 1999. Each one is given here with all its moves and short notes; diagrams show the decisive moments.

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

## Rubinstein's Immortal {Rubinstein; Rotlewi}

*Georg Rotlewi – Akiba Rubinstein, Łódź 1907*

Around 1910 Akiba Rubinstein was one of the strongest players in the world, and he is still regarded as one of the greatest endgame artists. This game shows that he could attack just as brilliantly; it is often called “Rubinstein's Immortal”.

= rubinstein 0-43

The black bishops on b6 and b7 aim at the white king like gun barrels, and the queen threatens mate on h2. White attacks her with 22.g3, but Rubinstein leaves her where she is.

@ rubinstein 43 | | c8c3 | After 22.g3 Black gives up the queen: 22…Rxc3!!

= rubinstein 43-50

After 23.gxh4 Rubinstein puts a rook en prise as well with 23…Rd2!!. White takes it, 24…Bxe4+ forces the queen to g2, and there she is pinned. Finally 25…Rh3!! brings up the second rook: the queen may not take it because of the pin, and there is no defense left against 26…Rxh2#. White can only delay the mate by a few moves. Rotlewi resigned.

@ rubinstein 50 | | h3h2 | The final position after 25…Rh3!!

! replay rubinstein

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

## The Gold Coins Game {Marshall; Levitsky; Gold Coins Game}

*Stepan Levitsky – Frank Marshall, Breslau 1912*

The American Frank Marshall was famous for his daring attacks and traps. Against Stepan Levitsky he found a move that is counted among the most beautiful in the history of chess.

= marshall 0-45

@ marshall 45 | | c3g3 | After 23.Rc5 Marshall puts his queen on a square where she can be taken three ways: 23…Qg3!!

= marshall 45-46

Every capture loses: after 24.hxg3, 24…Ne2 is mate, after 24.fxg3 comes 24…Ne2+ 25.Kh1 Rxf1#, and after 24.Qxg3 Ne2+ 25.Kh1 Nxg3+ 26.Kg1 Nxf1 Black stays a whole piece up. Levitsky resigned at once. According to legend, which Marshall himself liked to tell, the delighted spectators showered the board with gold coins.

! replay marshall

## The Immortal Zugzwang Game {zugzwang; Nimzowitsch; Sämisch}

*Friedrich Sämisch – Aron Nimzowitsch, Copenhagen 1923*

Aron Nimzowitsch was the great teacher of the hypermoderns; his book *My System* is still read today. In this game he ties up the white pieces so completely that in the end White has no sensible move left.

= zugzwang 0-41

@ zugzwang 41 | | f8f2 | After 21.Qxh5 Black has given up his knight and breaks into the second rank with 21…Rxf2.

= zugzwang 41-50

For the knight Black has two pawns and a rook on the second rank. With 25…h6!! he makes a waiting move, and White is in zugzwang: every move loses material or lets the black rooks break in completely. Sämisch resigned. The game is a model example of zugzwang in the middlegame, where one least expects it.

@ zugzwang 50 | | | The final position after 25…h6: White is to move and has no good move left.

! replay zugzwang

## The Peruvian Immortal {Peruvian Immortal; Esteban Canal; rook sacrifice; Boden's mate}

*Esteban Canal – NN, Budapest 1934*

The Peruvian master Esteban Canal played this game in Budapest in a simultaneous exhibition; the name of his opponent, an amateur, has not come down to us for certain. In just fourteen moves Canal gave up both rooks and his queen.

= peruvian 0-20

With 10…O-O-O?? Black brings his king to c8, where White's bishops and queen will soon prove fatal.

@ peruvian 20 | | a3b4 | After 10…O-O-O?? White takes the bishop: 11.axb4!!, although the black queen then captures the rook on a1.

= peruvian 20-27

@ peruvian 27 | | | The final position after 14.Ba6#.

Black has a queen, two rooks and two knights, White only two bishops and a knight, and yet the black king is mated: the bishop on a6 gives check and covers b7, the bishop on f4 covers b8 and c7, and Black's own pieces stand on d7 and d8. This mating pattern with two bishops is called *Boden's mate*.

! replay peruvian

## Botvinnik's Masterpiece {Botvinnik; Capablanca; AVRO tournament}

*Mikhail Botvinnik – José Raúl Capablanca, Rotterdam 1938*

The AVRO tournament of 1938 in the Netherlands brought together eight of the best players in the world, among them three world champions: Capablanca, Alekhine and Euwe. The 27-year-old Botvinnik, later world champion himself, beat the Cuban with a famous combination.

= avro 0-58

The white pawn on e6 has advanced far, but the black queen holds it up. Botvinnik deflects her with a bishop sacrifice.

@ avro 58 | | b2a3 | After 29…Qe7 comes 30.Ba3!! Qxa3 31.Nh5+!! gxh5 32.Qg5+.

= avro 58-81

After the sacrifices the e-pawn runs through to queen. Black has only checks left, but the white king walks all the way to h5, where they run out. Capablanca resigned.

! replay avro

# The 20th Century and Beyond {modern era}

## The Game of the Century {Game of the Century; Bobby Fischer; Donald Byrne}

*Donald Byrne – Robert James Fischer, New York 1956*

Bobby Fischer was thirteen years old when he played this game. The chess journalist Hans Kmoch called it the Game of the Century.

= century 0-33

@ century 33 | | g4e6 | After 17.Kf1 Fischer sacrifices the queen: 17…Be6!!

= century 33-82

For the queen Black gets a rook, two bishops and a pawn. His pieces work together and White's do not, and in the end they drive the white king into mate with checks.

! replay century

## Nezhmetdinov's Queen Sacrifice {Nezhmetdinov; Polugaevsky}

*Lev Polugaevsky – Rashid Nezhmetdinov, Sochi 1958*

Rashid Nezhmetdinov won the championship of Russia several times but never became a grandmaster; even world champions admired his attacking games. Here he beats Lev Polugaevsky, later one of the best players in the world, with a queen sacrifice.

= nezh 0-47

The black queen has driven the white king out of its castled position to e3. Now Nezhmetdinov leaves her en prise on h2.

@ nezh 47 | | f7f4 | After 24.Rh1 Black gives up the queen: 24…Rxf4!!

= nezh 47-66

After 25.Rxh2 Rf3+ 26.Kd4 Bg7! the white king stands defenseless in the middle of the board. With checks the black pieces drive it to the edge: after 33…Nc6+ comes 34.Ka6 Rb6#. Polugaevsky resigned.

! replay nezh

## Tal, the Magician from Riga {Tal; Smyslov}

*Mikhail Tal – Vasily Smyslov, Bled 1959*

Mikhail Tal from Riga was famous for his bold sacrifices, which were often hard to see through. In 1959 he won the Candidates Tournament, and in 1960, at 23, he became world champion. In this game against the former world champion Smyslov he gives up a bishop to attack the king.

= tal 0-26

@ tal 26 | | d4h4 | After 13…Bd8 Tal leaves his bishop on c4 en prise and plays 14.Qh4!?

= tal 26-51

After 14…bxc4 15.Qg5 the white pieces close in on the king. The queen sacrifice 19.Qxf7!! decides: White gets the queen back at once and stays an exchange and a pawn up. After 26.Bd4 Smyslov resigned.

! replay tal

## Fischer's Brilliancy {Bobby Fischer; Robert Byrne}

*Robert Byrne – Robert James Fischer, New York 1963*

At the US Championship of 1963/64 Fischer won all eleven games, a result no one has repeated there. The most beautiful of them he played against grandmaster Robert Byrne, the brother of his opponent in the “Game of the Century”.

= brilliancy 0-29

@ brilliancy 29 | | d3f2 | After 15.Qc2 Fischer starts the attack with 15…Nxf2!!

= brilliancy 29-42

After 21…Qd7 Byrne resigned. The grandmasters commenting on the game in the press room still thought White was winning; Byrne himself had seen what awaited him, for example 22.Qf2 Qh3+ 23.Kg1 Re1+!! 24.Rxe1 Bxd4 25.Qxd4 Qg2#.

! replay brilliancy

## The Rook Sacrifice of Belgrade {rook sacrifice; Bent Larsen; Boris Spassky; USSR vs. Rest of the World}

*Bent Larsen – Boris Spassky, Belgrade 1970*

In the spring of 1970 the team of the Soviet Union met a selection from the rest of the world in Belgrade. On first board sat World Champion Boris Spassky and the Dane Bent Larsen, whom the World team had placed even ahead of Bobby Fischer. Their second game lasted only seventeen moves.

= belgrade 0-27

@ belgrade 27 | | h8h1 | After 14.Rg1 Spassky sacrifices the rook: 14…Rh1!!

= belgrade 27-34

If White takes the rook with 15.Rxh1, the pawn advances to g2 and threatens to capture on h1 and become a queen. After 16.Rf1 Qh4+ 17.Kd1 it takes the rook on f1 and promotes with check: 17…gxf1=Q+. Here Larsen resigned, for after 18.Bxf1 Bxg4+ 19.Kc1 Qe1+ 20.Qd1 Qxd1# he is mated.

! replay belgrade

## The Match of the Century {Bobby Fischer; Boris Spassky; Match of the Century}

*Robert James Fischer – Boris Spassky, Reykjavík 1972*

In the summer of 1972 the whole world followed the world championship match between the American Fischer and the Soviet Spassky. In the sixth game Fischer, who nearly always opened with 1.e4, surprised everyone with 1.c4 and outplayed Spassky in a Queen's Gambit as clearly as in a textbook.

= reykjavik 0-50

@ reykjavik 50 | | f4f5 | After 25…a5, 26.f5 opens the f-file for the white rooks.

= reykjavik 50-81

With the pawn on e6, the rooks on the f-file and the bishop on the diagonal to g8, White crushes the black position. After 41.Qf4 Spassky resigned and joined the audience in applauding. Fischer thus took the lead in the match for the first time, and a few weeks later he was world champion.

! replay reykjavik

## The Octopus on d3 {Karpov; Kasparov}

*Anatoly Karpov – Garry Kasparov, Moscow 1985*

In 1985 the 22-year-old Garry Kasparov challenged world champion Anatoly Karpov. In the 16th game he sacrificed a pawn with 8…d5 and planted a knight on d3 that paralyzed the white pieces.

= octopus 0-32

@ octopus 32 | d3 | | After 16…Nd3 the knight stands in the middle of the white camp and holds the white pieces like an octopus.

= octopus 32-80

The knight stayed on d3 for almost twenty moves, and the white knights on a4 and b1 found no good squares. After 40…Re1+ Karpov resigned, for the mate can no longer be stopped. Kasparov won the match and became the youngest world champion in history, a record that only Gukesh Dommaraju broke in 2024.

! replay octopus

## The King's March {king march; Short; Timman}

*Nigel Short – Jan Timman, Tilburg 1991*

In the middlegame, while queens and rooks are still on the board, the king usually hides behind its pawns. In this game Nigel Short did the opposite.

= kingwalk 0-60

The white queen on f6 and the rook on d7 hem in the black king, but on their own they cannot mate. All that is missing is a piece to cover the square g7, and Short takes the king for the job.

= kingwalk 60-67

With 31.Kh2, 32.Kg3, 33.Kf4 and 34.Kg5 the white king marches across the board right up to the black king's position. It threatens 35.Kh6 followed by 36.Qg7#, and Black can do nothing about it. Timman resigned.

@ kingwalk 67 | h6 g7 | | The final position after 34.Kg5: White threatens 35.Kh6 and 36.Qg7#.

! replay kingwalk

## The Machine Wins {Deep Blue; Kasparov; computer chess}

*Deep Blue – Garry Kasparov, New York 1997*

The sixth and last game of the rematch against IBM's chess computer. Kasparov chose the Caro-Kann Defense and with 7…h6 played a move known to be weak.

= deepblue 0-14

@ deepblue 15 | | | After 8.Nxe6: White sacrifices a knight to keep the black king stuck in the center.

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

## Kasparov versus the World {Kasparov versus the World; Kasparov; Irina Krush; Levy Rozman; rook sacrifice}

*Garry Kasparov – the World, Internet 1999*

In the summer of 1999 the World Champion played on the internet against anyone who wanted to join in. Every move of the World was put to a vote; more than 50,000 people from over 75 countries took part. Young masters advised them, above all the 15-year-old Irina Krush. The game went on for four months.

= world 0-19

@ world 19 | | d7e6 | After 10.Nde2 the World finds a novelty: 10…Qe6.

= world 19-123

The World held its own for a long time. Only in the queen endgame did it make its first mistake, 54…b4?, and Kasparov won. He later said he had spent more time analysing this game than any other, and called it the greatest game in the history of chess.

@ world 123 | | | After 62.g7 the pawn can no longer be stopped, and the World resigns.

Some 26 years later, in the autumn of 2025, the American International Master Levy Rozman took on the World in the same way, this time on Chess.com and with more than 225,000 players. As *GothamChess* he is one of the best-known chess YouTubers, and with his short videos he has turned the rook sacrifice into an internet meme: “The rooook!” On move 21 he really did leave an attacked rook where it stood, and the World took it with 22.gxh5. Rozman won all the same: on 30 November 2025 he checkmated the World.

! replay world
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
# The Beginnings {history of chess}

Chess is one of the oldest games still played today. On its way around the world it changed its rules several times, but the idea stayed the same: two armies, one king each, and whoever traps the enemy king wins.

## Origins {chaturanga; shatranj}

The oldest certain traces of chess lead to India in the 6th century. *Chaturanga* copied the four branches of an army: foot soldiers, horsemen, elephants and chariots. In Persia the game was called *shatranj*, and after the Arab conquest of Persia it spread across the whole Islamic world. The Persian *shah*, the king, gave the game its name in many languages, and *shah mat*, “the king is helpless”, became checkmate.

Where exactly the game arose is not entirely certain. Related games such as Chinese *xiangqi* and Japanese *shogi* probably go back to the same ancestor. Among the oldest surviving chess pieces are small ivory figures from Afrasiab near Samarkand, dating from around the year 700.

A well-known legend tells of the inventor of the game, who asked the king for grains of wheat as his reward: one on the first square of the board, two on the second, four on the third and so on, each square getting twice as many as the one before. What sounded modest was impossible to pay: the 64th square alone would hold more than nine quintillion grains, as much wheat as several hundred years of the whole world's harvests.

## Chess's Relatives in Asia {xiangqi; shogi; makruk}

Chess has relatives all over Asia, most of them probably going back to the same Indian roots, and many millions of people play them to this day. In Chinese chess, *xiangqi*, the pieces stand not on the squares but on the points where the lines cross; a river divides the board, and the general may not leave his palace of nine points. There is a cannon, which captures by jumping over exactly one piece. Xiangqi is one of the most played board games in the world.

Japanese *shogi* is played on nine by nine squares. Captured pieces change sides and may be put back on the board, so the fight never thins out; most pieces can be promoted once they reach the last three ranks. In Thailand people play *makruk*, which is closer to the old chaturanga than our chess: the queen still moves only one square diagonally, and the pawns start on the third rank. Korea has its own form of xiangqi, *janggi*.

## Chess in the Arab World {Arabic chess; mansuba}

In Baghdad chess flourished under the caliphs of the 9th and 10th centuries. Masters such as al-Adli and as-Suli wrote the first books about the game, sorted players into classes of strength and collected *mansubat*: artful positions with surprising solutions, the forerunners of today's chess problems. Around 900 as-Suli defeated the reigning court master in front of the caliph, and centuries later a brilliant player was still said to play like as-Suli.

The pieces of shatranj were weaker than ours. The *firzan*, the king's counselor, moved only one square diagonally, and the *fil*, the elephant, jumped exactly two squares diagonally. A game could also be won by taking all of the opponent's pieces except the king, and a stalemate sometimes counted as a win.

## The Middle Ages {Middle Ages; Lewis chessmen}

By around the year 1000 the game had reached Europe through Moorish Spain and through Italy; soon it was played at royal courts and in monasteries. The pieces were still weak: the forerunner of the queen, the vizier, moved only one square diagonally, and the bishop, then an elephant, jumped exactly two squares diagonally. A game could therefore drag on for hours.

Chess was one of the skills a knight was expected to master. In 1283 King Alfonso X of Castile had the *Book of Games* made, a splendidly illustrated manuscript with more than a hundred chess problems. The most famous pieces of the age are the *Lewis chessmen* of walrus ivory, probably carved in Norway in the 12th century and found in 1831 on the Scottish island of Lewis; some of them grimly bite their shields.

Around 1300 the Dominican friar Jacobus de Cessolis explained the chess pieces in a widely read book as the estates of society: the king, the knights, the common people. William Caxton printed the English translation in 1474 as one of the first books in the English language.

# Modern Chess Takes Shape

## The New Queen {Luis Ramírez de Lucena; Ruy López de Segura}

Towards the end of the 15th century the rules changed in Spain and Italy: queen and bishop gained their present long-range moves. The game became faster and more aggressive; in Italy people spoke of chess *alla rabiosa*, with the “mad” queen. In 1497 the textbook of Luis Ramírez de Lucena appeared in Salamanca, and in 1561 that of the priest Ruy López de Segura, after whom the Ruy Lopez is named. Ruy López is also said to have advised sitting so that the sun shines in the opponent's eyes.

In the 17th century the Italian Gioachino Greco wrote down games that he probably invented for the most part to teach his readers; his short, elegant attacks are still replayed today. Castling and capturing en passant took hold everywhere only over the following centuries.

## Coffee Houses and Masters {Philidor; Café de la Régence}

In the 18th century the Café de la Régence in Paris became the center of the chess world. Here played François-André Danican Philidor, a composer of operas and the strongest player of his time. His book *L'Analyze des échecs* of 1749 was the first to recognize the strategic importance of the pawns; from him comes the saying that the pawns are the soul of chess. Philidor also played blindfold against several opponents at once, which his contemporaries thought a miracle.

## The Turk {Mechanical Turk; Kempelen}

In 1770 Wolfgang von Kempelen presented an automaton to Empress Maria Theresa at the court in Vienna: a figure in Turkish dress that sat behind a large cabinet and played chess, and played it well. For decades the *Turk* toured Europe and America; it is said to have played against Napoleon and Benjamin Franklin. Its secret: a strong player hid inside the cabinet and worked the figure from within. In 1854 the automaton burned in a museum in Philadelphia.

## The Romantic Era {Anderssen; Morphy; Staunton pieces}

In 1851 the first international tournament was held in London; it was won by Adolf Anderssen from Breslau. In the same year he played the “Immortal Game” against Lionel Kieseritzky, in which he gave up a bishop, both rooks and his queen. In 1858 the young American Paul Morphy traveled to Europe and beat the leading masters; only the Englishman Howard Staunton avoided a match with him. Soon afterwards Morphy, barely more than twenty years old, withdrew from chess. Since 1849 chess pieces have been made to the pattern that Nathaniel Cooke designed and Staunton made known; these *Staunton pieces* are still the standard today.

## Clubs, Magazines and Columns {chess club; chess magazine}

In the 19th century chess left the salons and coffee houses and became an organized game. Clubs were founded everywhere; the Schachgesellschaft Zürich, founded in 1809, is one of the oldest still in existence. In 1836 the Frenchman Louis-Charles de La Bourdonnais founded *Le Palamède*, the first magazine devoted to chess alone, and in 1846 the *Schachzeitung* appeared in Berlin, later the *Deutsche Schachzeitung*, which came out until 1988.

Newspapers printed chess columns with games, problems and news; the first appeared in 1813 in the *Liverpool Mercury*. Howard Staunton wrote his column in the *Illustrated London News* for almost thirty years. National federations soon followed: the German Chess Federation was founded in Leipzig in 1877.

## How the Openings Got Their Names {opening names}

Many openings bear the names of people. The Ruy Lopez is named after the Spanish priest Ruy López de Segura, who studied it in 1561; in many countries it is simply called the Spanish Game. The Petrov Defense recalls Alexander Petrov, the strongest Russian player of his day, and the Caro-Kann Defense Horatio Caro and Marcus Kann, who analyzed it in 1886.

Other names recall places and matches. The French Defense owes its name to a correspondence match between London and Paris in 1834, in which the Parisians played it; the Scotch Game to a correspondence match between Edinburgh and London that began in 1824. The English Opening is named after Howard Staunton, who played 1.c4 in his match against Saint-Amant in 1843. The Dutch Defense goes back to Elias Stein, a chess master living in the Netherlands who recommended 1…f5 in 1789, and the Indian defenses to the Indian player Moheschunder Bannerjee, who in the 1850s liked to develop his bishops on the wings. Why the Sicilian Defense is called Sicilian is not known for certain; Italian authors described it around 1600.

# The World Champions

## The First World Champions {world champion; Steinitz; Emanuel Lasker}

In 1886 Wilhelm Steinitz beat Johannes Zukertort in the first official match for the world championship. Steinitz founded positional thinking: an attack must rest on advantages in the position. His successor Emanuel Lasker, a doctor of mathematics, held the title for 27 years, longer than anyone else. He understood chess above all as a fight.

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

## Between the World Wars {FIDE; Chess Olympiad; hypermodern school; Capablanca; Alekhine}

In 1921 the Cuban José Raúl Capablanca took the title from Lasker. His play seemed so effortless and free of mistakes that he was called the human chess machine. In 1927 he lost, to general surprise, to Alexander Alekhine, an attacking player of tremendous energy and thorough preparation. Alekhine remained world champion until his death in 1946, interrupted only from 1935 to 1937 by the Dutchman Max Euwe, a mathematics teacher.

In 1924 the World Chess Federation, FIDE, was founded in Paris, and in 1927 the first official Chess Olympiad was held in London. The “hypermoderns” around Aron Nimzowitsch and Richard Réti showed that the center can also be controlled from a distance, and they questioned many principles of the classical school.

## The Soviet School {Soviet school of chess; Botvinnik; Petrosian}

After Alekhine's death FIDE held a tournament for the title in 1948; it was won by Mikhail Botvinnik, the founder of the Soviet school of chess. In the Soviet Union the state supported chess with schools, coaches and clubs, and for decades almost every world champion came from there: Botvinnik, Smyslov, Tal, Petrosian and Spassky. Botvinnik lost the title twice and both times won it back in a return match. He worked like a scientist, prepared his openings thoroughly and analyzed his games without mercy; this became the model for generations.

His successors could hardly have been more different: Smyslov with his clear, harmonious style, the bold sacrificer Tal, Tigran Petrosian, the master of prevention, who almost never lost a game, and the versatile Boris Spassky.

## Fischer and the Cold War {Bobby Fischer; Elo rating}

In 1972 the American Bobby Fischer challenged world champion Boris Spassky in Reykjavík. In the middle of the Cold War the match became a duel of political systems that the whole world followed. Fischer lost the first game, did not turn up for the second and still won convincingly, 12½ to 8½. Three years later he gave up his title without defending it, because FIDE did not meet all his conditions, and Anatoly Karpov became world champion without playing a match.

Since 1970 FIDE has measured playing strength with the *Elo rating*, named after the physicist Arpad Elo. Whoever wins gains points and whoever loses gives some up, the more so the bigger the surprise. In 1972 Fischer reached an Elo rating of 2785, a record at the time.

## Karpov and Kasparov {Karpov; Kasparov; Kramnik}

In the following years Karpov proved that he deserved the title; hardly any player has won as many tournaments. From 1984 to 1990 he played five matches against Garry Kasparov, 144 games in all. The first was stopped in 1985 after 48 games without a winner; in the second Kasparov became world champion at 22. He remained number one in the world rankings for over twenty years.

In 1993 Kasparov broke away from FIDE, and until 2006 there were two world champions. Vladimir Kramnik beat Kasparov in London in 2000 without losing a single game, and in 2006 he reunited the two titles in a match against Veselin Topalov.

## The World Champions of the 21st Century {Anand; Magnus Carlsen; Ding Liren; Gukesh Dommaraju}

In 2007 India's Viswanathan Anand won a world championship tournament in Mexico City; he defended the title several times in matches and set off an enthusiasm for chess in his home country that continues to this day. In 2013 the Norwegian Magnus Carlsen beat him in Chennai. Carlsen defended the title four times and in 2023 chose not to defend it again. In the match for his succession Ding Liren beat Ian Nepomniachtchi and became the first world champion from China. In 2024 Gukesh Dommaraju beat Ding in Singapore and, at 18, became the youngest world champion in history.

# Chess in Our World

## Women in Chess {women's world champion; Vera Menchik; Judit Polgár}

Vera Menchik became the first women's world champion in 1927 and kept the title until her death in 1944; she also played in tournaments against the best men and beat, among others, the future world champion Max Euwe. Nona Gaprindashvili of Georgia was women's world champion from 1962 to 1978 and in 1978 became the first woman to be awarded the grandmaster title by FIDE.

The Hungarian Judit Polgár became a grandmaster in 1991 at the age of 15, younger than Bobby Fischer had been. She never played for the women's world championship; she preferred to measure herself against the world's best, beat several world champions, Kasparov among them, and in 2005 stood eighth in the world rankings. Her sister Susan Polgar became women's world champion in 1996.

| Year | Women's World Champion |
| 1927 | Vera Menchik |
| 1950 | Lyudmila Rudenko |
| 1953 | Elisaveta Bykova |
| 1956 | Olga Rubtsova |
| 1958 | Elisaveta Bykova |
| 1962 | Nona Gaprindashvili |
| 1978 | Maia Chiburdanidze |
| 1991 | Xie Jun |
| 1996 | Susan Polgar |
| 1999 | Xie Jun |
| 2001 | Zhu Chen |
| 2004 | Antoaneta Stefanova |
| 2006 | Xu Yuhua |
| 2008 | Alexandra Kosteniuk |
| 2010 | Hou Yifan |
| 2012 | Anna Ushenina |
| 2013 | Hou Yifan |
| 2015 | Mariya Muzychuk |
| 2016 | Hou Yifan |
| 2017 | Tan Zhongyi |
| 2018 | Ju Wenjun |

This table, too, gives the year in which the title was won.

## Child Prodigies {child prodigy; youngest grandmaster}

Hardly any game produces as many child prodigies as chess. José Raúl Capablanca is said to have learned the rules at four by watching his father; in 1901, two days before his 13th birthday, he began a match against the Cuban master Juan Corzo and won it. Samuel Reshevsky was giving simultaneous exhibitions against adults at the age of eight.

Bobby Fischer became a grandmaster in 1958 at 15, younger than anyone before him. Since then the mark has kept falling: Sergey Karjakin managed it in 2002 at 12 years and 7 months, Abhimanyu Mishra of the United States in 2021 at 12 years and 4 months. Children today learn with computers and online games faster than any generation before them, and some of the best players in the world are barely twenty.

## Humans and Machines {computer chess; Deep Blue; AlphaZero}

As early as 1912 the Spanish engineer Leonardo Torres Quevedo built a machine that won the endgame of king and rook against king on its own. Around 1950 Claude Shannon and Alan Turing described how a computer could play chess; Turing still worked through his program by hand, on paper. In 1996 IBM's Deep Blue still lost to Garry Kasparov, but in 1997 it won the six-game return match 3½ to 2½.

Today chess programs play far better than any human. Since AlphaZero (2017) they have learned with neural networks, and since 2020 the freely available program Stockfish has combined classical search with a small neural network. Endgames with up to seven pieces have been solved completely: for every such position it is known whether it is won, lost or drawn. Programs have become indispensable training partners for players of every level, just like the analysis in Marble Chess.

## Blindfold Chess {blindfold chess}

In *blindfold chess* you play without seeing the board: the moves are called out, and the player keeps the position in his head. Philidor amazed his contemporaries in the 18th century by playing two and three games at once blindfold. In 1858 in Paris, Paul Morphy played eight blindfold games simultaneously and did not lose a single one.

Later this turned into a hunt for records. In 1947 in São Paulo, Miguel Najdorf played 45 blindfold games at once and won 39 of them. Only in 2011 did Marc Lang surpass him with 46 games, and in 2016 Timur Gareyev took on 48 opponents at once in Las Vegas. Blindfold chess is useful for training too: whoever can keep positions in his head calculates more deeply at the board.

## From P-K4 to e4 {descriptive notation; algebraic notation}

For a long time moves were described in words. As early as 1737 Philipp Stamma, born in Aleppo, wrote games down with letters and numbers for the files and ranks, much as we do today, and in the 19th century this *algebraic notation* took hold in Germany and many other countries.

In the English- and Spanish-speaking world, however, *descriptive notation* lived on for a long time: 1.P-K4 meant pawn to the fourth square of the king's file, counted from the player's own side. The same square therefore had two names, one for White and one for Black. Only in 1981 did FIDE stop recognizing descriptive notation.

Since 1966 the *Chess Informant* from Belgrade has printed games with small piece symbols instead of letters and with signs such as ! and ?, so that it can be read in any language. Today games travel as files in PGN, a format created in the early 1990s.

## Correspondence Chess and Problems {correspondence chess; chess problem}

Chess can also be played over great distances. In *correspondence chess* the players used to send each other their moves by post, and today they do so over the internet. A game lasts months, books and even computers may be consulted, and games are won by deep planning. Since 1951 the International Correspondence Chess Federation, ICCF, has organized the competitions.

*Problem chess* is an art of its own: tasks such as “White mates in two moves” are composed, not played, and reward surprising, beautiful solutions. Related to them are *studies*, artful endgames with only one solution, such as the Réti study or the Saavedra position from the endgame primer.

## Chess in Art and Literature {Chess Story}

Chess has attracted poets, painters and filmmakers again and again. In Lewis Carroll's "Through the Looking-Glass" (1871) the whole story is a game of chess: Alice starts as a white pawn and becomes a queen on the last rank. Vladimir Nabokov's "The Defense" (1930) is the novel of a chess genius who is broken by his game.

The most famous chess story in German is Stefan Zweig's *Chess Story*, also published as *The Royal Game*. Zweig wrote it in exile in Brazil; it appeared in December 1942, ten months after his death. In it a prisoner of the Gestapo learns chess in solitary confinement from a stolen book and later plays the world champion aboard a ship. In Ingmar Bergman's film "The Seventh Seal" (1957) a knight plays chess with Death, and the painter Marcel Duchamp played so well that he represented France at several Chess Olympiads.

## Chess and Science {chess and science; chunks}

Chess has long interested scientists. In the 1890s the French psychologist Alfred Binet studied how masters play blindfold, and in 1946 the Dutch psychologist and chess master Adriaan de Groot showed that grandmasters do not calculate more moves than weaker players: they see the good moves first. In one of his experiments masters rebuilt a position from a real game almost without error after looking at it for only a few seconds.

In 1973 the American researchers William Chase and Herbert Simon repeated the test with the men placed at random: now the masters remembered hardly more than beginners. Their memory stores typical patterns, so-called *chunks*, not single squares; after years of practice, by some estimates, many tens of thousands of them. Because chess is so easy to measure, it was long regarded as the fruit fly of research into thinking and into artificial intelligence.

## Chess Today {Chess960; online chess}

In 1996 Bobby Fischer presented a variant with 960 possible starting positions in which memorized openings are of no use: *Chess960*, which you can also choose in Marble Chess. Since 2019 FIDE has held a world championship of its own in it.

People were already playing on the internet in the 1990s; since the pandemic of 2020 and the TV series “The Queen's Gambit”, more people play chess than ever before, most of them online, often in fast games with only a few minutes each. In 2014 Magnus Carlsen reached an Elo rating of 2882, higher than any player before him. Chess is taught in schools in many countries, and players from India, China, the United States and Europe now shape the world's elite together.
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
