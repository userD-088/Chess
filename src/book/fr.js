// The library's books in French (markup: parse() in markup.js); each book is a file of its own, src/book/fr/.
// A book not translated yet is read in English.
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
  motifs: { mate: ['tactics', 'motif de mat'], fork: ['tactics', 'fourchette'], loose: ['tactics', 'pièce non défendue'], hung: ['basics', 'pièce en prise'] },
  mine: { games: 'Vos parties : {n} · {p} %', none: 'Pas encore jouée', play: 'Jouer avec', learn: 'S’entraîner avec', playHint: 'Une partie contre l’ordinateur qui commence par cette ouverture', learnHint: 'L’entraînement aux ouvertures vous montre les coups, puis vous les demande. La ligne entre dans votre répertoire et revient à l’entraînement.', drop: 'Dans votre répertoire – cliquez pour retirer la ligne', white: 'les Blancs', black: 'les Noirs' },
  see: 'voir', seeAlso: 'voir aussi',
  aliases: {
    'mat': 'échec et mat', 'pendule d’échecs': 'pendule', 'isolani': 'pion isolé', 'pièce clouée': 'clouage', 'sacrifice de dame': 'sacrifice',
    'milieu de partie': 'tactique; stratégie', 'motifs de mat': 'mats élémentaires; mat du couloir; mat à l’étouffée',
    'Ruy López': 'partie espagnole', 'roque': 'petit roque; grand roque', 'répétition': 'triple répétition', 'attaque double': 'fourchette',
    'roi': 'sécurité du roi; chasse au roi', 'dame': 'mat avec la dame', 'tour': 'finale de tours; mat avec la tour',
    'fou': 'paire de fous; mauvais fou; fou de la mauvaise couleur', 'cavalier': 'fourchette; avant-poste',
    'pion': 'pion passé; pions doublés; pion isolé; pion arriéré; pion-tour', 'Luis Ramírez de Lucena': 'position de Lucena',
    'Philidor': 'position de Philidor', 'Ruy López de Segura': 'partie espagnole',
  },
  books: {
    rules, basics, tactics, endgame, openings, classics, history,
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
