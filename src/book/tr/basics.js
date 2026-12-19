export default {
  title: 'Satrancın Temelleri',
  subtitle: 'Tahta · Taşlar · Kurallar · Notasyon',
  short: 'Temeller',
  preface: `
# Önsöz

Bu kitap satrancı en baştan anlatır: tahtayı ve taşları, özel hamleleri, şahı, matı ve beraberliği, notasyonu ve turnuvada tahta başında nasıl davranılacağını. Bir kurala hızlıca bakmak için yanındaki küçük kurallar kitapçığını alın; daha fazlasını öğrenmek için *Taktik ve Strateji*’yi alın.

Sayfa çevirmek için sağdaki ya da soldaki sayfaya tıklayın veya ok tuşlarını kullanın. Fare tekerleği kitabı yaklaştırır ve yeniden uzaklaştırır. İçindekilerdeki ya da dizindeki bir maddeye tıklamak, o maddenin sayfasını açar; Home içindekilere, End dizine götürür. Kırmızı kurdele kaldığınız yeri tutar.
`,
  text: `
# Oyun

Satranç, sırayla hamle yapan iki oyuncu için bir oyundur. İçinde şans yoktur: daha iyi plan yapan ve daha doğru hesaplayan kazanır. İnsanları bin yılı aşkın bir süredir büyülemesinin nedeni de tam olarak budur.

## Tahta ve kareler {satranç tahtası; kare; dikey; yatay; çapraz}

Oyun, sırayla açık ve koyu renkli 64 kareden oluşan bir tahtada oynanır. Tahta, her oyuncunun kendisine en yakın sağ köşesinde açık renkli bir kare olacak biçimde konur. “Sağda beyaz” kuralı buradan gelir.

Dikey sıralara *dikey* denir ve a’dan h’ye harflerle gösterilir; yatay sıralara *yatay* denir ve Beyaz’ın tarafından sayılarak 1’den 8’e numaralandırılır. Böylece her karenin kendi adı olur: e4, e dikeyi ile dördüncü yatayın kesiştiği yerdedir. Aynı renkteki karelerin oluşturduğu eğik sıralara *çapraz* denir.

## Başlangıç konumu {başlangıç konumu}

@ rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR | | | Başlangıç konumu. Sağ alt köşede açık renkli bir kare var.

Başlangıçta beyaz taşlar birinci yatayda, önlerinde de ikinci yatayda sekiz beyaz piyon durur. Siyah, sekizinci ve yedinci yatayda ayna görüntüsü gibi dizilir. Dışarıdan içeriye doğru kale, at ve fil gelir; ortada vezir ve şah durur. Vezir kendi renginde durur: beyaz vezir açık renkli d1 karesinde, siyah vezir koyu renkli d8 karesinde.

## Amaç {oyunun amacı; taş alma}

İlk hamleyi Beyaz yapar, sonra oyuncular sırayla, her seferinde tam bir hamle yapar. Hiçbir taş kendi tarafından bir taşın bulunduğu kareye gidemez. Rakip bir taşın bulunduğu kareye giderse o taş *alınır* ve tahtadan kaldırılır.

Amaç, rakip şahı mat etmektir: ona öyle saldırmak ki saldırıdan hiçbir şekilde kurtulamasın. Şahın kendisi asla alınmaz, çünkü oyun ondan önce biter. Bir oyun ayrıca terk ya da süre aşımıyla da sonuçlanabilir veya kazananı olmadan, *beraberlikle* bitebilir.

# Taşlar {taşların hareketi}

Her taşın kendine özgü bir hareket biçimi vardır. At dışında hiçbir taş başka taşların üzerinden atlayamaz: yolu, kendi tarafından bir taşın önünde ya da aldığı rakip bir taşın üzerinde biter.

## Şah {şah}

@ 8/8/8/8/3K4/8/8/8 | c5 d5 e5 c4 e4 c3 d3 e3 | | d4’teki şah sekiz kareye ulaşır.

Şah her yöne bir kare gider. Ama rakip bir taşın saldırdığı kareye asla gidemez, çünkü kendini şaha sokamaz. İki şahın asla yan yana duramamasının nedeni de budur. Oyunda bir kez bir kaleyle birlikte rok yapabilir; nasıl yapılacağını bir sonraki bölüm anlatır.

## Vezir {vezir}

@ 8/8/8/8/3Q4/8/8/8 | a4 b4 c4 e4 f4 g4 h4 d1 d2 d3 d5 d6 d7 d8 a1 b2 c3 e5 f6 g7 h8 a7 b6 c5 e3 f2 g1 | | d4’teki vezir 27 kareyi kontrol eder.

Vezir en güçlü taştır. Yol açık olduğu sürece düz bir çizgide (yatay, dikey ya da çapraz) istediği kadar gider. Bu kadar çok şey yapabildiği için çok erken oyuna çıkmamalıdır: yoksa daha değersiz taşlar onu kovalar ve zaman kazanır.

## Kale {kale}

@ 8/8/8/8/3R4/8/8/8 | a4 b4 c4 e4 f4 g4 h4 d1 d2 d3 d5 d6 d7 d8 | | d4’teki kale 14 kareye ulaşır.

Kale yatay ya da dikey olarak istediği kadar gider. Bütün gücünü açık dikeylerde ve yedinci yatayda gösterir; oyun sonunda çoğu zaman en önemli taştır.

## Fil {fil}

@ 8/8/8/8/3B4/8/8/8 | a1 b2 c3 e5 f6 g7 h8 a7 b6 c5 e3 f2 g1 | | d4’teki fil, hepsi aynı renkte olan 13 kareye ulaşır.

Fil çapraz olarak istediği kadar gider. Bu yüzden her zaman başladığı renkte kalır: her oyuncunun bir beyaz kare fili, bir de siyah kare fili vardır.

## At {at}

@ 8/8/8/8/3N4/8/8/8 | c6 e6 f5 f3 e2 c2 b3 b5 | | d4’teki at sekiz kareye ulaşır.

At L biçiminde gider: iki kare düz ve bir kare yana. Başka taşların üzerinden atlayan tek taştır ve her hamlede bulunduğu karenin rengini değiştirir. Kenarda gücünün büyük bölümünü yitirir; bu yüzden kenardaki atın zayıf at olduğu söylenir.

## Piyon {piyon}

@ 8/8/3p1p2/4P3/8/8/3P4/8 | d3 d4 e6 d6 f6 | | d2’deki piyon bir ya da iki kare ilerleyebilir; e5’teki piyon e6’ya gidebilir ya da d6’da veya f6’da taş alabilir.

Piyon bir kare dümdüz ileri gider, asla geri gitmez. Başlangıç karesinden bir seferde iki kare de ilerleyebilir. Ama yürüdüğünden farklı alır: çapraz ileri, iki komşu kareden birine. Hemen önünde bir taş varsa tıkanmış olur.

Bir piyon son yataya ulaşınca ne olduğunu ve geçerken nasıl aldığını bir sonraki bölüm anlatır.

## Taşların değeri {taşların değeri; materyal; kalite}

Değişimlerde kabaca piyon cinsinden hesap yapılır:

| Taş | Değer |
| Piyon | 1 |
| At | 3 |
| Fil | 3 |
| Kale | 5 |
| Vezir | 9 |
| Şah | paha biçilmez |

Bir fil ya da at karşılığında kale kazanmaya *kalite* kazanmak denir. Sayılar yalnızca bir yol göstericidir: etkin bir taş, sıkışıp kalmış bir taştan çok daha değerli olabilir.

## Takım hâlinde taşlar {batarya; taşların uyumu}

Tek başına bir taş nadiren çok şey başarır; taşlar birlikte güçlenir. Vezir ile bir fil bir çaprazda ya da iki kale bir dikeyde arka arkaya durduğunda buna *batarya* denir: arkadaki taş öndekini destekler ve birlikte aynı kareye iki kez saldırırlar. Örneğin vezir ile fil birlikte h7’yi hedef alır ya da katlanmış iki kale açık bir dikeyden içeri girer.

Savunmada da uyum önemlidir: birbirini koruyan taşlara saldırmak zordur, korunmayan bir taş ise kolay bir hedeftir. Bu yüzden pratik kural şudur: her taş ya korunmalı ya da bir görevi olmalıdır.

# Özel hamleler

Üç kural taşların hareketini tamamlar: rok, geçerken alma ve terfi.

## Rok {rok; kısa rok; uzun rok}

Oyunda bir kez şah ve kale birlikte hareket edebilir: şah kaleye doğru iki kare gider, kale de şahın az önce üzerinden geçtiği kareye atlar. *Kısa roktan* (0-0) sonra beyaz şah g1’de, kale f1’de durur; *uzun roktan* (0-0-0) sonra şah c1’de, kale d1’dedir. Aynısı sekizinci yatayda Siyah için de geçerlidir.

@s 4k3/8/8/8/8/8/PPP2PPP/R4RK1 | g1 f1 | | Kısa roktan sonra.
@s 4k3/8/8/8/8/8/PPP2PPP/2KR3R | c1 d1 | | Uzun roktan sonra.

Rok yalnızca şu durumda yapılabilir:

- ne şah ne de ilgili kale daha önce oynamıştır,
- şah ile kale arasındaki bütün kareler boştur,
- şah şahta değildir,
- şah, rakip bir taşın saldırdığı bir kareden geçmez ve böyle bir kareye gitmez.

Kale ise saldırı altında olabilir, uzun rokta saldırı altındaki bir kareden de geçebilir. Marble Chess’te rok, şahı iki kare ya da doğrudan kalenin üzerine götürerek yapılır.

> Chess960’ta şah ve kaleler başka karelerden başlar. Ama roktan sonra tıpkı klasik satrançtaki gibi dururlar: şah g1’de ve kale f1’de ya da şah c1’de ve kale d1’de.

## Geçerken alma {geçerken alma}

@ 4k3/8/8/3pP3/8/8/8/4K3 | d6 | e5d6 | Siyah az önce d7-d5 oynadı. Beyaz exd6 e.p. oynayıp d5’teki piyonu tahtadan alabilir.

Bir piyon başlangıç karesinden iki kare ilerleyip rakip bir piyonun hemen yanına gelirse, o piyon onu sanki yalnızca bir kare ilerlemiş gibi alabilir. Buna yalnızca hemen bir sonraki hamlede izin verilir; sonra hak düşer. Notasyonda çoğu zaman Fransızca *en passant*, “geçerken” sözünden “e.p.” eklenir.

## Terfi {terfi; eksik terfi}

@ 8/k3P3/8/8/8/8/8/4K3 | e8 | e7e8 | Piyon e8’e gider ve vezir olur: e8=V.

Bir piyon son yataya ulaşınca, aynı hamlede kendi renginde bir vezire, kaleye, file ya da ata dönüştürülür. Tahtada hâlâ hangi taşlar bulunursa bulunsun, oyuncu serbestçe seçer. Genellikle vezir alınır. Pattan kaçınmak ya da şahla hemen kazanmak için ata ya da kaleye *eksik terfi* gerekebilir. Marble Chess’te seçilebilecek dört taş piyonun üzerinde süzülür.

# Şah, mat ve beraberlik

## Şah çekme {şah çekme}

Bir taş rakip şaha saldırdığında o şah *şahtadır*. Şaha hemen, üç yoldan biriyle karşılık verilmelidir:

- şah güvenli bir kareye gider,
- şah çeken taş alınır,
- araya bir taş konur (bu, atlara ve piyonlara karşı işe yaramaz).

Kendi şahını şahta bırakan ya da şaha sokan bir hamleye izin verilmez.

## Şah mat {şah mat; aptal matı}

@ f2f3 e7e5 g2g4 d8h4 | | h4e1 | Aptal matı: h4’teki vezir beyaz şahı mat eder.

Bir şaha bu yollardan hiçbiriyle karşılık verilemiyorsa şah *mat* olmuştur ve oyun kaybedilmiştir. Mümkün olan en kısa mat, yalnızca iki hamleden sonra gelen aptal matıdır: 1.f3 e5 2.g4 Vh4#.

## Pat {pat}

@ k7/8/1Q6/8/8/8/8/7K | | | Sıra Siyah’ta, Siyah şahta değil ve oynayamıyor: pat.

Sırası gelen oyuncunun hiçbir kurala uygun hamlesi yoksa ama şahta da değilse, bu *pattır*. Rakip çok önde olsa bile oyun hemen berabere biter. Bu yüzden dikkatli olun, özellikle oyun sonunda çok materyal varken.

## Beraberlik {beraberlik; üç kez tekrar; elli hamle kuralı; yetersiz materyal}

Bir oyun şu durumlarda berabere biter:

- iki oyuncu beraberlikte anlaşır,
- sırası gelen oyuncu pat olmuştur,
- aynı konum, aynı oyuncu sıradayken üçüncü kez ortaya çıkar (üç kez tekrar),
- iki taraf da son elli hamlesinde piyon oynamamış ve hiçbir şey almamıştır (elli hamle kuralı),
- iki taraf da artık mat edemez; şaha karşı şah ya da şah ve fil veya ata karşı şah gibi (yetersiz materyal).

Turnuvalarda tekrar ya da elli hamle kuralı hakemden istenmelidir; Marble Chess bu durumları kendisi fark eder ve oyunu bitirir.

## Süre aşımı {süre aşımı; düşünme süresi}

Saatle oynarken süresini ilk bitiren kaybeder. Bir istisnası vardır: rakip kalan taşlarıyla hiçbir hamle dizisiyle artık mat edemiyorsa oyun berabere biter.

## Küçük bir sınav

Kendi kendinize çözmeniz için iki konum. “Çöz” düğmesi problemi tahtaya kurar; sonra o problem antrenmanınızda da yer alır.

? 6k1/5ppp/8/8/8/8/5PPP/R5K1 w - - 0 1 | a1a8 | Beyaz bir hamlede mat eder.
? k7/2K5/8/1Q6/8/8/8/8 w - - 0 1 | b5a6 b5a5 b5a4 b5b7 b5b8 | Beyaz mat eder. Pata dikkat!

# Notasyon {notasyon}

Notasyon oyunları yazmayı, yeniden oynamayı ve başkalarına aktarmayı sağlar. Bugün her yerde *cebirsel notasyon* kullanılır.

## Taşlar ve kareler {cebirsel notasyon}

Bir hamle, taşla ve gittiği kareyle anlatılır, örneğin Af3: bir at f3’e gider. Taşlar büyük harflerle kısaltılır; piyon hamlelerine harf konmaz, yani “e4” bir piyonun e4’e gittiği anlamına gelir.

| Taş | Türkçe | İngilizce |
| Şah | Ş | K |
| Vezir | V | Q |
| Kale | K | R |
| Fil | F | B |
| At | A | N |

## İşaretler {notasyon işaretleri}

- **x** taş alır, Fxf7 gibi. Taş alan piyon dikeyini belirtir: exd5
- **+** şah çeker, Vh5+ gibi
- **#** mat eder, Vxf7# gibi
- **0-0** ve **0-0-0** kısa ve uzun roktur
- **e8=V** vezire terfi eder
- **e.p.** geçerken alma demektir

Aynı türden iki taş aynı kareye gidebiliyorsa, taşın çıktığı dikey ya da yatay eklenir: Abd2, b dikeyindeki atın d2’ye gittiği anlamına gelir; K1e2 ise birinci yataydaki kalenin e2’ye gittiği.

## Değerlendirme işaretleri {değerlendirme işaretleri}

Yorumcular hamleleri noktalama işaretleriyle değerlendirir:

| İşaret | Anlamı |
| ! | iyi hamle |
| !! | parlak hamle |
| ? | hata |
| ?? | büyük hata |
| !? | ilginç hamle |
| ?! | şüpheli hamle |

Marble Chess’in analizi yanlışlıkları ?!, hataları ? ve büyük hataları ?? ile işaretler.

## Bir oyunu okumak {hamle kâğıdı; çoban matı}

Hamleler çiftler hâlinde numaralandırılır, önce Beyaz’ınki, sonra Siyah’ınki. Ünlü bir örnek, pek çok acemiyi tuzağa düşürmüş olan çoban matıdır:

1.e4 e5 2.Fc4 Ac6 3.Vh5 Af6?? 4.Vxf7#

@ e2e4 e7e5 f1c4 b8c6 d1h5 g8f6 h5f7 | | | 4.Vxf7# sonrasında şah veziri alamaz, çünkü c4’teki fil onu korur.

Tahta başında iki oyuncu da oyunu bir *hamle kâğıdına* yazar; tıpkı Marble Chess’teki kalemin her hamleyi tahtanın yanındaki kâğıda yazması gibi.

## PGN ve FEN {PGN; FEN}

Bilgisayarda oyunlar genellikle *PGN* (Portable Game Notation) olarak kaydedilir: önce \`[White "Morphy"]\` ve \`[Result "1-0"]\` gibi başlık satırları, sonra hamleler. Tek bir konum ise tek satırda *FEN* (Forsyth-Edwards Notation) ile anlatılır, örneğin başlangıç konumu:

\`rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1\`

Marble Chess arşivinde PGN oyunlarını içe aktarabilir ve herhangi bir oyunu PGN olarak kopyalayabilirsiniz; konum düzenleyicisinde bir FEN girersiniz.

# Tahta başında

Bir kulüpte ya da turnuvada oynayan herkes, taşların hareketinin ötesine geçen birkaç kural ve gelenekle karşılaşır.

## Dokunulan taş {dokunulan taş; j’adoube}

Sıra sizdeyken kendi taşlarınızdan birine bilerek dokunursanız onu oynamak zorundasınız; rakip bir taşa dokunursanız, alabiliyorsanız onu almak zorundasınız. Bıraktığınız taş olduğu yerde kalır. Bir taşı yalnızca düzeltmek istiyorsanız, önce bunu söyleyin: “düzeltiyorum” ya da Fransızca *j’adoube*.

## Satranç saati {satranç saati; artış; yıldırım satranç; hızlı satranç}

Turnuvalarda her oyuncunun kendi düşünme süresi vardır. Hamlenizden sonra saate aynı elle basarsınız; böylece rakibinizin süresi işlemeye başlar. *Artış* ile, örneğin “15+10”, her hamleden sonra ek saniyeler eklenir. Oyunlar bullet (üç dakikanın altı), yıldırım (on dakikaya kadar), hızlı (bir saatin altı) ve birkaç saat sürebilen klasik oyunlar olarak ayrılır.

## Fair play {görgü kuralları; beraberlik teklifi; terk}

- Oyundan önce ve sonra oyuncular el sıkışır.
- Oyun sırasında rakiple konuşulmaz ve rakip rahatsız edilmez.
- Kitap, not ya da bilgisayar gibi yardımcılar yasaktır.
- Beraberlik, kendi hamlenizi yaptıktan sonra ve saate basmadan önce teklif edilir.
- Terk etmek için bunu söylersiniz ya da kendi şahınızı devirirsiniz.
- Kurala aykırı bir hamle geri alınır; turnuvalarda süreye mal olur, ikincisi ise oyunu kaybettirir.

# İyi oynamayı öğrenmek

Kuralları bilen satranç oynayabilir; iyi oynamak ise başka bir iştir. Bu bölüm size daha ilk günden işe yarayan birkaç yol işareti verir.

## Oyunun üç evresi {oyunun evreleri}

Bir oyunun birbirine karışan üç aşaması vardır. *Açılışta* iki taraf da taşlarını oyuna sokar, şahını güvenceye alır ve merkez için savaşır. *Oyun ortasında* taşların çoğu hâlâ tahtadadır; burada planlar, saldırılar ve kombinasyonlar belirleyicidir. *Oyun sonunda* yalnızca birkaç taş kalır, şah savaşan bir taşa dönüşür ve piyonlar terfi için yarışır. *Açılışlar Sözlüğü*, *Taktik ve Strateji* ve *Oyun Sonu Rehberi*, her biri bu aşamalardan birine ayrılmış birer kitaptır.

## Açılış ilkeleri {açılış ilkeleri; gelişim}

- Merkezi piyonlarla tutun ya da kontrol edin, örneğin e4 veya d4 ile.
- Atları ve filleri geliştirin, genellikle önce atları.
- Mümkünse açılışta aynı taşı iki kez oynamayın.
- Veziri çok erken çıkarmayın, yoksa küçük taşlar onu kovalar ve zaman kaybedersiniz.
- Erken rok yapın; böylece şahınız güvende olur ve kaleler birbirine bağlanır.
- Kaleleri açık ya da yarı açık dikeylere yerleştirin.

@ e2e4 e7e5 g1f3 b8c6 f1c4 f8c5 c2c3 g8f6 d2d4 | | | 5.d4’ten sonra İtalyan Oyunu: hafif taşlar gelişmiş ve Beyaz c3 ile d4 sayesinde bir piyon merkezi kuruyor.

## Çoban matını önlemek {çoban matı}

Pek çok acemi, vezirle filin birlikte f7’yi hedef aldığı çoban matına düşer. Tehdidi gördüğünüz anda savunma basittir: 1.e4 e5 2.Fc4 Ac6 3.Vh5’ten sonra 3…g6 f7’ye giden çaprazı kapatır ve aynı anda veziri tehdit eder. 4.Vxf7# yüzünden 3…Af6?? bir hata olurdu.

@ e2e4 e7e5 f1c4 b8c6 d1h5 g7g6 | f7 | | 3…g6’dan sonra vezir kaçmalıdır; 4.Vf3’ten sonra 4…Af6 f7’yi korur.

## Hamle nasıl bulunur {düşünme yöntemi; aday hamleler}

Her hamleden önce sabit bir rutine göre hızlı bir bakış işe yarar:

- Rakibim son hamlesiyle ne istiyor? Neye saldırıyor, neyi alabilir, nerede şah çekebilir?
- Benim hangi şahlarım, taş almalarım ve tehditlerim var?
- Hangi iki ya da üç hamle ciddi seçenektir? İlk hamleye gönül vermek yerine bu *aday hamleleri* karşılaştırın.
- Oynamadan önce: hamlem bir şeyi korumasız bırakıyor mu ya da rakibime bir şah, çatal, taş alma fırsatı veriyor mu?

## Saldıranları ve savunanları saymak {saldıranlar ve savunanlar}

Almadan önce ya da bir taşı olduğu yerde bırakmadan önce sayın: kare kaç kez saldırı altında, kaç kez korunuyor? Bir taş korunduğundan daha çok saldırı altındaysa genellikle kazanılabilir; saldırı altında olduğu kadar korunuyorsa almak yalnızca bir dizi değişe götürür.

Ama saymak tek başına yetmez, çünkü değerler de önemlidir. İki kez korunan bir kale, ona bir piyon saldırıyorsa yine de kaybedilmiştir. Bir karede art arda yapılan almalarda da en ucuz taş önce gider: vezirle başlayan, onu çoğu zaman daha ucuz bir taşa kaptırır.

@ e2e4 e7e5 g1f3 b8c6 f1c4 f8c5 c2c3 g8f6 d2d4 | | f3e5 d4e5 c6e5 | 5.d4’ten sonra e5 piyonu, piyon ve at tarafından iki kez saldırı altındadır ve yalnızca bir kez korunur; üstelik d4 piyonu file saldırır. Siyah iki sorunu da 5…exd4 ile çözer.

## Tipik acemi hataları {acemi hataları; asılı taş}

- Taşları *asılı* bırakmak: saldırı altında olup korunmayan bir taş kaybedilir.
- Vezirle çok erken saldırmak ve gelişimi unutmak.
- Hatlar açılırken kendi şahını merkezde bırakmak.
- Yalnızca kendi planlarını düşünmek ve rakibin tehditlerini gözden kaçırmak.
- Büyük materyal üstünlüğüyle pat yapmak: rakip şahın hâlâ bir hamlesi olduğundan emin olun.
- Saatte yeterince süre varken çok hızlı oynamak.

## Ne zaman taş değişmeli {taş değişimi}

İki taraf aynı değeri verse bile bir değişim asla tarafsız değildir. Birkaç pratik kural karar vermeye yardım eder:

- Materyal üstünlüğü olan taraf seve seve taş değişir: tahtada daha az taş kaldıkça üstünlük daha ağır basar.
- Saldırıya uğrayan taraf saldıran taşları değişir; saldıran taraf değişimden kaçınır.
- İyi bir taşınızı rakibin kötü bir taşıyla değişmeyin; örneğin etkin bir atı, kendi piyonlarının arkasına kapanmış bir fille.
- Yalnızca konumu sadeleştirmek için değil, değişimden sonra daha iyi durumda olacak şekilde değişin.

Her taş almadan önce saymaya değer: kare kaç kez saldırı altında, kaç kez korunuyor ve işin içindeki her taşın değeri ne?

## Zamanı yönetmek {zaman yönetimi; zaman sıkıntısı}

Saatle oynanan bir oyunda düşünme süresi de taşlar kadar oyunun parçasıdır. Açılışta bilinen hamleler üzerinde uzun uzun düşünen, sonra *zaman sıkıntısı*na girer ve en zor evrede hızlı oynamak zorunda kalır; hataların çoğu da o zaman yapılır. Önemli anlarda acele etmeyin: rakip yeni bir şey tehdit ettiğinde, bir değişim konumu değiştirdiğinde ya da bir plan seçerken. Bir değişimden sonra geri almak gibi basit hamleleri hızlı oynayın.

Süreden kaybedilen bir oyun, mat olunan bir oyun kadar kaybedilmiştir. Bu yüzden saate düzenli olarak bakın ve artışlı oyunlar oynayarak sıkışık anlarda sakin kalmaya alışın.

## İlk oyun sonları {temel matlar}

Pek çok oyun oyun sonunda belirlenir ve orada biraz bilgi bile pek çok yarım ve tam puan kazandırır. Önce temel matları öğrenin: vezirle mat ve kaleyle mat. Bunlara iyice hâkim olan, rakibin elinde yalnızca şahı kaldığında bir galibiyeti asla kaçırmaz. Ardından opozisyon ve kare kuralıyla birlikte şah ve piyon karşısında şah gelir.

Bütün bu konumları *Oyun Sonu Rehberi* açıklar. Pek çok diyagramın altında, konuma gözünüz kapalı hâkim olana kadar onu bilgisayara karşı oynayabilirsiniz.

## Satranç sözleri {satranç sözleri}

Pek çok pratik kural, söz olarak günümüze ulaşmıştır. Satrançtaki her kural gibi bunların da istisnaları vardır, ama yanıldıklarından çok daha sık haklı çıkarlar.

| Söz | Anlamı |
| Kenardaki at, zayıf attır. | Kenardaki bir at, merkezdekinin en fazla yarısı kadar kareyi kontrol eder. |
| İyi bir hamle gördüğünüzde daha iyisini arayın. | İlk iyi fikri hemen oynamayın; onu başkalarıyla karşılaştırın. |
| Kalenin yeri geçer piyonun arkasıdır. | Arkadan bir kale kendi piyonunu ileri iter ya da rakibinkini durdurur. |
| Tehdit, uygulanmasından daha güçlüdür. | Tehdit rakibi bağlar; uygulandığında çoğu zaman yalnızca bir değiştir. |
| Her piyon hamlesi bir zayıflık yaratır. | Piyonlar asla geri gitmez; arkalarında bıraktıkları kareler zayıf kalır. |
| Piyonlar satrancın ruhudur. | Piyon yapısı taşların nereye ait olduğunu belirler. |

Daha iyi hamleyle ilgili söz Emanuel Lasker’e, tehditle ilgili olan Aron Nimzowitsch’e ya da Savielly Tartakower’e, kalelerle ilgili kural Siegbert Tarrasch’a, satrancın ruhu ise Philidor’a mal edilir.

## Nasıl gelişilir {antrenman}

En hızlı gelişmenin yolu düzenli olarak taktik problemleri çözmektir, çünkü amatörler arasındaki oyunların çoğu bir taktik hatayla sonuçlanır. Kendi oyunlarınızı yeniden oynamak da aynı derecede önemlidir: nerede bir şeyi gözden kaçırdım, nerede daha iyi bir plan mümkündü? Marble Chess’in analizi size en önemli anları gösterir; *Antrenman* bölümünde de kendi oyunlarınızdan konumlar bulunur.

Yalnızca yıldırım değil, uzun oyunlar oynayın; temel matları ve en önemli oyun sonlarını öğrenin, *Ölümsüz Oyunlar*’daki usta oyunlarını yeniden oynayın. Her hamleden önce ustanın ne oynadığını tahmin etmeye çalışarak çok şey öğrenirsiniz.
`,
};
