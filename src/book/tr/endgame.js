export default {
  title: 'Oyun Sonu Rehberi',
  subtitle: 'Temel matlar · Piyonlar · Kaleler',
  short: 'Oyun Sonu',
  preface: `
# Önsöz

Oyun sonu, bir üstünlüğün ne kadar değerli olduğunu gösterir. Bu rehber, her satranççının bilmesi gereken konumları ve kuralları açıklıyor: vezirle ya da kaleyle nasıl mat edilir, bir piyon ne zaman kendi başına terfi eder, opozisyon ne demektir ve kale oyun sonları nasıl kazanılır ya da tutulur. Ardından hafif taşlı oyun sonları, kaleye karşı vezir, zayıf tarafın kendini kurtardığı hisarlar ve oyun sonunun sanat eserleri olan ünlü etütler geliyor.

Bazı diyagramların altında *Konumu bilgisayara karşı oyna* düğmesini bulacaksınız. Konum tahtaya kurulur ve siz onu, inatla savunan ve isabetle saldıran en güçlü bilgisayar rakibine karşı oynarsınız. Bu alıştırma oyunları istatistiklerinize dahil edilmez.
`,
  text: `
# Oyun sonunda şah {oyun sonu}

Vezirler ve taşların çoğu değiştirildikten sonra oyun sonu başlar. Artık oyun ortasındakinden farklı yasalar geçerlidir:

- Şah savaşan bir taşa dönüşür. Onu merkeze ve piyonlara getirin.
- Geçer piyonlar ilerletilmelidir: hiçbir rakip piyonun artık durduramayacağı bir piyon çoğu zaman bir taş kadar değerlidir.
- Materyalce önde olan taraf piyonları değil taşları değiştirir; geride olan taraf piyonları değiştirir.
- Pat, zayıf tarafın son çaresidir. Kazanan taraf, rakip şahın kaçış karelerine dikkat eder.
- Acele etmeyin: oyun sonunda pek bir şey kaçmaz. Üstün olan taraf, sonucu aramadan önce şahını ve taşlarını iyileştirir.

Oyun sonunda bir fikir sürekli geri gelir: *zugzwang*. Bu, hamle sırası kendisinde olan tarafın hiç oynamamayı tercih edeceği bir konumun adıdır, çünkü her hamle konumunu kötüleştirir. Oyun ortasında zugzwang nadirdir; az taşlı oyun sonlarında ise bütün oyunları belirler.

# Temel matlar {temel matlar}

Şah ve vezir ya da şah ve kale yalnız bir şahı her zaman mat eder, ama yalnızca tahtanın kenarında. Asıl ustalık onu oraya sürmektir.

## Vezirle mat {vezirle mat}

@ 8/8/8/4k3/8/8/8/3QK3 w - - 0 1 | | | Beyaz oynar ve en fazla on hamlede mat eder.

Vezir şahı kıstırır: ondan bir at sıçrayışı uzakta durur ve onu izler, böylece şahın kafesi her hamlede küçülür. Şah kenara geldiğinde kendi şahınız, vezir şahın korumasıyla ya da kenar yatayında mat edebilene kadar yaklaşır.

! play

@s 4k3/4Q3/4K3/8/8/8/8/8 | | | Kenarda mat.
@s k7/8/1Q6/8/8/8/8/K7 | | | Dikkat: hamle Siyah’taysa pat olur.

Şahın yalnızca bir ya da iki karesi kaldığında pat tehlikesi belirir. Kendi şahınız gelene kadar ona her zaman bir hamle bırakın.

## Kaleyle mat {kaleyle mat}

@ 8/8/8/4k3/8/8/8/R3K3 w - - 0 1 | | | Beyaz oynar: kale keser, şah iter.

Kale tek başına şahı yalnızca kesebilir, geri itemez; bunu kendi şahınız yapar. Aralarında bir kare olacak şekilde rakip şahın karşısına geçer ve kale şah çeker: şah bir yatay geri çekilmek zorundadır. Tam o anda hamlesi yoksa kale bir bekleme hamlesi yapar. Kenarda, kenar yatayındaki şah mattır. Doğru oyunla en fazla 16 hamle yeter.

! play

@ R3k3/8/4K3/8/8/8/8/8 | | | Kaleyle mat: kale sekizinci yatayı, şah kaçış karelerini kontrol eder.

## İki fil {fil çifti; iki at}

@ 7k/8/4BBK1/8/8/8/8/8 | | | İki fille mat.

İki fil de şahla birlikte mat eder: yan yana durarak rakip şahın geçemeyeceği bir duvar oluştururlar ve her hamlede bu duvarı biraz daha ileri iterler. Mat yalnızca bir köşede olur ve doğru oyunla en fazla 19 hamle sürer.

Tek başına iki at ise matı zorlayamaz: savunan şah her zaman kaçar ya da pat olur. İlginçtir ki savunanın bir piyonu daha varsa bu değişir, çünkü o zaman hamleleri vardır ve artık pat olamaz. Rus etüt bestecisi Aleksey Troitzky, 20. yüzyılın başında bu piyonun ne kadar ilerlemiş olabileceğini inceledi; çizdiği sınıra *Troitzky çizgisi* denir.

## Fil ve at {fil ve at; W manevrası}

@ 8/8/8/4k3/8/8/8/2B1KN2 w - - 0 1 | | | Beyaz oynar ve kazanır, ama yalnızca açık renkli bir köşede. Bu 33 hamleye kadar sürebilir.

Temel matların en zoru: şah, fil ve at yalnızca filin kontrol ettiği renkteki bir köşede mat eder. Önce şah kenara sürülür. Yanlış köşeye kaçarsa, kenar boyunca doğru köşeye sürülmesi gerekir. Bunun için atın tahtaya bir W çizdiği bir hamle dizisi vardır: *W manevrası*.

Bu oyun sonunu iyi bir savunucuya karşı bir kez kazanan, şahın, filin ve atın nasıl birlikte çalışması gerektiğini anlar. Turnuva pratiğinde nadiren görülür, yine de büyükustalar bile onu bozmuştur. Elli hamle kuralı burada gerçek bir rakiptir.

! play

# Piyon oyun sonları {piyon oyun sonu}

Yalnızca şahlar ve piyonlar kaldığında çoğu zaman tek bir tempo karar verir. Piyon oyun sonları oyunun diğer tüm evrelerinden daha kesin hesaplanabilir ve onlara hâkim olan, her sadeleştirmede bunun kazanıp kazandırmadığını bilir. Bir fazla piyon burada neredeyse her zaman yeter.

## Kare kuralı {kare kuralı; geçer piyon}

@ 8/8/8/5k2/P7/8/8/7K w - - 0 1 | a4 e4 e8 a8 | a4a8 | Beyaz oynar: şah karenin dışında, piyon terfi eder.

Bir şah geçer piyonu hâlâ yakalayabilir mi? Bir kenarı piyondan terfi karesine uzanan bir kare düşünün. Şah hamlesiyle bu kareye girebiliyorsa piyonu yakalar; giremiyorsa piyon geçer. Hamle piyonlu taraftaysa şahın zaten karenin içinde olması gerekir. Başlangıç yatayındaki bir piyon, çift adım nedeniyle bir kare ileride duruyormuş gibi sayılır.

Diyagramda kare a4’ten e8’e uzanır. Hamle Siyah’ta olsaydı şah Şe5 ile içeri girerdi; hamle Beyaz’dayken bunun için artık çok geç.

! play

## Opozisyon {opozisyon; kilit kare; uzak opozisyon}

@ 4k3/8/4K3/4P3/8/8/8/8 w - - 0 1 | d6 f6 | | Beyaz oynar ve Şd6 ya da Şf6 ile kazanır.

Şahlar bir dikey üzerinde aralarında bir kare olacak şekilde karşı karşıya durduğunda, hamle sırası *kendisinde olmayan* taraf *opozisyona* sahiptir: öteki yana çekilip yol vermek zorundadır.

Şah ve piyona karşı şah oyun sonunda, şahı piyonun önüne geçen taraf kazanır. Belirleyici kareler, yani *kilit kareler*, piyonun iki yatay önündedir; piyon beşinci ya da altıncı yataydaysa hemen önündeki kareler de sayılır. Şah bunlardan birine ulaşırsa oyun kazanılmıştır. Diyagramda zaten birinin üzerinde duruyor: 1.Şd6 Şd8 2.e6 Şe8 3.e7 Şf7 4.Şd7 sonrasında piyon terfi eder.

! play

Şahlar bir dikey üzerinde aralarında üç ya da beş kare olacak şekilde durduğunda *uzak opozisyondan* söz edilir. O da hamle sırası kendisinde olmayan tarafa aittir ve ona sahip olan, her adımda onu yakın opozisyona çevirebilir. Bir de çapraz opozisyon vardır. Tüm biçimlerin ortak noktası: aradaki kare sayısı tektir ve hamle sırası öteki taraftadır.

## Zugzwang ve üçgenleme {zugzwang; üçgenleme; karşılıklı zugzwang}

Bazı konumlarda, hangi taraf olursa olsun, hamle sırası kendisinde olan kaybeder: buna *karşılıklı zugzwang* denir. Seçme şansı olan taraf o zaman hamle sırasını rakibine devretmeye çalışır. Hâlâ bir kare ilerleyebilen bir piyon bunun için değerli bir *yedek tempo* sayılır.

Piyon hamlesi kalmamışsa çoğu zaman *üçgenleme* yardımcı olur: şahınız üç hamlede bir üçgen çizer ve yeniden aynı karede durur; kareleri daha kısıtlı olan rakip şah ise aynı dönüş için yalnızca iki hamleye ihtiyaç duyar ya da hiç yana çekilemez. Üçgenden sonra aynı konum ortaya çıkmıştır, ama hamle sırası rakiptedir.

## Uzak geçer piyon {uzak geçer piyon}

@ 8/6pp/8/4k3/P7/4K3/6PP/8 w - - 0 1 | a4 | | Beyaz’ın uzak bir geçer piyonu var ve kazanır.

Diğer piyonlardan uzaktaki bir geçer piyon, piyon oyun sonunda genellikle belirleyicidir. Rakip şah onu durdurmak zorundadır ve bu sırada kendi piyonlarından uzaklaşır. Bu arada güçlü tarafın şahı öbür kanada yürür ve orayı temizler. Çoğu zaman uzak geçer piyon, sırf rakip şahı uzağa çekmek için feda bile edilir.

Diyagramda Beyaz a piyonunu ilerletir. Siyah şah onu yakalar ama sonra köşede kalır; bu arada beyaz şah g7 ve h7’deki piyonları alır ve kendisi bir piyonu terfi ettirir.

! play

## Yarma {yarma}

@ 7k/ppp5/8/PPP5/8/8/8/7K w - - 0 1 | | b5b6 | Beyaz oynar ve yarar: 1.b6!

Komşu dikeylerde üç piyona karşı üç piyon, iki şah da uzakta: piyonları beşinci yataya çoktan ulaşmış olan taraf bir *yarma* ile kazanır. 1.b6! sonrasında Siyah iki piyondan biriyle alır. 1…axb6’ya 2.c6! bxc6 3.a6, 1…cxb6’ya 2.a6! bxa6 3.c6 ile karşılık verilir ve iki durumda da bir beyaz piyon, siyah şah gelmeden terfi karesine ulaşır.

! play

## Kale piyonu {kale piyonu}

@ k7/8/K7/P7/8/8/8/8 | | | Beraberlik: siyah şah köşeden çıkmaz.

Piyon a ya da h dikeyindeyse bu kurallar artık işe yaramaz: savunan şah piyonun önündeki köşeye ulaşırsa, pat olmadan oradan çıkarılamaz. Oyun sonu berabere biter. Savunan şahın piyonun önündeki kareleri kontrol etmesi bile yeter, örneğin a5’teki bir piyona karşı c7 ya da c8’de.

## Korunan geçer piyon {korunan geçer piyon}

Kendi piyonu tarafından korunan geçer piyona *korunan geçer piyon* denir. Piyon oyun sonunda altın değerindedir: rakip şah onu alamaz, çünkü kare korunmaktadır; yine de ondan asla fazla uzaklaşamaz, yoksa piyon terfiye koşar. Şah ona bir zincirle bağlanmış gibidir.

Sizin şahınızın ise elleri serbesttir. Öbür kanada gider ve oradaki piyonları alır; rakip şah yalnızca seyreder. Bu yüzden korunan bir geçer piyon, çoğu zaman başka bir yerdeki fazla piyondan daha değerlidir. Karşısında böyle bir piyon olan taraf, onu koruyan piyona saldırmalı ya da rakip şah kendi piyonlarına ulaşmadan önce kendisi bir geçer piyon yaratmalıdır.

## Omuzlama {omuzlama}

Bir yarışta şahlar birbirlerinin yolunu kesebilir. Rakip şahın yoluna çıkıp onu dolambaçlı bir yol izlemeye zorlayan şah, onu *omuzlar*. Dolambaçlı yol hamleye mal olduğu için omuzlama çoğu zaman piyon oyun sonlarına karar verir: savunan şah bir hamle geç kalır.

Aynı fikir, kalenin bir şahla rakip şahı yanlış tarafa ittiği kale oyun sonlarında ve iki geçer piyon arasındaki yarışlarda da işe yarar. Bir şahın tahtadaki yolu da çoğu zaman şaşırtıcı derecede esnektir: ardından gelen Réti etüdü, bir şahın bir çapraz boyunca zaman kaybetmeden aynı anda iki hedefi nasıl kovalayabildiğini gösterir.

## Réti etüdü {Réti etüdü; etüt}

@ 7K/8/k1P5/7p/8/8/8/8 w - - 0 1 | | h8g7 | Beyaz oynar ve siyah piyonu yakalayamadığı halde berabere kalır.

1921’de Richard Réti, bir sihirbazlık numarasına benzeyen bir etüt yayımladı. Beyaz şah h5’teki piyonun karesinin çok dışında duruyor, siyah şah da beyaz piyonu gözlüyor. Ama şah çapraz gider ve çapraz üzerinde aynı anda iki hedefi kovalar: 1.Şg7! h4 2.Şf6 Şb6 3.Şe5! Şimdi ya h piyonunu yakalar ya da kendi piyonunu destekler: 3…h3 4.Şd6 h2 5.c7 h1V 6.c8V ile beraberlik, 3…Şxc6’ya ise 4.Şf4 gelir ve şah karenin içindedir.

Etüdün dersi: çaprazdaki bir şah düz çizgidekiyle aynı hızda ilerler ve yolda iki yönde tehdit yaratabilir. Burada Beyaz’la oynuyorsunuz ve beraberliği bulmanız gerekiyor.

! play

## Küçük test

Tam olarak tek bir hamlenin hedefe ulaştığı dört piyon oyun sonu.

? 8/8/8/4k3/8/3K4/4P3/8 w - - 0 1 | d3e3 | Beyaz oynar ve kazanır.
? 8/8/8/7k/8/1P6/8/7K w - - 0 1 | b3b4 | Beyaz oynar ve kazanır.

? 7k/ppp5/8/PPP5/8/8/8/7K w - - 0 1 | b5b6 | Beyaz oynar ve kazanır.
? 7K/8/k1P5/7p/8/8/8/8 w - - 0 1 | h8g7 | Beyaz oynar ve berabere kalır.

# Hafif taş oyun sonları {hafif taş oyun sonu}

Filli ve atlı oyun sonlarında en önemli şey piyon yapısıdır: hangi taşın güçlü, hangisinin zayıf olduğuna o karar verir. Şah burada kale oyun sonlarından bile daha önemlidir, çünkü hafif taşlar tek başlarına aktif bir şahı neredeyse durduramaz.

## At karşısında fil {at karşısında fil}

İki kanatta da piyon varsa fil genellikle attan üstündür: bir kanattan diğerine tek hamlede geçer, at ise bunun için üç ya da dört hamleye ihtiyaç duyar. Kenardaki bir geçer piyon at için özellikle tatsızdır, çünkü orada onu durdurabileceği az kare vardır.

Bütün piyonlar tek kanattaysa ya da konum kapalıysa at eşit, hatta daha güçlü hale gelir; özellikle kendi piyonları kendi renginde sabitlenmiş kötü bir file karşı. Bu yüzden fili olan, piyonlarını öbür renge koyar; atı olan ise rakip piyonları filin renginde sabitlemeye çalışır.

## Zıt renkli filler {zıt renkli filler}

Her iki tarafın da yalnızca birer fili varsa ve bunlar farklı renklerde gidiyorsa, oyun sonu iki piyon eksikle bile çoğu zaman berabere biter. Savunan taraf şahını ve filini, piyonların önünde filinin kontrol ettiği karelere koyar ve hiçbir rakip taş onları geçemez. Güçlü tarafın kazanma şansı daha çok birbirinden uzak iki geçer piyonla vardır: o zaman tek bir fil ikisini birden durduramaz ve şah aynı anda her yerde olamaz.

## Aynı renkli filler {aynı renkli filler}

İki fil de aynı renk karelerde gidiyorsa aynı kareler için savaşırlar ve fazla bir piyon, zıt renkli fillere göre çok daha sık kazanır. Bir fil, rakibin kendi rengindeki karelerde duran piyonlarına saldırır; bu yüzden kendi piyonlarınızı rakip filin ulaşamadığı öbür renge yerleştirirsiniz.

Fil ve piyon karşısında fille savunan taraf, şahı piyonun önünde, rakip filin saldıramayacağı bir karede duruyorsa çoğu zaman berabere kalır: oradan şah kovulamaz. Şah piyonun önünde değilse saldıran taraf, rakip fili piyonu durdurduğu çaprazdan uzaklaştırmaya çalışır; bunu çoğu zaman kendi filini onun yoluna koyarak yapar.

## At oyun sonları {at oyun sonu}

Mihail Botvinnik, at oyun sonlarının aslında piyon oyun sonları olduğunu söylerdi. Demek istediği şuydu: piyon oyun sonlarında olduğu gibi şahın konumu, tempo ve geçer piyonlar karar verir ve bir fazla piyon genellikle kazanır. Bir atın kanat değiştirmesi için çok hamle gerekir ve çok ilerlemiş bir geçer piyona karşı çoğu zaman çaresizdir. Buna karşılık atlar, başka hiçbir taş birleşiminin sunmadığı şaşırtıcı çatallara olanak verir.

## Piyonlar karşısında at {piyon karşısında at}

Bir at, tek başına bir geçer piyonun önündeki bir kareye zamanında ulaşırsa onu durdurur; piyonun önüne bir kez yerleştiğinde onu oradan kovmak zordur. En çok kale piyonuna karşı zorlanır: kenarda az karesi vardır ve şahı tarafından desteklenen yedinci yataydaki bir piyon çoğu zaman artık durdurulamaz.

Birbirine bağlı iki geçer piyona karşı tek başına bir at genellikle çaresizdir, birbirinden çok uzak iki geçer piyona karşı ise daha da çaresiz. Burada şahın yardım etmesi gerekir. Tersine, bir ata karşı oynarken iki kanatta ya da atın en yavaş olduğu kenarda geçer piyonlar yaratın. At bir kanattan öbürüne geçmek için çok hamleye ihtiyaç duyar ve oyun sonunda eksik olan da tam bu hamlelerdir.

# Kale oyun sonları {kale oyun sonu}

Kale oyun sonları, tüm oyun sonlarının en yaygınıdır; oyun sonuna ulaşan aşağı yukarı her iki oyundan biri bunlardan birinde biter. Savielly Tartakower’e atfedilen bir espriye göre bütün kale oyun sonları berabere biter. Tam olarak öyle değil, ama burada bir fazla piyon çoğu zaman yetmez. Bilmeniz gereken iki konum var: biri kazanmak, öteki tutmak için.

## Lucena konumu {Lucena konumu; köprü kurma}

@ 1K1k4/1P6/8/8/8/8/r7/2R5 w - - 0 1 | | | Beyaz oynar ve köprü kurarak kazanır.

Beyaz şah, yedinci yataydaki piyonunun önünde duruyor, kalesi siyah şahı kesiyor, siyah kale de şah çekerek beyaz şahı tutuyor. Beyaz bir *köprü* kurarak kazanır: 1.Kd1+ Şe7 2.Kd4! Kale dördüncü yataya gider. Şimdi şah dışarı çıkar ve yandan gelen şahlara karşı kale araya girer: 2…Ka1 3.Şc7 Kc1+ 4.Şb6 Kb1+ 5.Şc6 Kc1+ 6.Şb5 Kb1+ 7.Kb4.

! play

## Philidor konumu {Philidor konumu}

@ 3k4/8/r7/3PK3/8/8/8/7R b - - 0 1 | | | Siyah oynar ve berabere kalır.

Savunan şah piyonun önünde, kalesi ise kendi tarafından bakıldığında üçüncü yatayda duruyor. Kale oradan beyaz şahı uzak tutar: piyon ilerlemediği sürece kale bu yatayda bekler. Piyon altıncı yataya giderse kale hemen en arkaya döner ve art arda şah çeker, çünkü beyaz şah artık önünde sığınak bulamaz. Burada Siyah’la oynuyorsunuz.

! play

## Kesilmiş şah {kesilmiş şah}

Savunan şah piyonun önüne geçemiyorsa her şey ne kadar uzağa kesildiğine bağlıdır. Rakip kale onunla piyon arasındaki bir dikeyde duruyorsa, bir dikey kesilmiş bir şah genellikle yine de zamanında yetişir. İki dikey ya da daha fazla kesilmişse, dördüncü yataya ulaşmış bir piyon kural olarak kazanır: beyaz şah ona ileriye doğru eşlik eder ve sonunda Lucena konumu ortaya çıkar.

Bir yatay boyunca kesmek de aynı derecede önemlidir. Savunan şah beşinci yatayda, piyon ise hâlâ ikinci yataydaysa, dördüncü yataydaki bir kale şahı uzun süre piyondan uzak tutabilir.

## Kısa taraf ve uzun taraf {kısa taraf; uzun taraf}

Bir piyon tahtayı kısa ve uzun bir tarafa böler. Örneğin e dikeyindeki bir piyonun h dikeyine doğru üç, a dikeyine doğru dört dikeylik alanı vardır. Savunan şahın yeri kısa taraf, savunan kalenin yeri uzun taraftır: kale ancak büyük bir mesafeden, rakip şah ona saldırmadan yandan şah çekebilir. Pratik bir kural olarak kaleyle piyon arasında en az üç dikey bulunmalıdır.

## Kaleler geçer piyonların arkasına {Tarrasch kuralı}

Bir geçer piyonun arkasındaki kale, piyonun her adımıyla güçlenir; önündeki kale ise giderek zayıflar. Bu, kendi geçer piyonlarınız için de rakibinkiler için de geçerlidir; öğretmen Siegbert Tarrasch’tan ötürü buna *Tarrasch kuralı* denir. Ayrıca: saldıran ve şah çeken aktif bir kale oyun sonunda çoğu zaman bir piyon değerindedir. Yalnızca bir piyonu savunan pasif bir kale ise çoğu zaman bütün oyunu kaybettirir.

## Yedinci yataydaki kale {yedinci yatay}

Yedinci yataya giren bir kale, oyun sonunun en güçlü silahlarından biridir. Orada rakibin henüz oynamamış piyonları durur ve kale onlara yandan saldırır; piyonlar orada ancak birbirini koruyabilir. Aynı zamanda rakip şahı son yataya hapseder. Yedinci yataydaki iki kale çoğu zaman oyunu belirler: piyonları birer birer alır, sürekli şahı zorlar ya da hapsolmuş şahı mat eder.

Bu yüzden kale karşılığında yedinci yataya ulaşıyorsa bir piyon vermek çoğu zaman buna değer. Savunan taraf ise rakip oraya varmadan önce yedinci yatayı kalesiyle ya da şahıyla güvenceye almaya çalışır.

## Piyon karşısında kale {piyon karşısında kale}

Bir kale, kendi şahı zamanında yetişirse yalnız bir piyonu neredeyse her zaman yener. Piyon çok ilerlemiş ve şahı ona eşlik ederken kendi şahınız uzaktaysa iş zorlaşır. O zaman her tempo önemlidir. İşe yarayan bir hile omuzla itmedir: kale şah çeker ve rakip şahı, kendi şahınızın gittiği kareden uzağa, yana çekilmeye zorlar.

## Fazla piyon {fazla piyon}

Aynı kanatta üç piyona karşı dört piyonla bir kale oyun sonu, savunan doğru oynarsa genellikle berabere biter. Bir kanatta ikiye karşı üç de çoğu zaman tutulur. Fazla piyon öbür kanatta bir geçer piyonsa şanslar çok daha iyidir. O zaman rakip kaleyi bağlar ve kendi şahınız konuma sızar.

Geçer piyon kenardaysa ve kendi kaleniz onun önündeyse, diyelim piyon a6’da ve kale a8’de, rakip kalesiyle yandan, piyonun arkasındaki altıncı yataydan savunur. Bu savunma, onu 1924’te tanımlayan Çek etüt bestecisi Josef Vančura’nın adını taşır.

## Kaleye karşı iki bağlı geçer piyon {bağlı geçer piyonlar}

Birbirine bağlı iki geçer piyon, yeterince ilerlemişse ve rakip şah uzaktaysa bir kaleyle başa çıkabilir. Pratik bir kural: altıncı yataydaki iki bağlı geçer piyon bir kaleyi tek başına yener, çünkü biri yedinci yataya adım atar atmaz kale onu ancak kendini feda ederek durdurabilir.

Daha geride genellikle kale kazanır: piyonlara arkadan ya da yandan saldırır ve şahı yardıma gelene kadar onları tek tek ilerlemeye zorlar. Şahı piyonların önündeyse savunan taraf beşinci yataydaki piyonlara karşı bile çoğu zaman dayanır. Oyun sonunda çoğu kez olduğu gibi şahların konumu karar verir.

# Daha azına karşı vezir ve kale {piyon karşısında vezir; kale karşısında vezir}

Büyük materyal üstünlüğüne sahip bazı oyun sonları göründüklerinden daha zordur.

## Piyon karşısında vezir {piyon karşısında vezir}

@s 6Q1/6K1/8/8/8/8/3pk3/8 w - - 0 1 | | | Vezir d piyonuna karşı kazanır.
@s 6Q1/6K1/8/8/8/8/1kp5/8 w - - 0 1 | | | Yedinci yataydaki c piyonuna karşı yalnızca beraberlik.

Şahının eşlik ettiği bir piyon sondan bir önceki yataydaysa, vezir merkez ya da at piyonuna karşı kazanır: şahlar ve açmazlarla şahı piyonun önüne geçmeye zorlar ve her seferinde kendi şahınız yaklaşmak için bir hamle kazanır. Fil ya da kale piyonuna karşı bu işe yaramaz, çünkü savunan şah köşeye gider ve orada piyonun alınması pat olur. Kendi şahınız yeterince yakınsa orada da kazanılır.

## Kale karşısında vezir {kale karşısında vezir}

Vezir kaleye karşı kazanır, ama bu oyun sonunun en zor görevlerinden biridir. Kale kendi şahının yakınında kalır ve vezir ikisini şahlar ve çifte saldırılarla birbirinden ayırmak zorundadır. Philidor daha 1777’de her şeyin vardığı konumu gösterdi: savunan şah kenarda, kale onun önünde ve vezir bir bekleme hamlesiyle kaleyi şahından ayrılmaya zorlar.

## Hafif taşa karşı kale {fil karşısında kale; at karşısında kale}

Yalnız bir file ya da ata karşı bir kale genellikle beraberliktir. File karşı şah, rengini filin kontrol etmediği köşeye kaçar: öbür köşede mat tehdidi vardır. Ata karşı şah mümkünse merkezde kalır, at da ona yakın durur; kenarda ya da köşede at kolayca yakalanır.

# Vezir oyun sonları {vezir oyun sonu}

Tahtada yalnızca vezirler ve birkaç piyon kaldığında her şeyden önce iki şey önemlidir: geçer piyonlar ve şahların güvenliği. Vezir o kadar hareketlidir ki neredeyse her yere müdahale edebilir; çok ilerlemiş tek bir geçer piyon bile rakip veziri bağlar. Fazla bir piyondan çoğu zaman daha önemli olan, kimin geçer piyonunun daha ileride olduğu ve kimin şahının daha iyi korunduğudur.

## Sürekli şah {sürekli şah}

Vezir oyun sonunda savunan tarafın en güçlü silahı *sürekli şah*tır: vezir şah üstüne şah çeker ve rakip şah sığınacak yer bulamaz. Şahlardan kaçamazsa oyun berabere biter, çünkü konum er ya da geç tekrarlanır. Bu yüzden üstün olan taraf önce şahıyla ilgilenir. Arkasına sığınabileceği birkaç kendi piyonu, vezir oyun sonunda tahtadaki fazla bir piyondan daha değerlidir.

## Vezir karşısında vezir ve piyon {çapraz şah}

Vezir karşısında vezir ve piyonla, savunan şahın konumu belirleyicidir. Şah piyonun önündeyse oyun genellikle berabere biter. Uzaktaysa güçlü tarafın iyi kazanma şansları vardır, ama yol uzundur: piyonun her adımında şah, şahlardan kaçmak zorundadır. Burada *çapraz şah* yardımcı olur: bir şah, araya giren kendi vezirle karşılanır ve bu vezir aynı anda şah çeker. O zaman rakip vezir ya değişmek ya da şah çekmeyi bırakmak zorunda kalır.

Şaşırtıcı biçimde şah çoğu zaman kendi piyonunun yanında değil, rakip şahın yakınında sığınak arar. Orada rakip vezir, çapraz şaha izin vermeden neredeyse hiç şah çekemez.

# Küçük hisarlar {hisar}

Bazen zayıf taraf daha az materyale rağmen beraberliği tutar, çünkü rakip artık konumuna giremez. Buna *hisar* denir.

## Yanlış fil {yanlış fil}

@ 7k/8/8/7P/2B5/8/8/6K1 | h8 | | Fil h8 terfi karesini kontrol etmiyor: beraberlik.

Fil ve kale piyonuyla ancak fil terfi karesini kontrol ediyorsa kazanılır. Fil öbür renkteyse rakip şah köşeye yerleşir ve aynı kale dikeyinde birkaç piyon olsa bile oyun berabere biter.

## Mat için yetmez {yetersiz materyal}

Şah ve at ya da şah ve fil mat edemez, iki at da matı zorlayamaz. Değişerek böyle bir oyun sonuna giren, beraberliği kurtarır. Taraflardan hiçbiri artık mat edemiyorsa Marble Chess oyunu kendiliğinden bitirir.

# Etütler {etüt}

*Etüt*, bir tarafın şaşırtıcı ve tek bir yolla kazandığı ya da berabere kaldığı, bestelenmiş bir konumdur. Etütler oyun sonunun sanat biçimidir: fikirleri saf hâlde gösterirler ve onları çözen, hesaplamayı başka her alıştırmadan daha iyi çalışır.

## Saavedra konumu {Saavedra konumu; eksik terfi}

@ 8/8/1KP5/3r4/8/8/8/k7 w - - 0 1 | | c6c7 | Beyaz oynar ve kazanır.

Satranç tarihinin en ünlü etüdü 1895’te Glasgow’da ortaya çıktı. Georges Barbier konumu beraberlik olarak yayımlamıştı, ama İspanyol rahip Fernando Saavedra kazancı buldu: 1.c7 Kd6+ 2.Şb5 Kd5+ 3.Şb4 Kd4+ 4.Şb3 Kd3+ 5.Şc2. Şimdi piyon terfi edecek gibi görünüyor, ama 5…Kd4! bir tuzak kurar: 6.c8V? Kc4+! 7.Vxc4 sonrasında Siyah pat olur.

Bu yüzden Beyaz kaleye terfi eder: 6.c8K!! Şimdi 7.Ka8 mat tehdidi var, Siyah 6…Ka4 oynamak zorunda ve 7.Şb3! sonrasında hem c1’de mat hem de kalenin alınması tehdit edilir. Daha zayıf bir taşa böyle bir *eksik terfi* oyunlarda nadiren görülür; etütlerde ise sevilen bir motiftir.

! play
`,
};
