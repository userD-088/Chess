// The library's books in Spanish (markup: parse() in markup.js); each book is a file of its own, src/book/es/.
// A book not translated yet is read in English.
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
  motifs: { mate: ['tactics', 'patrón de mate'], fork: ['tactics', 'horquilla'], loose: ['tactics', 'pieza indefensa'], hung: ['basics', 'pieza colgada'],
    // the endings the analysis names (engine/analysis.js endingOf)
    pawns: ['endgame', 'final de peones'], square: ['endgame', 'regla del cuadrado'], opposition: ['endgame', 'oposición'],
    edgePawn: ['endgame', 'peón de torre'], queenMate: ['endgame', 'mate de dama'], rookMate: ['endgame', 'mate de torre'],
    twoBishops: ['endgame', 'pareja de alfiles'], twoKnights: ['endgame', 'dos caballos'], bishopKnight: ['endgame', 'alfil y caballo'],
    minor: ['endgame', 'final de piezas menores'], bishopVsKnight: ['endgame', 'alfil contra caballo'],
    oppositeBishops: ['endgame', 'alfiles de distinto color'], knights: ['endgame', 'final de caballos'], rooks: ['endgame', 'final de torres'],
    lucena: ['endgame', 'posición de Lucena'], philidor: ['endgame', 'posición de Philidor'], cutOff: ['endgame', 'rey cortado'],
    rookPawn: ['endgame', 'torre contra peón'], rookUp: ['endgame', 'peón de más'], queenPawn: ['endgame', 'dama contra peón'],
    queenRook: ['endgame', 'dama contra torre'], rookBishop: ['endgame', 'torre contra alfil'], rookKnight: ['endgame', 'torre contra caballo'],
    wrongBishop: ['endgame', 'alfil del color equivocado'], insufficient: ['endgame', 'material insuficiente'], queens: ['endgame', 'final de damas'],
  },
  mine: { games: 'Tus partidas: {n} · {p} %', none: 'Aún sin jugar', play: 'Jugar con', learn: 'Practicar con', playHint: 'Una partida contra el ordenador que empieza con esta apertura', learnHint: 'El entrenador de aperturas te muestra las jugadas y luego te las pregunta. La línea entra en tu repertorio y vuelve en el entrenamiento.', drop: 'En tu repertorio: haz clic para quitar la línea', white: 'blancas', black: 'negras' },
  see: 'véase', seeAlso: 'véase también',
  aliases: {
    'mate': 'jaque mate', 'reloj': 'reloj de ajedrez', 'isolani': 'peón aislado', 'pieza clavada': 'clavada', 'sacrificio de dama': 'sacrificio',
    'medio juego': 'táctica; estrategia', 'patrones de mate': 'mates básicos; mate del pasillo; mate de la coz', 'Ruy López': 'apertura española',
    'enroque': 'enroque corto; enroque largo', 'repetición': 'triple repetición', 'ataque doble': 'horquilla',
    'rey': 'seguridad del rey; caza del rey', 'dama': 'mate de dama', 'torre': 'final de torres; mate de torre',
    'alfil': 'pareja de alfiles; alfil malo; alfil del color equivocado', 'caballo': 'horquilla; puesto avanzado',
    'peón': 'peón pasado; peones doblados; peón aislado; peón retrasado; peón de torre', 'Luis Ramírez de Lucena': 'posición de Lucena',
    'Philidor': 'posición de Philidor', 'Ruy López de Segura': 'apertura española',
  },
  books: {
    rules, basics, tactics, endgame, openings, classics, history,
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
