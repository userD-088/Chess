export default {
  title: 'Satranç Kuralları',
  subtitle: 'Bir cep kılavuzu',
  short: 'Kurallar',
  preface: `
# Önsöz

Bu küçük kitap, satranç kurallarını Dünya Satranç Federasyonu FIDE’nin belirlediği biçimiyle birkaç sayfada özetler. Hızlıca bir şeye bakmak için yazılmıştır; *Satrancın Temelleri* bunları birçok örnekle ayrıntılı olarak anlatır.
`,
  text: `
# Oyun {satranç kuralları}

## Tahta ve taşlar {başlangıç konumu}

@s rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR | | | Başlangıç konumu.

Satranç, 64 açık ve koyu kareden oluşan bir tahtada oynanır; tahta, her oyuncunun sağ köşesinde açık renkli bir kare olacak biçimde konur. Her oyuncunun 16 taşı vardır: bir şah, bir vezir, iki kale, iki fil, iki at ve sekiz piyon. Başlangıçta vezir kendi renginde bir karede durur.

## Sırayla {hamle}

İlk hamleyi Beyaz yapar, sonra oyuncular sırayla oynar. Her hamlede tam olarak bir taş oynanır; yalnızca rok iki taşı birden oynatır. Sırası gelen oyuncu, her hamlesi zarar verse bile oynamak zorundadır.

## Amaç {oyunun amacı}

Amaç, rakip şahı mat etmektir: şah saldırı altındadır ve kaçacak yeri yoktur. Bir oyun ayrıca bir oyuncu terk ettiğinde, bir oyuncunun süresi bittiğinde ya da beraberlikle sona erer.

# Taşlar nasıl hareket eder {taşların hareketi}

| Taş | Hareket |
| Şah | her yöne bir kare |
| Vezir | düz ya da çapraz, istediği kadar |
| Kale | düz, istediği kadar |
| Fil | çapraz, istediği kadar |
| At | iki kare düz ve bir kare yana |
| Piyon | bir kare ileri, ilk hamlesinde iki kare |

Yalnızca at başka taşların üzerinden atlayabilir; diğerlerinin hepsi açık bir yola ihtiyaç duyar. Bir taş, rakip bir taşın bulunduğu kareye giderek onu alır; alınan taş tahtadan çıkar. Piyon, yürüdüğünden farklı alır: bir kare çapraz ileri. Kendi taşlarınızı alamazsınız, rakip şahı da alamazsınız: onu mat edersiniz.

# Özel hamleler

## Rok {rok}

@s 4k3/8/8/8/8/8/8/R3K2R | g1 c1 | | Şah iki kare gider, kale onun üzerinden atlar.

Oyunda bir kez şah ve bir kale birlikte hareket eder: şah kaleye doğru iki kare gider, kale de şahın üzerinden geçtiği kareye yerleşir. Buna yalnızca şu durumda izin verilir:

- ne şah ne de o kale daha önce oynamıştır,
- aralarında hiçbir taş yoktur,
- şah şahta değildir ve saldırı altındaki bir kareden geçmez ya da böyle bir kareye gitmez.

## Geçerken alma {geçerken alma}

@s 4k3/8/8/3pP3/8/8/8/4K3 w - d6 0 1 | d6 | e5d6 | Siyah az önce d7-d5 oynadı; Beyaz exd6 ile geçerken alır.

Bir piyon başlangıç karesinden iki kare ilerleyip rakip bir piyonun hemen yanına gelirse, o piyon onu hemen bir sonraki hamlede, sanki yalnızca bir kare ilerlemiş gibi alabilir. Alan piyon atlanan kareye gider, alınan piyon tahtadan kalkar. Fırsatı hemen kullanmayan onu kaybeder.

## Terfi {terfi}

@s 4k3/1P6/8/8/8/8/8/4K3 w - - 0 1 | b8 | b7b8 | b7-b8 ile piyon vezir, kale, fil ya da at olur.

Bir piyon son yataya ulaştığında, aynı hamlede kendi renginde bir vezire, kaleye, file ya da ata dönüşür; hangisi olacağını oyuncu seçer. Bu yüzden tahtada aynı anda birkaç vezir bulunabilir. Neredeyse her zaman vezir seçilir; daha zayıf bir taşı seçmeye *eksik terfi* denir.

# Şah ve mat

## Şah çekme {şah çekme}

Saldırı altındaki bir şah, şah çekilmiş durumdadır. Şaha hemen karşılık verilmelidir: şahı oynatarak, saldıran taşı alarak ya da araya bir taş koyarak. Hiçbir hamle kendi şahını şahta bırakamaz ya da şaha sokamaz.

## Şah mat {şah mat}

@s f2f3 e7e5 g2g4 d8h4 | | | Aptal matı: 1.f3 e5 2.g4 Vh4#.

Şaha karşılık verilemiyorsa şah mat olmuştur. Oyun biter ve mat eden oyuncu kazanır.

# Beraberlik {beraberlik; pat; tekrar; elli hamle kuralı}

Oyun şu durumlarda berabere biter:

- sırası gelen oyuncunun hiçbir kurala uygun hamlesi yoktur ama şahta da değildir (*pat*),
- iki oyuncu beraberlikte anlaşır,
- aynı konum, aynı oyuncu sırada ve aynı hamleler mümkünken üçüncü kez ortaya çıkar ve bir oyuncu beraberlik ister; beşinci kezde oyun kendiliğinden biter,
- elli hamle boyunca iki taraf da piyon oynamamış ve hiçbir şey almamıştır ve bir oyuncu beraberlik ister; bu türden 75 hamleden sonra oyun kendiliğinden biter,
- iki taraf da artık, rakibin en beceriksiz hamleleriyle bile mat edemez (*ölü konum*), örneğin şaha karşı şah, şah ve file karşı şah ya da şah ve ata karşı şah.

Marble Chess’te oyun daha üçüncü tekrarda ve elli hamleden sonra kendiliğinden biter.

@s k7/8/1Q6/8/8/8/8/7K | | | Sıra Siyah’ta ve Siyah pat olmuştur.

## Konumun üç kez tekrarı {üç kez tekrar}

Bir konum ancak her bakımdan aynıysa tekrarlanmış sayılır: aynı taşlar aynı karelerde, aynı oyuncu sırada ve aynı hamleler mümkün olmalıdır; yani rok hakları ve geçerken alma hakkı da aynı olmalıdır. Tekrarların art arda gelmesi gerekmez; konumun oyun boyunca üç kez ortaya çıkması yeterlidir.

Beraberlik kendiliğinden gelmez: sıradaki oyuncu, ya konum az önce üçüncü kez ortaya çıktığı için ya da bir sonraki hamlesi onu ortaya çıkaracağı için hakemden beraberlik ister. İkinci durumda hamleyi oynamadan yazar, sonra isteğini bildirir. İstek yanlışsa oyun sürer ve rakip iki dakika ek süre alır. 2014’ten beri oyun, kimse istemese bile beşinci tekrarda kendiliğinden biter.

Tekrar bir savunma silahıdır. Kaybeden taraf sürekli şah ya da rakibin hamle tekrarından kaçamayacağı bir konum arar; kazanan taraf ise ilerleme sağlamanın bir yolunu bulmak zorundadır.

## Elli hamle kuralı {elli hamle kuralı; yetmiş beş hamle kuralı}

Elli hamle, her iki tarafın elli hamlesi demektir: hiçbir piyonun oynamadığı ve hiçbir şeyin alınmadığı yüz yarım hamle. Her piyon hamlesi ve her alma sayımı yeniden başlatır. Tekrarda olduğu gibi beraberliği sıradaki oyuncu ister; 2014’ten beri oyun, son hamle mat etmediyse, bu türden 75 hamleden sonra kendiliğinden biter.

Kural eskidir; 16. yüzyılda bile görülür. Kazanılamayan ama sonsuza dek oynanabilecek oyun sonları için düşünülmüştür. Bilgisayarlar 1980’lerde oyun sonlarını tamamen çözmeye başlayınca, kazanılmış olduğu hâlde elli hamleden fazlasını gerektiren konumlar buldular; örneğin şah, kale ve file karşı şah ve kale. FIDE bu oyun sonlarının bazıları için bir süre yüz hamleye izin verdi, ama 1992’de hepsi için elliye döndü: gerçek bir oyunda zaten kimse bu tür oyun sonlarını hatasız oynamaz. Bugünün oyun sonu tabloları, alma ya da piyon hamlesi olmadan beş yüzden fazla hamle süren galibiyetler biliyor.

## Ölü konumlar {ölü konum; yetersiz malzeme}

İki taraf da, rakibin olabilecek en kötü yardımıyla bile mat edemiyorsa konum *ölüdür*. Oyun o anda, kimse istemeden berabere biter. Şaha karşı şah, şah ve file karşı şah, şah ve ata karşı şah ile iki fil de aynı renk karelerdeyken şah ve file karşı şah ve fil durumlarında hiçbir mat mümkün değildir.

Tek şaha karşı iki atla durum farklıdır: mat zorlanamaz, ama savunan taraf büyük bir hata yaparsa olabilir. Bu yüzden konum ölü değildir ve oyun, tekrar ya da elli hamle kuralıyla berabere bitene kadar sürer.

Fark, süre bittiğinde önem kazanır. Süresini aşan kaybeder; ancak rakip hiçbir kurala uygun hamle dizisiyle mat edemeyecek durumdaysa oyun berabere biter. Bu yüzden tek şaha karşı şah ve at, süre aşımında bile beraberedir; şah ve ata karşı şah ve piyon ise değildir: piyon tahtada olduğu sürece bir mat düşünülebilir, örneğin savunanın kendi piyonu şahının kaçış karesini kapattığında.

| Malzeme | Oyun matla bitebilir mi? |
| Şaha karşı şah | hayır |
| Şah ve file karşı şah | hayır |
| Şah ve ata karşı şah | hayır |
| Şah ve iki ata karşı şah | evet, ama zorlanamaz |
| Şah ve ata karşı şah ve piyon | evet, ama neredeyse hiç zorlanamaz |
| Şah ve kaleye karşı şah | evet, zorlanabilir |

# Saat {satranç saati; süre aşımı}

Saatle oynarken her oyuncunun belirli bir düşünme süresi vardır. Oyuncu hamlesini yaptıktan sonra saate basar ve rakibin süresi işlemeye başlar. Süresini ilk bitiren kaybeder; ancak rakip hiçbir şekilde mat edemeyecek durumdaysa oyun berabere biter. *Artış* ile her hamleden sonra birkaç saniye eklenir. Bunu Bobby Fischer icat etmiştir: bir oyuncunun kazanılmış bir konumu yalnızca süresi bittiği için kaybetmesini önler.

| Tür | Oyuncu başına düşünme süresi |
| Klasik | bir saat ya da daha fazla; büyük turnuvalarda çoğu zaman 40 hamle için 90 dakika, sonra 30 dakika, artı hamle başına 30 saniye |
| Hızlı | 10 dakikadan fazla, 60 dakikadan az |
| Yıldırım | 10 dakika ya da daha az |
| Bullet | üç dakikadan az, internette çok sevilir |

## Artış ve gecikme {artış; gecikme}

*Artış* ile saat her hamleden sonra sabit sayıda saniye ekler; 90 dakika artı hamle başına 30 saniyede bir oyuncunun, süresi ne kadar azalmış olursa olsun, her hamle için en az yarım dakikası vardır. David Bronstein’ın bulduğu *gecikmede* ise saat her hamleden sonra harcanan süreyi, ama en fazla kararlaştırılan saniyeleri geri verir: hiçbir zaman süre kazanılmaz, ama hızlı hamleler süre harcatmaz. Basit gecikme de aynı biçimde işler, yalnızca saat işlemeye başlamadan önce kararlaştırılan saniyeler kadar bekler.

Artışlar ancak 1980’lerin sonundaki elektronik saatlerle mümkün oldu. Önceki mekanik saatlerde, yelkovanın kaldırdığı ve tam saatte düşen küçük kırmızı bir *bayrak* vardı. Bugün bile bir oyuncunun süresi bittiğinde bayrağının düştüğü söylenir.

## Armageddon {Armageddon}

Bir maçın ya da turnuvanın mutlaka bir kazananı olması gerekiyorsa ve hiçbir eşitlik bozma yöntemi onu bulamamışsa, bir *Armageddon* oyunu karar verir: Beyaz, Siyah’tan daha fazla süre alır, örneğin dörde karşı beş dakika, ama Siyah’a kazanmak için beraberlik yeter. Renkler çoğu zaman kurayla belirlenir; bazen oyuncular, beraberliğin yetmesi karşılığında ne kadar az süreye razı olacaklarını açık artırmayla belirler.

Armageddon, Norway Chess turnuvasıyla ünlendi: orada 2019’dan itibaren berabere biten her klasik oyunu hemen bir Armageddon oyunu izledi, böylece her turun bir kazananı oldu.

# Tahta başında {dokunulan taş}

- Kendi taşlarınızdan birine bilerek dokunursanız onu oynamak zorundasınız; rakip bir taşa dokunursanız, mümkünse onu almak zorundasınız. Bir taşı karesinde düzeltmek için önce bunu söyleyin: *düzeltiyorum* (*j’adoube*).
- Kurala aykırı bir hamle geri alınır. Turnuvada rakip ilk seferinde iki dakika fazladan süre alır, ikinci kurala aykırı hamle ise oyunu kaybettirir; Marble Chess yalnızca kurala uygun hamlelere izin verir.
- Beraberlik, kendi hamlenizi yaptıktan sonra ve saate basmadan önce teklif edilir.
- Uzun süreli oyunlarda her oyuncu bütün hamleleri bir hamle kâğıdına yazar.
- Cep telefonları ve diğer elektronik cihazlar oyun salonunda yasaktır; üzerinde böyle bir cihaz bulunan oyuncu genellikle oyunu kaybeder.
- Rakibinizi rahatsız etmeyin, dışarıdan yardım almayın ve oyundan önce ve sonra rakibinizin elini sıkın.

## Hakem {hakem}

Turnuvada kurallara *hakem* göz kulak olur. Tekrar ya da elli hamle kuralı nedeniyle yapılan beraberlik isteklerine karar verir, kurala aykırı hamleleri cezalandırır, zaman sıkıntısında saatleri izler ve anlaşmazlıkları çözer. Hızlı oyunlarda çoğu zaman yalnızca bir oyuncu bir şey istediğinde araya girer ve oyunla ilgili asla öğüt vermez.

Tahta başında bir şeyler ters giderse rakibinizle tartışmak yerine saati durdurun ve hakemi çağırın. Hakemin kararına karşı genellikle bir itiraz kuruluna başvurabilirsiniz. Hakemler eğitilir ve sınavdan geçirilir; en yüksek unvan, FIDE’nin verdiği Uluslararası Hakem unvanıdır.

# Chess960 {Chess960}

Fischer Random Chess de denen Chess960’ta birinci yataydaki taşlar her oyundan önce kurayla dizilir; piyonlar her zamanki yerindedir. İki koşul vardır: filler farklı renkte karelerde durur ve şah iki kalenin arasında bir yerdedir. Siyahın taşları Beyazınkilerin ayna görüntüsüdür. Böylece biri olağan konum olmak üzere 960 olası başlangıç konumu ortaya çıkar.

@s bqnbrkrn/pppppppp/8/8/8/8/PPPPPPPP/BQNBRKRN | | | 960 başlangıç konumundan biri.

Bütün kurallar aynı kalır; yalnızca rok genelleştirilir: kısa roktan sonra şah ve kale, normal satrançtaki gibi g1 ve f1’de durur, uzun roktan sonra c1 ve d1’de. Şah ile kale arasındaki bütün kareler ve gidecekleri kareler, şahın ve kalenin kendisi dışında boş olmalıdır; şah da şahta olmamalı ve saldırı altındaki bir kareden geçmemelidir.

# Başka oyun biçimleri {satranç varyantları}

Chess960, birçok varyanttan yalnızca biridir. Yüzlercesi icat edildi; birkaçını, özellikle internette, pek çok kişi oynuyor ve bazıları sıradan satrançta da işe yarayan becerileri keskinleştiriyor.

## Crazyhouse ve bughouse {crazyhouse; bughouse}

*Crazyhouse*’ta alınan taş taraf değiştirir: oyuncu hamle yapmak yerine aldığı bir taşı kendi taşı olarak herhangi bir boş kareye koyabilir; ancak piyonu birinci ya da son yataya koyamaz. Oyun çılgınlaşır, çünkü hiçbir zaman sakin bir an olmaz; Japon shogisinde aynı fikir yüzyıllardır vardır.

*Bughouse*, dört kişilik crazyhouse’tur: ikişer kişilik iki takım yan yana iki tahtada oynar, ortaklar ters renklerle. Birinin aldığı taş öbürüne geçer, o da bunu kendi tahtasına koyabilir. Ortaklar oyun sırasında birbirleriyle konuşur ve ihtiyaç duydukları taşları isterler.

## Üç şah ve tepenin kralı {üç şah; tepenin kralı}

*Üç şah* varyantında üçüncü kez şah çeken de kazanır. *Tepenin kralı* varyantında şahını dört merkez karesinden birine, d4, e4, d5 ya da e5’e getiren de kazanır. İki varyant da şah için göz eğitir: üç şahta her şah önemlidir, tepenin kralında ise şahlar cesurca ileri yürür; bu, sıradan satrançta genellikle intihardır.

## Kaybeden kazanır {kaybeden kazanır; antisatranç}

Antisatranç da denen *kaybeden kazanır* oyununda her şey tersine döner: taş almak zorunludur, şah sıradan bir taştır ve ona şah çekilmez; bütün taşlarını kaybeden ya da artık hamle yapamayan kazanır. Birden fazla alma imkânı olan oyuncu bunlardan birini seçebilir. Güçlü oyuncular varyantı derinlemesine incelemiştir; 2016’da bir bilgisayar kanıtı, Beyaz’ın 1.e3’ten sonra kazandığını gösterdi.

# Turnuvalar {turnuva}

Kulüpte ya da turnuvalarda oynayan herkes, tahtadaki oyunun ötesine geçen kurallarla karşılaşır: eşlendirmenin nasıl yapıldığı, puanların nasıl sayıldığı, Elo puanının ne anlama geldiği ve bir unvanın nasıl kazanıldığı.

## Turnuva sistemleri {lig usulü; İsviçre sistemi; eleme usulü}

*Lig usulü* turnuvada herkes herkesle oynar; çift devreli ligde iki kez, bir kez beyazla ve bir kez siyahla. Kazananı dünya şampiyonuna meydan okuyan Adaylar Turnuvası da böyle oynanır. Katılımcı sayısı çok olduğunda bu fazla uzun sürer. O zaman ilk kez 1895’te Zürih’te uygulanan *İsviçre sistemi* kullanılır: tur sayısı önceden bellidir ve her turda aynı puana sahip oyuncular karşılaşır. Böylece herkes herkesle oynamak zorunda kalmadan en iyiler kısa sürede karşı karşıya gelir.

*Eleme usulü* turnuvada bir maçı kaybeden elenir; maç çoğu zaman iki oyundan oluşur, eşitlik hâlinde hızlı ve yıldırım oyunları gelir. FIDE Dünya Kupası böyle oynanır.

| Tur | 1. masa | 2. masa |
| 1 | 1 – 4 | 2 – 3 |
| 2 | 4 – 3 | 1 – 2 |
| 3 | 2 – 4 | 3 – 1 |

Tablo dört oyunculu bir lig usulü turnuvayı gösteriyor; adı önce yazılan beyazla oynar.

## Puanlar ve eşitlik bozma {eşitlik bozma; Buchholz; Sonneborn-Berger}

Galibiyet bir puan, beraberlik yarım puan, yenilgi sıfır puan getirir. Sonunda birden fazla oyuncunun puanı eşitse *eşitlik bozma* ölçütleri karar verir. *Buchholz* puanında bütün rakiplerin puanları toplanır: daha güçlü rakiplerle oynamış olan öne geçer. *Sonneborn-Berger* puanında yenilen rakiplerin puanları tam, berabere kalınan rakiplerinkiler yarım olarak sayılır. Başka ölçütler aralarındaki maçın sonucu ve galibiyet sayısıdır. Bir unvan söz konusuysa çoğu zaman daha kısa süreli bir baraj maçı oynanır.

## Takım maçları {takım maçı; Satranç Olimpiyatı}

Takım maçında iki takım, genellikle dört ile sekiz arasında birkaç masada karşılaşır. Oyuncular güç sırasına göre oturur, en güçlüsü birinci masada, ve renkler masadan masaya değişir. Her oyun masa puanı getirir; daha çok masa puanı toplayan takım maçı kazanır ve maç puanlarını alır. Pek çok ülkede kulüplerin bütün bir sezon boyunca karşılaştığı ligler vardır.

En büyük takım turnuvası, 1927’den beri çoğunlukla iki yılda bir düzenlenen *Satranç Olimpiyatı*’dır. Orada dünyanın neredeyse bütün ülkelerinden takımlar, açık bölümde ve kadınlar bölümünde dört masada oynar.

## Elo puanı {Elo puanı}

Elo puanı oyun gücünü tahmin eder. İki puan arasındaki farktan, birinin ötekine karşı ortalama kaç puan bekleyebileceği çıkar. Beklenenden iyi sonuç alanın puanı yükselir, aksi hâlde düşer. Puanın ne kadar değiştiği gelişim katsayısına bağlıdır: yeni oyuncular, puanları kısa sürede güçlerine uysun diye deneyimli oyunculardan daha hızlı puan kazanır ve kaybeder.

| Fark | Güçlü olanın beklenen skoru |
| 0 | %50 |
| 100 | %64 |
| 200 | %76 |
| 300 | %85 |
| 400 | %91 |

İyi bir kulüp oyuncusunun puanı yaklaşık 1800 ile 2000 arasındadır, büyükustalarınki genellikle 2500’ün üzerindedir, dünyanın en iyileri ise 2750’nin üzerindedir. Marble Chess de gücünüzü bu ilkeye göre tahmin eder; gelişimini istatistiklerdeki oyuncu pasaportu gösterir.

## Unvanlar {büyükusta; uluslararası usta; FIDE ustası}

FIDE unvanları ömür boyu verir. *Büyükusta* ve *uluslararası usta* unvanlarını 1950’de getirdi. Bu iki unvan için en düşük bir Elo puanı ve ayrıca birkaç *norm* gerekir: farklı ülkelerden unvanlı oyuncuların katıldığı turnuvalarda, toplam en az 27 oyunda elde edilen özellikle güçlü sonuçlar. FIDE ustası ve aday usta unvanları yalnızca Elo puanıyla kazanılır. Ayrıca kadınlara özel unvanlar da vardır; bütün öteki unvanlar da kadınlara açıktır.

| Unvan | Kısaltma | Elo puanı |
| Büyükusta | GM | 2500 |
| Uluslararası usta | IM | 2400 |
| FIDE ustası | FM | 2300 |
| Aday usta | CM | 2200 |
| Kadın büyükusta | WGM | 2300 |
| Kadın uluslararası usta | WIM | 2200 |
| Kadın FIDE ustası | WFM | 2100 |
| Kadın aday usta | WCM | 2000 |
`,
};
