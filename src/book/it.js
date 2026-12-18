// The library's books in Italian (markup: parse() in markup.js); each book is a file of its own, src/book/it/.
// A book not translated yet is read in English.
import en from './en.js';
import history from './it/history.js';
import classics from './it/classics.js';
import openings from './it/openings.js';
import endgame from './it/endgame.js';
import tactics from './it/tactics.js';
import basics from './it/basics.js';
import rules from './it/rules.js';

export default {
  contents: 'Indice',
  index: 'Indice analitico',
  appendix: 'Appendice',
  diagram: 'Diagramma',
  volume: 'Volume',
  lines: 'Varianti: {n}',
  pieces: 'R D T A C',
  play: 'Gioca la posizione contro il computer',
  replay: 'Rivedi la partita sulla scacchiera',
  solve: 'Risolvi',
  board: 'Vedi sulla scacchiera',
  peek: 'Mostra la scacchiera',
  motifs: {},
  mine: { games: 'Le tue partite: {n} · {p}%', none: 'Non ancora giocata', play: 'Gioca con il', learn: 'Impara con il', white: 'Bianco', black: 'Nero' },
  see: 'vedi', seeAlso: 'vedi anche',
  aliases: {},
  books: {
    ...en.books, history, classics, openings, endgame, tactics, basics, rules,
    register: {
      title: 'Indice generale',
      subtitle: 'Tutti i libri dalla A alla Z',
      short: 'Indice',
      preface: `
# Prefazione

Questo indice raccoglie i termini di tutti i libri della biblioteca. Dopo ogni termine vengono i libri in cui compare e le relative pagine; un clic su un numero di pagina toglie il libro dallo scaffale e lo apre in quel punto.

I rimandi portano da una parola al termine sotto cui è registrata: pezzo inchiodato, *vedi* inchiodatura. Dove aiuta un termine affine, si legge *vedi anche*.
`,
      text: '',
    },
  },
};
