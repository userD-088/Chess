// The library's books in Dutch (markup: parse() in markup.js); each book is a file of its own, src/book/nl/.
// A book not translated yet is read in English.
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
  motifs: { mate: ['tactics', 'matpatroon'], fork: ['tactics', 'vork'], loose: ['tactics', 'ongedekt stuk'], hung: ['basics', 'hangend stuk'],
    // the endings the analysis names (engine/analysis.js endingOf)
    pawns: ['endgame', 'pionneneindspel'], square: ['endgame', 'regel van het vierkant'], opposition: ['endgame', 'oppositie'],
    edgePawn: ['endgame', 'randpion'], queenMate: ['endgame', 'mat met de dame'], rookMate: ['endgame', 'mat met de toren'],
    twoBishops: ['endgame', 'loperpaar'], twoKnights: ['endgame', 'twee paarden'], bishopKnight: ['endgame', 'loper en paard'],
    minor: ['endgame', 'lichtstukeindspel'], bishopVsKnight: ['endgame', 'loper tegen paard'], oppositeBishops: ['endgame', 'ongelijke lopers'],
    knights: ['endgame', 'paardeneindspel'], rooks: ['endgame', 'toreneindspel'], lucena: ['endgame', 'stelling van Lucena'],
    philidor: ['endgame', 'stelling van Philidor'], cutOff: ['endgame', 'afgesneden koning'], rookPawn: ['endgame', 'toren tegen pion'],
    rookUp: ['endgame', 'pion meer'], queenPawn: ['endgame', 'dame tegen pion'], queenRook: ['endgame', 'dame tegen toren'],
    rookBishop: ['endgame', 'toren tegen loper'], rookKnight: ['endgame', 'toren tegen paard'], wrongBishop: ['endgame', 'verkeerde loper'],
    insufficient: ['endgame', 'onvoldoende materiaal'], queens: ['endgame', 'dame-eindspel'],
  },
  mine: { games: 'Jouw partijen: {n} · {p}%', none: 'Nog niet gespeeld', play: 'Spelen met', learn: 'Oefenen met', playHint: 'Een partij tegen de computer die met deze opening begint', learnHint: 'De openingstrainer laat je de zetten zien en vraagt ze daarna op. De variant komt in je repertoire en keert terug in de training.', drop: 'In je repertoire – klik om de variant eruit te halen', white: 'wit', black: 'zwart' },
  see: 'zie', seeAlso: 'zie ook',
  aliases: {
    'mat': 'schaakmat', 'klok': 'schaakklok', 'isolani': 'geïsoleerde pion', 'gepend stuk': 'penning', 'damesoffer': 'offer',
    'middenspel': 'tactiek; strategie', 'matpatronen': 'basismatten; mat op de achterste rij; stikmat', 'Ruy Lopez': 'Spaanse opening',
    'rokade': 'korte rokade; lange rokade', 'herhaling': 'drievoudige herhaling', 'dubbele aanval': 'vork',
    'koning': 'koningsveiligheid; koningsjacht', 'dame': 'mat met de dame', 'toren': 'toreneindspel; mat met de toren',
    'loper': 'loperpaar; slechte loper; verkeerde loper', 'paard': 'vork; voorpost',
    'pion': 'vrijpion; dubbelpionnen; geïsoleerde pion; achtergebleven pion; randpion', 'Luis Ramírez de Lucena': 'stelling van Lucena',
    'Philidor': 'stelling van Philidor', 'Ruy López de Segura': 'Spaanse opening',
  },
  books: {
    rules, basics, tactics, endgame, openings, classics, history,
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
