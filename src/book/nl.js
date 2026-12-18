// The library's books in Dutch (markup: parse() in markup.js); each book is a file of its own, src/book/nl/.
// A book not translated yet is read in English.
import en from './en.js';
import history from './nl/history.js';
import classics from './nl/classics.js';
import openings from './nl/openings.js';
import endgame from './nl/endgame.js';
import tactics from './nl/tactics.js';
import basics from './nl/basics.js';
import rules from './nl/rules.js';

export default {
  contents: 'Inhoud',
  index: 'Register',
  appendix: 'Bijlage',
  diagram: 'Diagram',
  volume: 'Deel',
  lines: 'Varianten: {n}',
  pieces: 'K D T L P',
  play: 'Speel de stelling uit tegen de computer',
  replay: 'Speel de partij na op het bord',
  solve: 'Oplossen',
  board: 'Bekijk op het bord',
  peek: 'Toon het bord',
  motifs: {},
  mine: { games: 'Jouw partijen: {n} · {p}%', none: 'Nog niet gespeeld', play: 'Spelen met', learn: 'Leren met', white: 'wit', black: 'zwart' },
  see: 'zie', seeAlso: 'zie ook',
  aliases: {},
  books: {
    ...en.books, history, classics, openings, endgame, tactics, basics, rules,
    register: {
      title: 'Algemeen register',
      subtitle: 'Alle boeken van A tot Z',
      short: 'Register',
      preface: `
# Voorwoord

Dit register bevat de trefwoorden van alle boeken in de bibliotheek. Na elk trefwoord volgen de boeken waarin het voorkomt en de bladzijden daar; een klik op een paginanummer haalt het boek uit de kast en slaat het op die plek open.

Verwijzingen leiden van een woord naar het trefwoord waaronder het staat: gepend stuk, *zie* penning. Waar een verwant trefwoord helpt, staat *zie ook*.
`,
      text: '',
    },
  },
};
