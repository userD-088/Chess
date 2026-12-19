// The library's books in Polish (markup: parse() in markup.js); each book is a file of its own, src/book/pl/.
// A book not translated yet is read in English.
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
  motifs: { mate: ['tactics', 'motyw matowy'], fork: ['tactics', 'widełki'], loose: ['tactics', 'niebroniona bierka'], hung: ['basics', 'wisząca bierka'],
    // the endings the analysis names (engine/analysis.js endingOf)
    pawns: ['endgame', 'końcówka pionowa'], square: ['endgame', 'reguła kwadratu'], opposition: ['endgame', 'opozycja'],
    edgePawn: ['endgame', 'pion wieżowy'], queenMate: ['endgame', 'mat hetmanem'], rookMate: ['endgame', 'mat wieżą'],
    twoBishops: ['endgame', 'para gońców'], twoKnights: ['endgame', 'dwa skoczki'], bishopKnight: ['endgame', 'goniec i skoczek'],
    minor: ['endgame', 'końcówka lekkofigurowa'], bishopVsKnight: ['endgame', 'goniec przeciw skoczkowi'],
    oppositeBishops: ['endgame', 'gońce różnopolowe'], knights: ['endgame', 'końcówka skoczkowa'], rooks: ['endgame', 'końcówka wieżowa'],
    lucena: ['endgame', 'pozycja Luceny'], philidor: ['endgame', 'pozycja Philidora'], cutOff: ['endgame', 'odcięty król'],
    rookPawn: ['endgame', 'wieża przeciw pionowi'], rookUp: ['endgame', 'pion więcej'], queenPawn: ['endgame', 'hetman przeciw pionowi'],
    queenRook: ['endgame', 'hetman przeciw wieży'], rookBishop: ['endgame', 'wieża przeciw gońcowi'],
    rookKnight: ['endgame', 'wieża przeciw skoczkowi'], wrongBishop: ['endgame', 'niewłaściwy goniec'],
    insufficient: ['endgame', 'niewystarczający materiał'], queens: ['endgame', 'końcówka hetmańska'],
  },
  mine: { games: 'Twoje partie: {n} · {p}%', none: 'Jeszcze nie grane', play: 'Graj', learn: 'Ćwicz', playHint: 'Partia z komputerem, która zaczyna się od tego debiutu', learnHint: 'Trening debiutów pokazuje ruchy, a potem o nie pyta. Wariant trafia do twojego repertuaru i wraca na treningu.', drop: 'W twoim repertuarze – kliknij, aby usunąć wariant', white: 'białymi', black: 'czarnymi' },
  see: 'zob.', seeAlso: 'zob. też',
  aliases: {
    'szach-mat': 'mat', 'zegar': 'zegar szachowy', 'izolak': 'pion izolowany', 'związana figura': 'związanie', 'ofiara hetmana': 'ofiara',
    'gra środkowa': 'taktyka; strategia', 'motywy matowe': 'maty elementarne; mat na ostatniej linii; mat zduszony', 'Ruy Lopez': 'partia hiszpańska',
    'roszada': 'krótka roszada; długa roszada', 'powtórzenie': 'trzykrotne powtórzenie', 'podwójny atak': 'widełki',
    'król': 'bezpieczeństwo króla; polowanie na króla', 'hetman': 'mat hetmanem', 'wieża': 'końcówka wieżowa; mat wieżą',
    'goniec': 'para gońców; zły goniec; niewłaściwy goniec', 'skoczek': 'widełki; forpost',
    'pion': 'wolny pion; piony zdwojone; pion izolowany; pion zacofany; pion wieżowy', 'Luis Ramírez de Lucena': 'pozycja Luceny',
    'Philidor': 'pozycja Philidora', 'Ruy López de Segura': 'partia hiszpańska',
  },
  books: {
    rules, basics, tactics, endgame, openings, classics, history,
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
