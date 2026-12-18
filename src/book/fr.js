// The library's books in French (markup: parse() in markup.js); each book is a file of its own, src/book/fr/.
// A book not translated yet is read in English.
import en from './en.js';
import history from './fr/history.js';
import classics from './fr/classics.js';
import openings from './fr/openings.js';
import endgame from './fr/endgame.js';
import tactics from './fr/tactics.js';
import basics from './fr/basics.js';
import rules from './fr/rules.js';

export default {
  contents: 'Sommaire',
  index: 'Index',
  appendix: 'Annexe',
  diagram: 'Diagramme',
  volume: 'Volume',
  lines: 'Variantes : {n}',
  pieces: 'R D T F C',
  play: 'Jouer la position contre l’ordinateur',
  replay: 'Rejouer la partie sur l’échiquier',
  solve: 'Résoudre',
  board: 'Voir sur l’échiquier',
  peek: 'Montrer l’échiquier',
  motifs: {},
  mine: { games: 'Vos parties : {n} · {p} %', none: 'Pas encore jouée', play: 'Jouer avec', learn: 'Apprendre avec', white: 'les Blancs', black: 'les Noirs' },
  see: 'voir', seeAlso: 'voir aussi',
  aliases: {},
  books: {
    ...en.books, history, classics, openings, endgame, tactics, basics, rules,
    register: {
      title: 'Index général',
      subtitle: 'Tous les livres de A à Z',
      short: 'Index',
      preface: `
# Préface

Cet index réunit les termes de tous les livres de la bibliothèque. Après chaque terme viennent les livres où il figure et les pages correspondantes ; un clic sur un numéro de page sort le livre du rayon et l’ouvre à cet endroit.

Des renvois mènent d’un mot au terme sous lequel il est classé : pièce clouée, *voir* clouage. Là où un terme voisin peut aider, on lit *voir aussi*.
`,
      text: '',
    },
  },
};
