// The library's books in Turkish (markup: parse() in markup.js); each book is a file of its own, src/book/tr/.
// A book not translated yet is read in English.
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
  motifs: { mate: ['tactics', 'mat kalıbı'], fork: ['tactics', 'çatal'], loose: ['tactics', 'korumasız taş'], hung: ['basics', 'asılı taş'],
    // the endings the analysis names (engine/analysis.js endingOf)
    pawns: ['endgame', 'piyon oyun sonu'], square: ['endgame', 'kare kuralı'], opposition: ['endgame', 'opozisyon'],
    edgePawn: ['endgame', 'kale piyonu'], queenMate: ['endgame', 'vezirle mat'], rookMate: ['endgame', 'kaleyle mat'],
    twoBishops: ['endgame', 'fil çifti'], twoKnights: ['endgame', 'iki at'], bishopKnight: ['endgame', 'fil ve at'],
    minor: ['endgame', 'hafif taş oyun sonu'], bishopVsKnight: ['endgame', 'at karşısında fil'], oppositeBishops: ['endgame', 'zıt renkli filler'],
    knights: ['endgame', 'at oyun sonu'], rooks: ['endgame', 'kale oyun sonu'], lucena: ['endgame', 'Lucena konumu'],
    philidor: ['endgame', 'Philidor konumu'], cutOff: ['endgame', 'kesilmiş şah'], rookPawn: ['endgame', 'piyon karşısında kale'],
    rookUp: ['endgame', 'fazla piyon'], queenPawn: ['endgame', 'piyon karşısında vezir'], queenRook: ['endgame', 'kale karşısında vezir'],
    rookBishop: ['endgame', 'fil karşısında kale'], rookKnight: ['endgame', 'at karşısında kale'], wrongBishop: ['endgame', 'yanlış fil'],
    insufficient: ['endgame', 'yetersiz materyal'], queens: ['endgame', 'vezir oyun sonu'],
  },
  mine: { games: 'Oyunların: {n} · %{p}', none: 'Henüz oynanmadı', play: 'Oyna:', learn: 'Çalış:', playHint: 'Bu açılışla başlayan, bilgisayara karşı bir oyun', learnHint: 'Açılış antrenmanı hamleleri gösterir, sonra sorar. Varyant repertuvarına girer ve antrenmanda yeniden karşına çıkar.', drop: 'Repertuvarında – varyantı çıkarmak için tıkla', white: 'Beyaz', black: 'Siyah' },
  see: 'bkz.', seeAlso: 'ayrıca bkz.',
  aliases: {
    'mat': 'şah mat', 'saat': 'satranç saati', 'yalnız piyon': 'izole piyon', 'açmazdaki taş': 'açmaz', 'vezir fedası': 'feda',
    'oyun ortası': 'taktik; strateji', 'mat kalıpları': 'temel matlar; koridor matı; boğulmuş mat', 'Ruy Lopez': 'İspanyol Açılışı',
    'rok': 'kısa rok; uzun rok', 'tekrar': 'üç kez tekrar', 'çifte saldırı': 'çatal', 'şah': 'şah güvenliği; şah avı', 'vezir': 'vezirle mat',
    'kale': 'kale oyun sonu; kaleyle mat', 'fil': 'fil çifti; kötü fil; yanlış fil', 'at': 'çatal; ileri karakol',
    'piyon': 'geçer piyon; katmerli piyonlar; izole piyon; geri kalmış piyon; kale piyonu', 'Luis Ramírez de Lucena': 'Lucena konumu',
    'Philidor': 'Philidor konumu', 'Ruy López de Segura': 'İspanyol Açılışı',
  },
  books: {
    rules, basics, tactics, endgame, openings, classics, history,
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
