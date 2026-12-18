// The library's books in Russian (markup: parse() in markup.js); each book is a file of its own, src/book/ru/.
// A book not translated yet is read in English.
import en from './en.js';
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
  motifs: {},
  mine: { games: 'Ваши партии: {n} · {p} %', none: 'Ещё не сыграно', play: 'Играть за', learn: 'Изучать за', white: 'белых', black: 'чёрных' },
  see: 'см.', seeAlso: 'см. также',
  aliases: {},
  books: {
    ...en.books, history, classics, openings, endgame, tactics, basics, rules,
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
