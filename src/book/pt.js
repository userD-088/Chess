// The library's books in Portuguese (markup: parse() in markup.js); each book is a file of its own, src/book/pt/.
// A book not translated yet is read in English.
import history from './pt/history.js';
import classics from './pt/classics.js';
import openings from './pt/openings.js';
import endgame from './pt/endgame.js';
import tactics from './pt/tactics.js';
import basics from './pt/basics.js';
import rules from './pt/rules.js';

export default {
  contents: 'Sumário',
  index: 'Índice remissivo',
  appendix: 'Apêndice',
  diagram: 'Diagrama',
  volume: 'Volume',
  lines: 'Variantes: {n}',
  pieces: 'R D T B C',
  play: 'Jogar a posição contra o computador',
  replay: 'Reproduzir a partida no tabuleiro',
  solve: 'Resolver',
  board: 'Ver no tabuleiro',
  peek: 'Mostrar o tabuleiro',
  motifs: { mate: ['tactics', 'padrão de mate'], fork: ['tactics', 'garfo'], loose: ['tactics', 'peça desprotegida'], hung: ['basics', 'peça pendurada'] },
  mine: { games: 'Suas partidas: {n} · {p}%', none: 'Ainda não jogada', play: 'Jogar de', learn: 'Treinar de', playHint: 'Uma partida contra o computador que começa com esta abertura', learnHint: 'O treino de aberturas mostra os lances e depois pergunta por eles. A linha entra no seu repertório e volta no treino.', drop: 'No seu repertório – clique para retirar a linha', white: 'brancas', black: 'pretas' },
  see: 'ver', seeAlso: 'ver também',
  aliases: {
    'mate': 'xeque-mate', 'relógio': 'relógio de xadrez', 'isolani': 'peão isolado', 'peça cravada': 'cravada', 'sacrifício de dama': 'sacrifício',
    'meio-jogo': 'tática; estratégia', 'padrões de mate': 'mates básicos; mate do corredor; mate sufocado', 'Ruy López': 'abertura espanhola',
    'roque': 'roque pequeno; roque grande', 'repetição': 'tripla repetição', 'ataque duplo': 'garfo', 'rei': 'segurança do rei; caça ao rei',
    'dama': 'mate com a dama', 'torre': 'final de torres; mate com a torre', 'bispo': 'par de bispos; bispo ruim; bispo da cor errada',
    'cavalo': 'garfo; posto avançado', 'peão': 'peão passado; peões dobrados; peão isolado; peão atrasado; peão de torre',
    'Luis Ramírez de Lucena': 'posição de Lucena', 'Philidor': 'posição de Philidor', 'Ruy López de Segura': 'abertura espanhola',
  },
  books: {
    rules, basics, tactics, endgame, openings, classics, history,
    register: {
      title: 'Índice geral',
      subtitle: 'Todos os livros de A a Z',
      short: 'Índice',
      preface: `
# Prefácio

Este índice reúne os termos de todos os livros da biblioteca. Depois de cada termo vêm os livros em que ele aparece e as páginas correspondentes; um clique num número de página tira o livro da estante e o abre nesse lugar.

As remissões levam de uma palavra ao termo sob o qual ela está registrada: peça cravada, *ver* cravada. Onde um termo relacionado ajuda, lê-se *ver também*.
`,
      text: '',
    },
  },
};
