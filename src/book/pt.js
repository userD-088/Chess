// The library's books in Portuguese (markup: parse() in markup.js); each book is a file of its own, src/book/pt/.
// A book not translated yet is read in English.
import en from './en.js';
import history from './pt/history.js';
import classics from './pt/classics.js';
import openings from './pt/openings.js';
import endgame from './pt/endgame.js';
import tactics from './pt/tactics.js';
import basics from './pt/basics.js';
import rules from './pt/rules.js';

export default {
  contents: 'Sumário',
  index: 'Índice remissivo',
  appendix: 'Apêndice',
  diagram: 'Diagrama',
  volume: 'Volume',
  lines: 'Variantes: {n}',
  pieces: 'R D T B C',
  play: 'Jogar a posição contra o computador',
  replay: 'Reproduzir a partida no tabuleiro',
  solve: 'Resolver',
  board: 'Ver no tabuleiro',
  peek: 'Mostrar o tabuleiro',
  motifs: {},
  mine: { games: 'Suas partidas: {n} · {p}%', none: 'Ainda não jogada', play: 'Jogar de', learn: 'Aprender de', white: 'brancas', black: 'pretas' },
  see: 'ver', seeAlso: 'ver também',
  aliases: {},
  books: {
    ...en.books, history, classics, openings, endgame, tactics, basics, rules,
    register: {
      title: 'Índice geral',
      subtitle: 'Todos os livros de A a Z',
      short: 'Índice',
      preface: `
# Prefácio

Este índice reúne os termos de todos os livros da biblioteca. Depois de cada termo vêm os livros em que ele aparece e as páginas correspondentes; um clique num número de página tira o livro da estante e o abre nesse lugar.

As remissões levam de uma palavra ao termo sob o qual ela está registrada: peça cravada, *ver* cravada. Onde um termo relacionado ajuda, lê-se *ver também*.
`,
      text: '',
    },
  },
};
