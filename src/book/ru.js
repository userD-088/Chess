// The library's books in Russian (markup: parse() in markup.js); each book is a file of its own, src/book/ru/.
// A book not translated yet is read in English.
import history from './ru/history.js';
import classics from './ru/classics.js';
import openings from './ru/openings.js';
import endgame from './ru/endgame.js';
import tactics from './ru/tactics.js';
import basics from './ru/basics.js';
import rules from './ru/rules.js';

export default {
  contents: 'Содержание',
  index: 'Указатель',
  appendix: 'Приложение',
  diagram: 'Диаграмма',
  volume: 'Том',
  lines: 'Вариантов: {n}',
  pieces: 'Кр Ф Л С К',
  play: 'Доиграть позицию с компьютером',
  replay: 'Воспроизвести партию на доске',
  solve: 'Решить',
  board: 'Показать на доске',
  peek: 'Показать доску',
  motifs: { mate: ['tactics', 'матовая картина'], fork: ['tactics', 'вилка'], loose: ['tactics', 'незащищённая фигура'], hung: ['basics', 'висящая фигура'],
    // the endings the analysis names (engine/analysis.js endingOf)
    pawns: ['endgame', 'пешечный эндшпиль'], square: ['endgame', 'правило квадрата'], opposition: ['endgame', 'оппозиция'],
    edgePawn: ['endgame', 'ладейная пешка'], queenMate: ['endgame', 'мат ферзём'], rookMate: ['endgame', 'мат ладьёй'],
    twoBishops: ['endgame', 'два слона'], twoKnights: ['endgame', 'два коня'], bishopKnight: ['endgame', 'слон и конь'],
    minor: ['endgame', 'эндшпиль лёгких фигур'], bishopVsKnight: ['endgame', 'слон против коня'], oppositeBishops: ['endgame', 'разноцветные слоны'],
    knights: ['endgame', 'коневой эндшпиль'], rooks: ['endgame', 'ладейный эндшпиль'], lucena: ['endgame', 'позиция Лусены'],
    philidor: ['endgame', 'позиция Филидора'], cutOff: ['endgame', 'отрезанный король'], rookPawn: ['endgame', 'ладья против пешки'],
    rookUp: ['endgame', 'лишняя пешка'], queenPawn: ['endgame', 'ферзь против пешки'], queenRook: ['endgame', 'ферзь против ладьи'],
    rookBishop: ['endgame', 'ладья против слона'], rookKnight: ['endgame', 'ладья против коня'], wrongBishop: ['endgame', 'слон не того цвета'],
    insufficient: ['endgame', 'недостаточный материал'], queens: ['endgame', 'ферзевый эндшпиль'],
  },
  mine: { games: 'Ваши партии: {n} · {p} %', none: 'Ещё не сыграно', play: 'Играть за', learn: 'Тренироваться за', playHint: 'Партия против компьютера, которая начинается этим дебютом', learnHint: 'Тренажёр дебютов покажет ходы, а затем спросит их. Вариант попадёт в ваш репертуар и вернётся на тренировке.', drop: 'В вашем репертуаре – нажмите, чтобы убрать вариант', white: 'белых', black: 'чёрных' },
  see: 'см.', seeAlso: 'см. также',
  aliases: {
    'шах и мат': 'мат', 'часы': 'шахматные часы', 'связанная фигура': 'связка', 'жертва ферзя': 'жертва', 'миттельшпиль': 'тактика; стратегия',
    'матовые картины': 'элементарные маты; мат на последней горизонтали; спёртый мат', 'Руй Лопес': 'испанская партия',
    'рокировка': 'короткая рокировка; длинная рокировка', 'повторение': 'троекратное повторение', 'двойной удар': 'вилка',
    'король': 'безопасность короля; охота на короля', 'ферзь': 'мат ферзём', 'ладья': 'ладейный эндшпиль; мат ладьёй',
    'слон': 'два слона; плохой слон; слон не того цвета', 'конь': 'вилка; форпост',
    'пешка': 'проходная пешка; сдвоенные пешки; изолированная пешка; отсталая пешка; ладейная пешка', 'Луис Рамирес де Лусена': 'позиция Лусены',
    'Филидор': 'позиция Филидора', 'Руй Лопес де Сегура': 'испанская партия',
  },
  books: {
    rules, basics, tactics, endgame, openings, classics, history,
    register: {
      title: 'Общий указатель',
      subtitle: 'Все книги от А до Я',
      short: 'Указатель',
      preface: `
# Предисловие

Этот указатель собирает термины всех книг библиотеки. За каждым термином следуют книги, в которых он встречается, и страницы в них; щелчок по номеру страницы снимает книгу с полки и открывает её на этом месте.

Ссылки ведут от слова к термину, под которым оно стоит: связанная фигура, *см.* связка. Где помогает родственный термин, стоит *см. также*.
`,
      text: '',
    },
  },
};
