// The library's books in Polish (markup: parse() in markup.js); each book is a file of its own, src/book/pl/.
// A book not translated yet is read in English.
import en from './en.js';
import history from './pl/history.js';
import classics from './pl/classics.js';
import openings from './pl/openings.js';
import endgame from './pl/endgame.js';
import tactics from './pl/tactics.js';
import basics from './pl/basics.js';
import rules from './pl/rules.js';

export default {
  contents: 'Spis treści',
  index: 'Indeks',
  appendix: 'Dodatek',
  diagram: 'Diagram',
  volume: 'Tom',
  lines: 'Warianty: {n}',
  pieces: 'K H W G S',
  play: 'Rozegraj pozycję z komputerem',
  replay: 'Odtwórz partię na szachownicy',
  solve: 'Rozwiąż',
  board: 'Zobacz na szachownicy',
  peek: 'Pokaż szachownicę',
  motifs: {},
  mine: { games: 'Twoje partie: {n} · {p}%', none: 'Jeszcze nie grane', play: 'Graj', learn: 'Ucz się', white: 'białymi', black: 'czarnymi' },
  see: 'zob.', seeAlso: 'zob. też',
  aliases: {},
  books: {
    ...en.books, history, classics, openings, endgame, tactics, basics, rules,
    register: {
      title: 'Indeks ogólny',
      subtitle: 'Wszystkie książki od A do Z',
      short: 'Indeks',
      preface: `
# Przedmowa

Ten indeks zbiera hasła wszystkich książek biblioteki. Po każdym haśle następują książki, w których występuje, i strony w nich; kliknięcie numeru strony zdejmuje książkę z półki i otwiera ją w tym miejscu.

Odsyłacze prowadzą od słowa do hasła, pod którym je umieszczono: związana figura, *zob.* związanie. Tam, gdzie pomaga hasło pokrewne, stoi *zob. też*.
`,
      text: '',
    },
  },
};
