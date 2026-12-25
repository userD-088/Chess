Stockfish 19 (the "lite, single-threaded" build of Stockfish.js 19.0.2), the engine behind the game reviews in Marble Chess.

This folder holds a program of its own. Marble Chess ships it unchanged, runs it as a separate worker and talks to it only
in UCI, the text protocol of chess programs. It is free software under the GNU General Public License, version 3: the full
text is in Copying.txt. You may use, copy, change and pass on these files under its terms, whatever holds for the rest of
Marble Chess.

Source code of exactly this build: https://github.com/nmrugg/stockfish.js (release v19.0.2), also in the npm package
https://www.npmjs.com/package/stockfish/v/19.0.2, from which these files were taken.
It is based on Stockfish by T. Romstad, M. Costalba, J. Kiiski, G. Linscott and other contributors,
https://github.com/official-stockfish/Stockfish. WebAssembly version by Nathan Rugg and Chess.com, neural network
nn-61e7af4bb97d by Chris Bao (sscg13), https://tests.stockfishchess.org/nns?network_name=nn-61e7af4bb97d.
