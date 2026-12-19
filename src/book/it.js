// The library's books in Italian (markup: parse() in markup.js); each book is a file of its own, src/book/it/.
// A book not translated yet is read in English.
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
  motifs: { mate: ['tactics', 'schema di matto'], fork: ['tactics', 'forchetta'], loose: ['tactics', 'pezzo indifeso'], hung: ['basics', 'pezzo in presa'],
    // the endings the analysis names (engine/analysis.js endingOf)
    pawns: ['endgame', 'finale di pedoni'], square: ['endgame', 'regola del quadrato'], opposition: ['endgame', 'opposizione'],
    edgePawn: ['endgame', 'pedone di torre'], queenMate: ['endgame', 'matto di donna'], rookMate: ['endgame', 'matto di torre'],
    twoBishops: ['endgame', 'coppia degli alfieri'], twoKnights: ['endgame', 'due cavalli'], bishopKnight: ['endgame', 'alfiere e cavallo'],
    minor: ['endgame', 'finale di pezzi minori'], bishopVsKnight: ['endgame', 'alfiere contro cavallo'],
    oppositeBishops: ['endgame', 'alfieri di colore contrario'], knights: ['endgame', 'finale di cavallo'], rooks: ['endgame', 'finale di torre'],
    lucena: ['endgame', 'posizione di Lucena'], philidor: ['endgame', 'posizione di Philidor'], cutOff: ['endgame', 're tagliato fuori'],
    rookPawn: ['endgame', 'torre contro pedone'], rookUp: ['endgame', 'pedone in più'], queenPawn: ['endgame', 'donna contro pedone'],
    queenRook: ['endgame', 'donna contro torre'], rookBishop: ['endgame', 'torre contro alfiere'], rookKnight: ['endgame', 'torre contro cavallo'],
    wrongBishop: ['endgame', 'alfiere sbagliato'], insufficient: ['endgame', 'materiale insufficiente'], queens: ['endgame', 'finale di donna'],
  },
  mine: { games: 'Le tue partite: {n} · {p}%', none: 'Non ancora giocata', play: 'Gioca con il', learn: 'Allenati con il', playHint: 'Una partita contro il computer che inizia con questa apertura', learnHint: 'L’allenamento aperture ti mostra le mosse e poi te le chiede. La linea entra nel tuo repertorio e torna nell’allenamento.', drop: 'Nel tuo repertorio – clicca per togliere la linea', white: 'Bianco', black: 'Nero' },
  see: 'vedi', seeAlso: 'vedi anche',
  aliases: {
    'matto': 'scacco matto', 'orologio da scacchi': 'orologio', 'isolani': 'pedone isolato', 'pezzo inchiodato': 'inchiodatura',
    'sacrificio di donna': 'sacrificio', 'mediogioco': 'tattica; strategia',
    'schemi di matto': 'matti elementari; matto del corridoio; matto affogato', 'Ruy López': 'partita spagnola',
    'arrocco': 'arrocco corto; arrocco lungo', 'ripetizione': 'triplice ripetizione', 'attacco doppio': 'forchetta',
    're': 'sicurezza del re; caccia al re', 'donna': 'matto di donna', 'torre': 'finale di torre; matto di torre',
    'alfiere': 'coppia degli alfieri; alfiere cattivo; alfiere sbagliato', 'cavallo': 'forchetta; avamposto',
    'pedone': 'pedone passato; pedoni doppiati; pedone isolato; pedone arretrato; pedone di torre', 'Luis Ramírez de Lucena': 'posizione di Lucena',
    'Philidor': 'posizione di Philidor', 'Ruy López de Segura': 'partita spagnola',
  },
  books: {
    rules, basics, tactics, endgame, openings, classics, history,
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
