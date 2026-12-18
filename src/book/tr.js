// The library's books in Turkish (markup: parse() in markup.js); each book is a file of its own, src/book/tr/.
// A book not translated yet is read in English.
import en from './en.js';
import history from './tr/history.js';
import classics from './tr/classics.js';
import openings from './tr/openings.js';
import endgame from './tr/endgame.js';
import tactics from './tr/tactics.js';
import basics from './tr/basics.js';
import rules from './tr/rules.js';

export default {
  contents: 'İçindekiler',
  index: 'Dizin',
  appendix: 'Ek',
  diagram: 'Diyagram',
  volume: 'Cilt',
  lines: 'Varyantlar: {n}',
  pieces: 'Ş V K F A',
  play: 'Konumu bilgisayara karşı oyna',
  replay: 'Oyunu tahtada yeniden oynat',
  solve: 'Çöz',
  board: 'Tahtada göster',
  peek: 'Tahtayı göster',
  motifs: {},
  mine: { games: 'Oyunların: {n} · %{p}', none: 'Henüz oynanmadı', play: 'Oyna:', learn: 'Öğren:', white: 'Beyaz', black: 'Siyah' },
  see: 'bkz.', seeAlso: 'ayrıca bkz.',
  aliases: {},
  books: {
    ...en.books, history, classics, openings, endgame, tactics, basics, rules,
    register: {
      title: 'Genel Dizin',
      subtitle: 'A’dan Z’ye bütün kitaplar',
      short: 'Dizin',
      preface: `
# Önsöz

Bu dizin, kütüphanedeki bütün kitapların terimlerini bir araya getirir. Her terimin ardından geçtiği kitaplar ve oradaki sayfalar gelir; bir sayfa numarasına tıklamak kitabı raftan alır ve o yerde açar.

Göndermeler bir sözcükten, altında yer aldığı terime götürür: açmazdaki taş, *bkz.* açmaz. İlgili bir terimin yardımcı olduğu yerde *ayrıca bkz.* yazar.
`,
      text: '',
    },
  },
};
