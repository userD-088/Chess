// The library's books in Spanish (markup: parse() in markup.js); each book is a file of its own, src/book/es/.
// A book not translated yet is read in English.
import en from './en.js';
import history from './es/history.js';
import classics from './es/classics.js';
import openings from './es/openings.js';
import endgame from './es/endgame.js';
import tactics from './es/tactics.js';
import basics from './es/basics.js';
import rules from './es/rules.js';

export default {
  contents: 'Índice',
  index: 'Índice analítico',
  appendix: 'Apéndice',
  diagram: 'Diagrama',
  volume: 'Volumen',
  lines: 'Variantes: {n}',
  pieces: 'R D T A C',
  play: 'Jugar la posición contra el ordenador',
  replay: 'Reproducir la partida en el tablero',
  solve: 'Resolver',
  board: 'Ver en el tablero',
  peek: 'Mostrar el tablero',
  motifs: {},
  mine: { games: 'Tus partidas: {n} · {p} %', none: 'Aún sin jugar', play: 'Jugar con', learn: 'Aprender con', white: 'blancas', black: 'negras' },
  see: 'véase', seeAlso: 'véase también',
  aliases: {},
  books: {
    ...en.books, history, classics, openings, endgame, tactics, basics, rules,
    register: {
      title: 'Índice general',
      subtitle: 'Todos los libros de la A a la Z',
      short: 'Índice',
      preface: `
# Prefacio

Este índice reúne los términos de todos los libros de la biblioteca. Tras cada término figuran los libros en los que aparece y las páginas correspondientes; un clic en un número de página saca ese libro de la estantería y lo abre por ese lugar.

Las remisiones llevan de una palabra al término bajo el que está recogida: pieza clavada, *véase* clavada. Donde ayuda un término relacionado, se lee *véase también*.
`,
      text: '',
    },
  },
};
