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

# Saat {satranç saati; süre aşımı}

Saatle oynarken her oyuncunun belirli bir düşünme süresi vardır. Oyuncu hamlesini yaptıktan sonra saate basar ve rakibin süresi işlemeye başlar. Süresini ilk bitiren kaybeder; ancak rakip hiçbir şekilde mat edemeyecek durumdaysa oyun berabere biter. *Artış* ile her hamleden sonra birkaç saniye eklenir. Bunu Bobby Fischer icat etmiştir: bir oyuncunun kazanılmış bir konumu yalnızca süresi bittiği için kaybetmesini önler.

| Tür | Oyuncu başına düşünme süresi |
| Klasik | bir saat ya da daha fazla; büyük turnuvalarda çoğu zaman 40 hamle için 90 dakika, sonra 30 dakika, artı hamle başına 30 saniye |
| Hızlı | 10 dakikadan fazla, 60 dakikadan az |
| Yıldırım | 10 dakika ya da daha az |
| Bullet | üç dakikadan az, internette çok sevilir |

# Tahta başında {dokunulan taş}

- Kendi taşlarınızdan birine bilerek dokunursanız onu oynamak zorundasınız; rakip bir taşa dokunursanız, mümkünse onu almak zorundasınız. Bir taşı karesinde düzeltmek için önce bunu söyleyin: *düzeltiyorum* (*j’adoube*).
- Kurala aykırı bir hamle geri alınır. Turnuvada rakip ilk seferinde iki dakika fazladan süre alır, ikinci kurala aykırı hamle ise oyunu kaybettirir; Marble Chess yalnızca kurala uygun hamlelere izin verir.
- Beraberlik, kendi hamlenizi yaptıktan sonra ve saate basmadan önce teklif edilir.
- Uzun süreli oyunlarda her oyuncu bütün hamleleri bir hamle kâğıdına yazar.
- Cep telefonları ve diğer elektronik cihazlar oyun salonunda yasaktır; üzerinde böyle bir cihaz bulunan oyuncu genellikle oyunu kaybeder.
- Rakibinizi rahatsız etmeyin, dışarıdan yardım almayın ve oyundan önce ve sonra rakibinizin elini sıkın.

# Chess960 {Chess960}

Fischer Random Chess de denen Chess960’ta birinci yataydaki taşlar her oyundan önce kurayla dizilir; piyonlar her zamanki yerindedir. İki koşul vardır: filler farklı renkte karelerde durur ve şah iki kalenin arasında bir yerdedir. Siyahın taşları Beyazınkilerin ayna görüntüsüdür. Böylece biri olağan konum olmak üzere 960 olası başlangıç konumu ortaya çıkar.

@s bqnbrkrn/pppppppp/8/8/8/8/PPPPPPPP/BQNBRKRN | | | 960 başlangıç konumundan biri.

Bütün kurallar aynı kalır; yalnızca rok genelleştirilir: kısa roktan sonra şah ve kale, normal satrançtaki gibi g1 ve f1’de durur, uzun roktan sonra c1 ve d1’de. Şah ile kale arasındaki bütün kareler ve gidecekleri kareler, şahın ve kalenin kendisi dışında boş olmalıdır; şah da şahta olmamalı ve saldırı altındaki bir kareden geçmemelidir.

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
