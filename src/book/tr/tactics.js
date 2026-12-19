export default {
  title: 'Taktik ve Strateji',
  subtitle: 'Motifler · Kombinasyonlar · Planlar',
  short: 'Taktik',
  preface: `
# Önsöz

Taktik fırsatları yakalama sanatıdır, strateji ise onları yaratma sanatı. Bu kitabın ilk bölümü çataldan fedaya kadar taktik motifleri, ikinci bölümü stratejinin ilkelerini gösterir: merkez, şahın güvenliği, piyon yapısı, taşlar ve plan. Örnekler basit motiflerden ustaların tahta başında çözmek zorunda kaldığı konumlara kadar uzanır ve birçoğu ünlü oyunlardan gelir. Bir üstünlüğün oyun sonunda nasıl galibiyete çevrileceği ise *Oyun Sonu Rehberi*’nin konusudur.
`,
  text: `
# Taktik {taktik}

Oyunların çoğunu taktik belirler: materyal kazanan ya da mat eden kısa, zorlayıcı hamle dizileri. Aşağıdaki motifleri bilmeli ve rakibinizin her hamlesinden sonra onları kollamalısınız. Neredeyse her kombinasyonun ardında bunlardan biri, çoğu zaman birkaçı birden yatar.

## Taşların değeri {taşların değeri; kalite}

Materyali saymak için taşlara piyon cinsinden değer verilir:

| Taş | Değer | Not |
| Piyon | 1 | her adımda değer kazanır |
| At | 3 | kapalı konumlarda güçlü |
| Fil | 3 | açık konumlarda biraz daha güçlü |
| Kale | 5 | açık dikeylere ihtiyaç duyar |
| Vezir | 9 | aşağı yukarı iki kale eder |

Bir fil ya da at karşılığında kale alan *kaliteyi* kazanır. Fil çifti, sıradan iki hafif taştan yaklaşık yarım piyon daha değerlidir. Değerler yalnızca bir yol göstericidir: güçlü bir karedeki at, kapanıp kalmış bir kaleden daha çok iş görebilir; yedinci yataydaki bir piyon da çoğu zaman bir taş kadar değerlidir. Önemli olan, taşların o konumda neler yapabildiğidir.

## Taktik nasıl bulunur {aday hamleler; korumasız taş}

Taktik zayıflıklardan doğar: korumasız bir taş, kapanıp kalmış bir şah, aşırı yüklenmiş bir savunucu. Her konumda önce *zorlayıcı* hamlelere bakın, çünkü bunlar rakibe en az yanıt seçeneği bırakır:

- **Şahlar**: her şah bir bakışı hak eder, en olmayacak gibi görüneni bile.
- **Almalar**: ne asılı duruyor? Ne bir kez korunuyor ama iki kez saldırı altında?
- **Tehditler**: hangi hamleler bir şeye saldırıyor ya da mat tehdit ediyor?

İngiliz büyükusta John Nunn pratik bir kural koymuştur: *korumasız taşlar düşer.* Korumasız taşlar neredeyse bütün çatalların, şişlerin ve açarak saldırıların hedefidir. Kendi taşlarınızı korunur halde tutun; rakibin taşları arasında da yalnızca güvende gibi görüneni bulun.

Kendi konumunuza bakmak da en az bunun kadar önemlidir. Hamlenizi yapmadan önce kendinize sorun: hamlemden sonra rakibim neyi tehdit ediyor? Birçok oyun parlak bir kombinasyonla değil, gözden kaçmış bir almayla kaybedilir. Bu son bakışa *güvenlik kontrolü* denir.

## Çatal {çatal; çifte saldırı}

@ r3k3/2N5/8/8/8/8/8/4K3 | | c7e8 c7a8 | c7’deki at şaha ve kaleye aynı anda saldırıyor. Şah kaçınca kale düşer.

Bir taş rakibin iki taşına aynı anda saldırır; yalnızca biri kurtarılabilir. At çatalı özellikle korkulan bir silahtır, çünkü at, kendisine karşılık olarak saldıramayan taşlara saldırır. Ama piyonlar, vezirler ve şahlar da çatal yapar. Çifte saldırıları en sık bulan taş vezirdir; çoğu zaman aynı anda korumasız bir taşı da vuran bir şahla.

Şaha ve vezire yapılan at çatalına *kraliyet çatalı*, şaha, vezire ve kaleye yapılanına *aile çatalı* denir. Çatal bulmak için, bir atın iki değerli taşı birden vurduğu kareleri arayın; sonra oraya nasıl ulaşacağınızı düşünün, gerekirse bir taşı doğru kareye çeken bir fedayla.

@ e2e4 e7e5 g1f3 b8c6 f1c4 g8f6 b1c3 f6e4 c3e4 d7d5 | | d5c4 d5e4 | Çatal hilesi: 4…Axe4 5.Axe4 d5’ten sonra piyon file ve ata çatal yapar ve Siyah taşı geri kazanır.

*Çatal hilesi* tipik bir açılış motifidir: bir taşı veriyormuş gibi görünür, onu bir piyon çatalıyla geri kazanırsınız; çoğu zaman bu arada merkezi de ele geçirirsiniz.

## Açmaz {açmaz}

@ 4k3/8/2n5/1B6/8/8/8/4K3 | | b5e8 | b5’teki fil c6’daki atı şaha karşı açmaza alıyor.

Bir taş, arkasındaki daha değerli bir taşı açığa çıkarmadan hareket edemez. Arkada şah duruyorsa açmaz *mutlaktır*: açmazdaki taş hiç oynayamaz. Arkada yalnızca vezir ya da bir kale varsa açmaz *görecelidir*: oynamak serbesttir ama materyale mal olur.

Açmazdan yararlanmak için açmazdaki taşa bir kez daha saldırırsınız, en iyisi bir piyonla, çünkü açmazdaki taş kenara çekilemez. Açmaza düşen taraf ise açmazı kırmaya çalışır: araya bir taş koyar, şahı ya da veziri hattan çeker veya açmaza alan taşı bir piyonla kovar.

@ e2e4 e7e5 g1f3 d7d6 f1c4 c8g4 b1c3 g7g6 f3e5 g4d1 c4f7 e8e7 c3d5 | | | Légal matı: 5.Axe5! Fxd1? 6.Fxf7+ Şe7 7.Ad5#.

Göreceli bir açmazın mutlak olmadığını *Légal matı* gösterir. Adını, onu 1750 dolaylarında Paris’teki Café de la Régence’ta oynadığı söylenen Fransız usta Legall de Kermeur’den alır. 1.e4 e5 2.Af3 d6 3.Fc4 Fg4 4.Ac3 g6? hamlelerinden sonra Beyaz açmazdaki atı düpedüz oynar: 5.Axe5! Siyah veziri alırsa üç beyaz hafif taş mat eder. 5…dxe5 daha iyidir, ama 6.Vxg4’ten sonra Beyaz bir piyon kazanmıştır.

## Şiş {şiş; röntgen}

@ 7q/8/8/4k3/8/8/1B6/4K3 | | b2h8 | Fb2+’dan sonra şah çaprazı terk etmek zorundadır ve fil h8’deki veziri alır.

Açmazın tersidir: daha değerli taş öndedir, kenara çekilmek zorundadır ve arkasındaki taş kaybedilir. Şişler en çok uzun dikeylerde ve çaprazlarda, çoğu zaman şaha verilen bir şahla ortaya çıkar.

Akrabası *röntgen*dir: bir taş başka bir taşın içinden etki eder. İki beyaz kale bir dikeyde arka arkaya duruyorsa, arkadaki, öndekinin saldırdığı bir kareyi savunur; öndeki orada alınsa bile.

## Açarak saldırı ve çifte şah {açarak saldırı; açarak şah; çifte şah; değirmen}

@ 3qk3/8/8/8/4N3/8/8/4RK2 | | e4f6 e1e8 | Af6+ bir çifte şahtır: at ve kale aynı anda şah çeker, şah kaçmak zorundadır.

Bir taş yerinden çıkıp kendi tarafından başka bir taşın hattını açarsa bir *açarak saldırı* doğar: tek hamleyle iki tehdit. Maskesi kalkan taş şaha saldırıyorsa buna *açarak şah* denir. Oynayan taş o zaman neredeyse her şeyi yapabilir, veziri almak ya da kendini feda etmek bile, çünkü rakip önce şahı karşılamak zorundadır. İki taş birden şah çekerse bu bir *çifte şahtır*: yalnızca bir şah hamlesi kurtarır; ne almak ne de araya taş koymak yeter.

@ 5n1k/pq3pR1/5B1p/8/8/8/5PPP/6K1 w - - 0 1 | | g7f7 g7b7 | Değirmen: 1.Kxf7+ Şg8 2.Kg7+ Şh8 3.Kxb7+ ve böyle sürer.

En güçlü biçimi *değirmendir*: bir kale iki kare arasında gidip gelir, sırayla doğrudan şah ve açarak şah çekerken taş üstüne taş toplar. En ünlü örneği Carlos Torre 1925’te Moskova’da eski dünya şampiyonu Emanuel Lasker’e karşı oynamıştır: bir vezir fedasından sonra kalesi yedinci yatayın yarısını yalnızca şahlarla temizlemiştir.

## Saptırma ve cezbetme {saptırma; cezbetme; aşırı yüklenme}

*Saptırma* bir savunucuyu görevinden uzaklaştırır, örneğin kabul etmek zorunda olduğu bir fedayla. *Cezbetme* rakip bir taşı elverişsiz bir kareye zorlar, çoğu zaman şahı bir mat ağına. Bir taş aynı anda iki görev üstlenmek zorundaysa *aşırı yüklenme* söz konusudur; taş genellikle bunlardan yalnızca birini yerine getirebilir.

@ 2r1r1k1/1p3ppp/3p1b2/pq1P4/6Q1/5N2/PP2RPPP/4R1K1 w - - 2 19 | e8 | | Beyaz oynar: siyah vezir e8’i korumak zorunda. 19.Vc4! Vd7 20.Vc7! Vb5 21.a4! Vxa4 22.Ke4! Vb5 23.Vxb7!’den sonra Siyah terk etti.

Aşırı yüklenmenin en ünlü örneği, özgünlüğünden kuşku duyulsa da Adams–Torre oyunudur, New Orleans 1920. Siyah vezir ve c8’deki kale, e8’deki kaleyi birlikte korumak zorundadır; yoksa Beyaz Kxe8+ ve Kxe8 ile son yatayda mat eder. Beyaz vezirini art arda dört kez sunar: her seferinde vezir alınamaz, çünkü alan taş son yatayı terk etmiş olur. Sonunda siyah vezir e8’i artık koruyamaz.

> Kabul edilemeyen bir feda çoğu zaman kabul edilmesi zorunlu olandan daha güçlüdür: tahtada kaldıkça bir tehdit gibi işler.

## Ara hamle {zwischenzug; ara hamle; fil tuzağı}

Beklenen yanıtı, örneğin bir geri almayı, hemen oynamak yerine araya önce daha güçlü bir hamle sokarsınız: çoğu zaman rakibin karşılamak zorunda olduğu bir şah ya da tehdit. Bu hamle Almanca adıyla, *Zwischenzug* olarak da bilinir. *Ara hamle* arayan, rakibin gözden kaçırdığı dönüşleri sık sık bulur.

@ d2d4 d7d5 c2c4 e7e6 b1c3 g8f6 c1g5 b8d7 c4d5 e6d5 c3d5 f6d5 g5d8 | | f8b4 | Fil tuzağı: Siyah hemen geri almaz, önce 7…Fb4+! oynar.

Ders kitabı örneği, Vezir Gambiti’ndeki *fil tuzağı*dır: 1.d4 d5 2.c4 e6 3.Ac3 Af6 4.Fg5 Abd7 5.cxd5 exd5 6.Axd5? Beyaz, f6’daki atın açmazda olduğunu sanır. Ama 6…Axd5! 7.Fxd8’den sonra Siyah veziri geri almaz; önce 7…Fb4+! ile şah çeker. 8.Vd2 Fxd2+ 9.Şxd2 Şxd8’den sonra Siyah bir taş öndedir.

## Boşaltma ve araya girme {boşaltma; araya girme; desperado}

*Boşaltmada* bir taş, çoğu zaman şahla ya da kendini feda ederek yerinden çıkar ve kendi tarafından başka bir taşa bir kare ya da hat açar. Tipik örnekler: vezir g7’ye girebilsin diye h6’da kendini feda eden bir at ya da file bir çapraz açmak için ileri atılan bir piyon.

*Araya girme* bunun tersidir: birbirini koruyan iki rakip taşın arasına ya da bir savunucuyla onun korumak zorunda olduğu karenin arasına bir taş yerleştirirsiniz. Çoğu zaman bir çaprazı kapatan bir piyon hamlesi yeter.

*Desperado* ise zaten kaybedilmiş olan ve kendini olabildiğince pahalıya satan taştır: kendisi alınmadan önce alabildiği her şeyi alır.

## Sessiz hamle {sessiz hamle}

Her kombinasyon şahlardan ve taş almalardan oluşmaz. Bazen bir kombinasyonun ortasında hiçbir şey almayan ve şah çekmeyen, ama artık savunması olmayan bir tehdit kuran göze çarpmayan bir hamle gelir. Bu tür *sessiz hamleler* bulunması en zor hamlelerdir, çünkü hesaplarken önce zorlayıcı hamlelere bakılır ve rakip de onları aynı kolaylıkla gözden kaçırır.

Tipik olan, rakip şahın son kaçış karesini elinden alan, bir taşı kesen ya da saldırıya bir taş daha katan hamledir. Bir kombinasyon neredeyse işliyorsa şunu sormaya değer: rakibin artık hiçbir şey yapamayacağı sakin bir hamle var mı? Sessiz hamleler oyun sonlarını da belirler; örneğin rakibi zugzwang’a sokan bekleme hamleleri.

## Kapana kısılan taşlar {kapana kısılan taş}

Güvenli bir karesi kalmamış taş *kapana kısılmıştır* ve henüz saldırı altında olmasa bile çoğu zaman kaybedilmiştir. En ünlü kurbanlar, kenarda bir piyon alan fillerdir: Fxa7’den sonra …b6 hamlesi filin dönüş yolunu keser ve şah ya da bir kale gelip onu alır. Kenardaki atlar ve rakip kampın derinliklerinde piyon avına çıkan vezirler de aynı tehlikeyle karşı karşıyadır.

@ 2kr3r/B1p2ppp/1p6/8/8/8/PPP2PPP/3R2K1 w - - 0 1 | b8 | c8b7 | Fil a7’de kapana kısılmıştır: b8’i şah kontrol eder, b6’da ise fil alınır. Siyah …Şb7 ile onu almaya gidecektir.

Bu yüzden rakip kampın derinliklerinde bir piyon almadan önce taşınızın nasıl geri döneceğini kendinize sorun. Tersine, rakip bir taşın son karelerini elinden alan hamleler aramaya değer.

## Tipik mat kalıpları {mat kalıbı; koridor matı; boğulmuş mat; Arap matı; Anastasia matı; Boden matı; apolet matı}

Bazı mat kalıpları o kadar sık tekrarlanır ki güçlü bir oyuncu onları bir bakışta tanır. Bunlar birçok kombinasyonun hedefidir: resmi bilen, ona giden yolu arar.

@s 3R2k1/5ppp/8/8/8/8/8/6K1 | | | Koridor matı
@s 6rk/5Npp/8/8/8/8/8/6K1 | | | Boğulmuş mat

- *Koridor matı*: şah kendi piyonlarının arkasında kapanıp kalmıştır ve bir kale ya da vezir son yatayda mat eder. Doğru anda açılan h3 ya da h6 gibi bir kaçış karesi bunu önler.
- *Boğulmuş mat*: bir at, kendi taşlarıyla çevrili bir şahı mat eder.

@s 7k/7R/5N2/8/8/8/8/6K1 | | | Arap matı
@s 8/4N1pk/8/7R/8/8/8/6K1 | | | Anastasia matı

- *Arap matı*: kale ve at birlikte çalışır; at hem kaleyi hem de kaçış karesini korur. Ortaçağ’ın Arapça el yazmalarında bile anlatılır.
- *Anastasia matı*: e7’deki bir at şahın elinden g6 ve g8 karelerini alır, bir kale de h dikeyinde mat eder. Adı Wilhelm Heinse’nin 1803 tarihli bir romanından gelir.

@s 2kr4/p2n4/B1p5/8/5B2/8/8/6K1 | | | Boden matı
@s 3rkr2/8/4Q3/8/8/8/8/4K3 | | | Apolet matı

- *Boden matı*: kesişen çaprazlardaki iki fil, uzun rok yapmış bir şahı mat eder. Adını onu 1853’te oynayan Samuel Boden’dan alır.
- *Apolet matı*: şahın kendi kaleleri apoletler gibi solunda ve sağında durur ve onun kaçış karelerini elinden alır.

@s 6k1/5pQp/5P2/8/8/8/8/6K1 | | | Piyon destekli mat
@s 5rk1/5pp1/4p3/6NQ/8/8/5PPP/6K1 b - - 0 1 | h7 | | Fil fedasından sonra Vh7# tehdidi var.

- *Piyon destekli mat*: f6’daki bir piyon g7’deki veziri korur. Rakip şahın önünde f6’da ya da f3’te piyonu olan, bu resmi her zaman aklında tutmalıdır.
- *Klasik fil fedası*: Beyaz h7’de fille alır (Fxh7+ Şxh7), şahla g5’e sıçrar ve veziri h5’e getirir. Buna *Yunan hediyesi* de denir; yalnızca f6’daki at yoksa, hiçbir savunucu g5’i güvenle kontrol etmiyorsa ve vezir h5’e çabuk ulaşabiliyorsa işe yarar.

## Feda {feda; kombinasyon; Opera Oyunu}

@ e2e4 e7e5 g1f3 d7d6 d2d4 c8g4 d4e5 g4f3 d1f3 d6e5 f1c4 g8f6 f3b3 d8e7 b1c3 c7c6 c1g5 b7b5 c3b5 c6b5 c4b5 b8d7 e1c1 a8d8 d1d7 d8d7 h1d1 e7e6 b5d7 f6d7 b3b8 d7b8 d1d8 | | | Opera Oyunu 16.Vb8+ Axb8 17.Kd8# ile bitti.

Bir *kombinasyon* birkaç motifi birbirine bağlar, çoğu zaman bir *fedayla*: daha fazlasını geri almak ya da mat etmek için bile bile materyal verirsiniz. En ünlü örneği Paul Morphy 1858’de Paris Operası’nın bir locasında Brunswick Dükü Karl ve Kont Isouard’a karşı oynamıştır: bir vezir fedasından sonra son kalesiyle mat etmiştir.

İki tür feda ayırt edilir. *Hesaplanabilir* bir feda açık bir diziyle mata ya da materyal kazancına götürür; aslında gecikmeli bir değişimdir. *Gerçek* bir feda ise sonuna kadar hesaplanamayan üstünlükler karşılığında materyal verir: gelişim üstünlüğü, açıkta kalmış bir şah, inisiyatif. Fedaya dair koca bir kitap yazan Avusturyalı saldırı oyuncusu Rudolf Spielmann’ın, Alekhine’in kombinasyonlarını kendisinin de aynı iyilikte gördüğünü, yalnızca onların mümkün olduğu konumları hiç elde edemediğini söylediği anlatılır.

## Son anda kurtuluş {sürekli şah; pat tuzağı}

@ 7k/5Q2/8/8/3q4/7p/r6P/7K w - - 0 1 | | f7g8 | Hamle sırası Beyaz’da ve kurtuluyor: 1.Vg8+! Şxg8 ve Beyaz pat olur.

Kötü durumda olan tarafın da taktik kaynakları vardır. En önemlisi *sürekli şah*tır: rakip şah şahlardan kaçamazsa oyun berabere biter. Aynı derecede kurtarıcı olan bir *pat tuzağı*dır. Yalnızca tek bir taşınız hâlâ hareket edebiliyorsa tam da o taşı, rakip almak zorunda kalacak şekilde feda edersiniz. Ondan sonra hiçbir hamleniz kalmaz ve pat olursunuz.

Diyagramda Siyah’ın bir kale fazlası var ve kazanıyor. Ama beyaz şah hareket edemiyor ve h2’deki piyon bloke edilmiş durumda. 1.Vg8+! hamlesinden sonra Siyah veziri almak zorundadır ve Beyaz pat olur. Bu yüzden üstün olan taraf her hamleden önce rakibine pat ya da sürekli şah fırsatı verip vermediğini kontrol eder. Burada Beyaz’la oynuyorsunuz.

! play

## Hesaplama {hesaplama; aday hamleler}

Bir kombinasyon oynamak isteyen, onu taşlara dokunmadan kafasında hesaplamak zorundadır. Sovyet büyükusta Aleksandr Kotov bunun için bugün hâlâ öğretilen bir yöntem tarif etmiştir:

- Önce bütün *aday hamleleri*, yani akla gelebilecek bütün hamleleri bulun ve aklınızda tutun.
- Sonra her dalı, varyantlar arasında gidip gelmek yerine, bir kez ve iyice hesaplayın.
- Her varyantın sonunda ortaya çıkan konumu değerlendirin ve sonuçları karşılaştırın.
- Zorlayıcı hamleleri sakin hamlelerden daha derin hesaplayın: bir şahtan sonra rakibin seçeneği azdır, sakin bir hamleden sonra çoktur.

Bir varyantın sonundaki konumu tahtada duruyormuş gibi gözünüzün önüne getirebilmelisiniz. Bu yetenek alıştırmayla gelişir: bulmacalarla, oyunları kafadan yeniden oynayarak ve etüt çözerek. Kazandıran bir hamle bulduğunuzda bir kez daha daha iyisini aramak da iyi bir alışkanlıktır. Emanuel Lasker’e atfedilen bir söz bunu şöyle dile getirir: iyi bir hamle gördüğünüzde daha iyisini arayın.

## Küçük test

Bu bölümdeki bir motifin karar verdiği sekiz konum. Bulmaca hangisi olduğunu söylemez.

? r2q3k/pp4pp/8/6N1/8/8/PP3PPP/R5K1 w - - 0 1 | g5f7 | Beyaz materyal kazanır.
? r5k1/pp4pp/8/3q4/8/1P6/P3BPPP/R5K1 w - - 0 1 | e2c4 | Beyaz materyal kazanır.

? 4q3/8/8/4k3/8/8/5PPP/R5K1 w - - 0 1 | a1e1 | Beyaz materyal kazanır.
? r6k/pp4pp/7N/3Q4/8/8/5PPP/6K1 w - - 0 1 | d5g8 | Beyaz iki hamlede mat eder.

? 2rq2k1/5ppp/8/8/8/8/2Q2PPP/2R3K1 w - - 0 1 | c2c8 | Beyaz materyal kazanır.
? r6k/6pp/8/4N3/2Q5/8/6PP/7K w - - 0 1 | e5f7 | Beyaz dört hamlede mat eder.

? r1bBkb1r/pppn1ppp/8/3n4/3P4/8/PP2PPPP/R2QKBNR b KQkq - 0 7 | f8b4 | Siyah oynar ve bir taş kazanır.
? 2r1r1k1/1p3ppp/3p1b2/pq1P4/6Q1/5N2/PP2RPPP/4R1K1 w - - 2 19 | g4c4 | Beyaz oynar. Siyah vezirin yapacak işi fazla.

# Strateji {strateji}

Strateji, bir plana sahip olmak demektir. Savielly Tartakower’e atfedilen bir nükte bunu şöyle anlatır: taktik, yapılacak bir şey olduğunda ne yapılacağını bilmektir; strateji, yapılacak hiçbir şey olmadığında ne yapılacağını bilmektir.

## Konumun öğeleri {konum değerlendirmesi; Steinitz}

İlk dünya şampiyonu Wilhelm Steinitz, bir konumu sistemli biçimde öğelerine ayıran ilk kişiydi. Hamle sırası kendisinde olup taktik göremeyen, bunları tek tek gözden geçirir:

- **Materyal**: kimde daha fazla var ve bu konumda ne değerde?
- **Şah güvenliği**: kimin şahı daha açıkta, kim saldırabilir?
- **Piyon yapısı**: zayıflıklar, geçer piyonlar, açık dikeyler nerede?
- **Taşların etkinliği**: hangi taşlar iyi, hangileri kötü duruyor, önemli kareleri kim kontrol ediyor?
- **Alan ve merkez**: kimin hareket özgürlüğü daha fazla?
- **Gelişim**: kimin oyunda daha çok taşı var, kim henüz rok yapmadı?

Steinitz bu öğelerden bugün de geçerli olan yasalar çıkardı. Üstünlük çoğu zaman tek tek biriktirilen birçok küçük üstünlükten doğar. Yalnızca üstün olan taraf saldırabilir, hatta saldırmak zorundadır; yoksa üstünlük elden gider. Geride olan taraf savunur ve fırsatını bekler. Konumdaki *dengesizlik*, örneğin file karşı at ya da sağlam bir yapıya karşı alan, iki tarafa da planını verir.

## Merkez {merkez; alan üstünlüğü; hipermodernizm}

Merkezi kontrol eden daha çok alana sahiptir ve taşlarını iki kanada daha çabuk getirir. Merkezdeki taşlar daha hareketlidir: e5’teki bir at sekiz kareye, a1’deki ise yalnızca ikiye ulaşır. Daha çok alan, rakibin daha zor yeniden toparlanması anlamına da gelir.

Siegbert Tarrasch çevresindeki klasik okul merkezin piyonlarla işgal edilmesini istiyordu. 1920’lerin *hipermodernleri*, başta Aron Nimzowitsch ve Richard Réti, merkezin uzaktan da, fiyanketto fillerle ve atlarla kontrol edilebileceğini, büyük bir piyon merkezine sonradan saldırılabileceğini gösterdiler. Bugün iki görüş de her ustanın donanımına aittir.

Merkezdeki piyonlara göre şunlar ayırt edilir:

- *Açık merkez*: merkez piyonları değişilmiştir. Gelişim ve taş oyunu önemlidir; filler ve kaleler güçlenir.
- *Kapalı merkez*: piyonlar kilitlenmiştir. Oyun kanatlara kayar, atlar değer kazanır ve planlar yavaş olgunlaşır.
- *Hareketli merkez*: taraflardan biri merkez piyonlarını ilerletip rakibi geri itebilir; diğeri onlar yuvarlanmaya başlamadan saldırmak zorundadır.
- *Gergin merkez*: piyonlar değişilmeden karşı karşıya durur. Gerginliği doğru anda çözen çoğu zaman inisiyatifi ele geçirir.

@ d2d4 g8f6 c2c4 g7g6 b1c3 f8g7 e2e4 d7d6 g1f3 e8g8 f1e2 e7e5 e1g1 b8c6 d4d5 c6e7 | | c4c5 f7f5 | Şah Hint Savunması’ndan kapalı bir merkez: Beyaz vezir kanadında, Siyah şah kanadında saldırır.

## Alan ve gelişim {gelişim; inisiyatif; tempo}

*Tempo* bir hamledir. Açılışta tempo kaybeden, örneğin aynı taşı birkaç kez oynayan, gelişimde geri kalır ve bu özellikle açık konumlarda acı biçimde ödenir. Ama gelişim üstünlüğü geçici bir üstünlüktür: rakip açığı kapatmadan, genellikle konumu açarak, kullanılmalıdır.

*İnisiyatife* sahip olan, rakibin yanıtlamak zorunda olduğu tehditler yaratır; olayların gidişatını o belirler. İnisiyatif çoğu zaman bir piyondan değerlidir. Alan üstünlüğü kendi taşlarınıza yer açar ve rakibin taşlarını sıkıştırır. Az alanı olan taş değişmelidir, çünkü her değişim kalan taşları daha hareketli kılar. Çok alanı olan değişimden kaçınır.

## Şah güvenliği {şah güvenliği; piyon fırtınası}

Açılışta ve oyun ortasında tahtanın ortasındaki bir şah tehlikededir. Roktan sonra onu piyonları korur. Onları gereksiz yere ilerletmeyin, çünkü her piyon hamlesi rakip taşların içeri sızabileceği delikler açar. Şah ancak oyun sonunda, vezirler tahtadan çıktığında güçlü, etkin bir taşa dönüşür.

Taraflar ters kanatlara rok yaptıysa çoğu zaman tempo belirleyicidir: piyonlarını rakip şahın üzerine ilk süren, kaleler ve vezir için hatlar açar. Böyle bir *piyon fırtınası* saldırana bir şeye mal olmaz, çünkü ilerleyen piyonlar kendi şahını korumaz. İki taraf da aynı kanada rok yaptıysa piyon fırtınası risklidir, çünkü kendi şahınızı açığa çıkarır.

Eski bir kural der ki: piyon zincirinizin gösterdiği kanatta saldırın. d4 ve e5’ten oluşan beyaz bir zincir şah kanadını gösterir ve Beyaz’ın şansları oradadır. Rakip ise karşı oyunu öbür tarafta arar.

## Zıt kanatlara rok {zıt kanatlara rok}

Şahlar farklı yönlere rok yaptığında, biri kısa ve öbürü uzun, oyun genellikle keskinleşir. Her taraf kendi şahını açığa çıkarmadan piyonlarını rakip şahın üzerine sürebilir. Bir yarış başlar: düşman şahına karşı hatları ilk açan çoğu zaman oyunu kazanır.

Böyle konumlarda her tempo bir piyondan daha değerlidir. Bir dikeyi açmak için hiç tereddüt etmeden materyal feda edilir ve yalnızca gerektiği kadar savunma yapılır, çünkü her savunma hamlesi kendi saldırınızı yavaşlatır. Bilinen bir örnek, *Açılışlar Sözlüğü*’ndeki Ejderha Varyantı’na karşı Yugoslav Saldırısı’dır: Beyaz uzun rok yapar ve h ile g piyonlarıyla hücuma geçer, Siyah ise vezir kanadında saldırır.

## Açık ve kapalı konumlar {açık konum; kapalı konum}

Bir konumun nasıl oynanacağı her şeyden önce merkez piyonlarına bağlıdır. Bunlar değiş tokuş edildiyse konum *açıktır*: hatlar serbesttir, filler ve kaleler güçlerini gösterir ve gelişim üstünlüğü iki kat değerlidir, çünkü rakip şaha hızla saldırılabilir. Burada her tempo önemlidir ve taktik karar verir.

Merkez piyonları birbirine kilitlenmişse konum *kapalıdır*. O zaman atlar çoğu zaman fillerden daha iyidir, oyun daha yavaştır ve iki taraf da piyonlarının arkasında manevra yapar. Planı piyon zincirleri gösterir: kendi piyonlarınızın yöneldiği kanatta oynarsınız, tıpkı d4 ve e5’te piyonları olan Beyaz’ın şah kanadında oynaması gibi, ve kendi taşlarınızın daha iyi durduğu yerde hatları açacak bir piyon hamlesi hazırlarsınız.

Arada, yalnızca rakibin hâlâ piyonu bulunan *yarı açık* dikeylerin olduğu konumlar vardır; Sicilya Savunması’nda Siyah için c dikeyi gibi.

## Piyon yapısı {piyon yapısı; katmerli piyonlar; izole piyon; geri kalmış piyon; geçer piyon; asılı piyonlar; piyon zinciri}

@ 8/5ppp/3p4/P7/4P3/2P5/2P3PP/8 | a5 c2 c3 e4 | | Beyaz’ın a5’te bir geçer piyonu, c2 ve c3’te katmerli piyonları ve e4’te bir izole piyonu var.

“Piyonlar satrancın ruhudur” diye yazmıştı François-André Danican Philidor 1749’da. Piyonlar geri gidemediği için her piyon yapısı uzun süre kalır ve iki tarafın da planlarını biçimlendirir.

- *Katmerli piyonlar* aynı dikeyde arka arkaya durur ve birbirini koruyamaz. Buna karşılık çoğu zaman bir kale için dikey açarlar.
- *İzole piyonun* komşu dikeylerde kendi tarafından piyonu yoktur; taşlarla korunmak zorundadır ve önündeki kare rakip için bir üs olur.
- *Geri kalmış piyon* komşularının gerisinde kalmıştır ve güvenle ilerleyemez; önündeki kare çoğu zaman rakibin ileri karakolu olur.
- *Asılı piyonlar*, örneğin c4 ve d4’te, komşusuz yan yana duran iki piyondur. Hareketlidirler ve birçok kareyi kontrol ederler, ama biri ilerleyince delikler oluşur.
- *Geçer piyonun* önünde, ne kendi dikeyinde ne de komşu dikeylerde rakip piyon vardır. Geçer piyonlar sürülmelidir!

## İzole vezir piyonu {izole vezir piyonu; abluka}

@ e2e4 c7c6 d2d4 d7d5 e4d5 c6d5 c2c4 g8f6 b1c3 e7e6 g1f3 f8e7 c4d5 f6d5 f1d3 b8c6 e1g1 e8g8 | d4 d5 e5 | | Beyaz’ın izole bir vezir piyonu var. Beyaz saldırır; Siyah d5 karesini ablukaya alır.

Satranç stratejisinin en önemli yapılarından biri, Vezir Gambiti, Caro-Kann Savunması ya da Fransız Savunması gibi birçok açılıştan doğar. d4’teki beyaz piyonun komşusu yoktur. Bunun iki yüzü vardır.

Beyaz için: piyon, atlarının yerleştiği e5 ve c5 karelerini kontrol eder. Yarı açık c ve e dikeyleri onun kalelerine aittir. Beyaz’ın daha çok alanı ve genellikle şah kanadında saldırı şansları vardır. Çoğu zaman gerginliği, konumu doğru anda açan d4-d5 kırmasıyla çözer.

Siyah için: piyonun önündeki d5 karesine hiçbir beyaz piyon asla saldıramaz. Siyah oraya bir taş, en iyisi bir at yerleştirir; bu at piyonu *ablukaya alır*. Her taş değişiminde Beyaz’ın saldırı gücü azalır ve oyun sonunda izole piyon artık yalnızca bir zayıflıktır. Nimzowitsch bunu şöyle özetlemiştir: önce frenle, sonra ablukaya al, sonra yok et.

## Piyon zincirleri ve azınlık saldırısı {piyon zinciri; azınlık saldırısı; piyon çoğunluğu}

@s e2e4 e7e6 d2d4 d7d5 e4e5 c7c5 c2c3 b8c6 g1f3 d8b6 | d4 | | Fransız Savunması: Siyah, beyaz zincirin tabanı olan d4’e saldırır.
@s d2d4 d7d5 c2c4 e7e6 b1c3 g8f6 c1g5 f8e7 e2e3 e8g8 g1f3 b8d7 c4d5 e6d5 f1d3 c7c6 d1c2 f8e8 e1g1 d7f8 a1b1 | b2 b4 b5 | | Karlsbad yapısı: Beyaz b4 ve b5’i planlar.

*Piyon zinciri*, çapraz doğrultuda arka arkaya duran ve birbirini koruyan piyonlardan oluşur, örneğin d4 ve e5. Nimzowitsch bir zincire *tabanından*, yani en arkadaki piyondan saldırılması gerektiğini öğretti, çünkü taban düşerse bütün zincir tutunduğu yeri kaybeder. Bu yüzden Fransız Savunması’nda Siyah e5 piyonuna değil, …c5 ile d4 piyonuna saldırır.

Taraflardan birinin bir kanatta diğerinden daha çok piyonu varsa *piyon çoğunluğu* vardır. Sağlıklı bir çoğunluk bir geçer piyonu zorla yaratabilir; vezir kanadındaki bir çoğunluk oyun sonunda özellikle değerlidir, çünkü onun geçer piyonu şahlardan uzakta doğar.

Şaşırtıcı biçimde bazen *azınlıkla* saldırılır. Karlsbad yapısındaki *azınlık saldırısında* Beyaz, a ve b piyonlarını Siyah’ın a, b ve c piyonlarına karşı ilerletir. b4-b5’ten ve c6’daki değişimden sonra Siyah’ın elinde c6’da ya da d5’te zayıf bir piyon kalır; beyaz taşlar sonra onu kuşatır.

## Geçer piyonlar {geçer piyon; abluka; uzak geçer piyon}

Geçer piyon ne kadar ilerlemişse o kadar güçlüdür. *Korunan* geçer piyon kendi tarafından bir piyonla savunulur; *bağlantılı* geçer piyonlar birbirini korur ve birlikte durdurulmaları zordur. *Uzak* geçer piyon çatışmanın uzağında durur ve rakip şahı kendine çekerken sizin şahınız öbür kanatta temizlik yapar.

Geçer piyona karşı *abluka* işe yarar: bir taş onun önüne yerleşir ve onu durdurur. En iyi abluka taşı attır, çünkü piyonun önünde gücünden hiçbir şey kaybetmez ve oradan ileri sıçrar. Vezir ya da kalenin abluka taşı olması ise israftır.

## Zayıf kareler {zayıf kare; delik; renk kompleksi}

*Zayıf kare*, artık kendi tarafından bir piyonla korunamayan karedir. Kendi yarınızdaysa ona *delik* de denir: rakip bir taş oraya kalıcı olarak yerleşebilir. Delikler piyon hamlelerinden doğar ve piyonlar geri gitmediği için sonsuza dek kalır.

Bir fil eksikse çoğu zaman onun rengindeki bütün kareler zayıflar: zayıf bir *renk kompleksinden* söz edilir. Örneğin …g6’dan sonra kara kare filini değişen, rakip bir vezirin ya da atın içeri sızdığı f6 ve h6 delikleriyle yaşamak zorundadır.

## İyi ve kötü filler {kötü fil; fil çifti; zıt renkli filler}

Kendi piyonları kendi rengindeki karelere sabitlenmiş fil *kötüdür*: granite diş geçirmeye çalışır. Bu yüzden piyonlarınızı tercihen filinizin kontrol etmediği renge yerleştirin. İki fil birlikte, yani *fil çifti*, açık konumlarda çoğu zaman fil ve attan güçlüdür, çünkü birlikte iki renkteki kareleri de kontrol ederler.

*Zıt renkli fillerin* iki yüzü vardır. Oyun ortasında saldıranı kayırırlar, çünkü onun fili, rakip filin asla savunamayacağı karelere saldırır. Oyun sonunda ise iki piyon eksikle bile çoğu zaman beraberliğe götürürler, çünkü savunan, tek renkteki kareleri bir hisara çevirir.

## At karşısında fil {at karşısında fil}

Filin mi atın mı daha güçlü olduğu konuma bağlıdır. Fil, iki kanatta da piyonların olduğu açık konumları sever, çünkü tahtayı tek hamlede geçer. At kapalı konumları ve sağlam dayanak noktalarını sever; iki renkteki karelere de saldırabilir ve piyon zincirlerinin üzerinden atlar.

İleri karakoldaki iyi bir atın, kendi piyonlarının arkasında sıkışmış kötü bir file karşı durması, stratejik üstünlüğün klasik resmidir. Tersine, iki kanatta da piyonların olduğu bir oyun sonunda at karşısında fil çoğu zaman açıkça üstündür.

## Atlar ve ileri karakollar {ileri karakol}

@ r4rk1/pp3ppp/3p4/3N4/4P3/8/PPP2PPP/R4RK1 | d5 | | d5’teki at bir ileri karakolda duruyor: e4 piyonu onu koruyor ve hiçbir siyah piyon onu kovamaz.

Atlar sağlam dayanak noktalarına ihtiyaç duyar. *İleri karakol*, rakibin yarısında, sizin bir piyonunuzun koruduğu ve hiçbir rakip piyonun artık saldıramayacağı bir karedir. Bir at için ideal yerdir. Bir atı oraya getirmek için birçok hamle harcamak ve önceden aynı kareyi kontrol edebilecek bir rakip taşı değişmek çoğu zaman buna değer.

@ e2e4 c7c5 g1f3 b8c6 d2d4 c5d4 f3d4 g8f6 b1c3 e7e5 d4b5 d7d6 c1g5 a7a6 b5a3 b7b5 g5f6 g7f6 c3d5 | d5 | | Sveşnikov Varyantı’ndan: d5’teki at ve geri kalmış d6 piyonu oyunu belirler.

## Kaleler ve açık dikeyler {açık dikey; yarı açık dikey; yedinci yatay}

Kaleler açık dikeylere, yani piyonsuz dikeylere ihtiyaç duyar. *Yarı açık* bir dikeyde yalnızca rakip piyonlar vardır; kale orada bir piyona saldırır. Kaleler açık bir dikeyden çoğu zaman yedinci yataya girer; orada piyonlara saldırır ve rakip şahı son yatayda hapseder. Yedinci yataydaki iki kale, satranç argosundaki adıyla *domuzlar*, çoğu zaman oyunu belirler.

Açık dikey yoksa, genellikle bir piyon kırmasıyla bir tane yaratılır. Açık bir dikey iki tarafa da aitse, orada kalelerini ilk çiftleyen ya da giriş karelerini kontrol eden taraf onu ele geçirir.

## Profilaksi {profilaksi}

Nimzowitsch buna *profilaksi* adını verdi: rakibin planlarını, o bunları gerçekleştiremeden önlemek. Dünya şampiyonu Tigran Petrosyan bundan koca bir üslup çıkardı; Anatoli Karpov da bunun ustasıydı. Temel soru şudur: şimdi hamle sırası onda olsaydı rakibim ne yapardı? Çoğu zaman en iyi hamle, kendi planını sürdürmek yerine bu planı boşa çıkaran hamledir.

Küçük bir örnek h3 kaçış karesidir: hem koridor matını önler hem de rakip taşlara g4 karesini kapatır. Büyük bir örnek ise, rakibin aksi halde içeri dalacağı bir kareyi tutmak için uzun bir yol kat eden bir attır.

## En kötü taş {en kötü taş}

Ne bir saldırı ne de bir kombinasyon görünürken basit bir soru yardımcı olur: taşlarımdan hangisi en kötü yerde duruyor? Kendi piyonlarının arkasındaki bir fil, kenardaki bir at, henüz oyuna katılmamış bir kale. O taşı daha iyi bir kareye götürün; çoğu zaman sonraki hamlelerin planı da buradan çıkar.

Aynı soruyu rakibiniz için de sorun: onun hangi taşı zayıf ve o taşın iyileşmesini nasıl önlerim? Pek çok büyükusta oyunlarını göz alıcı fedalarla değil, taşlarını hamle hamle iyileştirerek, rakibin hiç iyi hamlesi kalmayana kadar kazanır.

## Taş değişimi ve plan {taş değişimi; plan; iki zayıflık ilkesi}

Materyali fazla olan taş değişmeli, ama piyon değişmemelidir: tahta ne kadar boşalırsa üstünlük o kadar açık biçimde ağır basar. Geride olan değişimden kaçınır ve karışıklık arar. Kötü taşlarınızı rakibin iyi taşlarıyla değişin ve onun zayıflıklarını savunan taşları değişin. Saldıran taşları elinizde tutun.

Her hamle bir plana hizmet etmelidir: bir zayıflık yaratıp ona saldırmak, bir dikey açmak, kendi taşlarınızı iyileştirmek. “En kötü taşım hangisi?” sorusu çoğu zaman en iyi hamleye götürür. Plan konumdan doğar: zayıflıklar nerede? Hangi karelere ihtiyacım var? Taşlarım nereye ait?

Tek bir zayıflık çoğu zaman savunulabilir. *İki zayıflık ilkesi* şöyle der: öbür kanatta ikinci bir zayıflık yaratan savunmayı aşırı yükler, çünkü rakip taşlar aynı anda iki yerde olamaz. Buna bağlı olarak, antrenör Mihail Şereşevski’nin oyun sonu stratejisi üzerine kitabıyla ünlenen bir ilke vardır: acele etmeyin! Üstün olan taraf, belirleyici darbeyi indirmeden önce konumunu sakin sakin iyileştirir ve rakibe karşı şans tanımaz.

> Nimzowitsch’e atfedilen bir söz şöyledir: tehdit, uygulanmasından daha güçlüdür. Tehdit rakibi bağlar; uygulanan tehdit onu serbest bırakır.

## Kalite fedası {kalite fedası}

Bir kaleyi bir fil ya da at karşılığında vermeye *kalite fedası* denir. Taktik açıdan bir saldırıyı açmak ya da şahı korumasız bırakmak için yapılır. Ama konumsal kalite fedası da vardır: kalite verilir, çünkü hafif taş bundan sonra kaleden daha güçlü olacaktır; örneğin saldırılamayan bir ileri karakoldaki at. Ya da rakibin piyon yapısı dağılır.

Bu sanatın ustalarından biri Tigran Petrosyan’dı. 1953’teki Zürih Adaylar Turnuvası’nda Samuel Reshevsky’ye karşı 25…Ke6 ile kaliteyi teklif etti; amacı atını d5’e getirip beyazın merkez piyonlarını abluka altına almaktı. O zamandan beri bu hamle, bir saldırı değil daha iyi bir konum getiren fedanın örneği sayılır.

## Oyun ortasından oyun sonuna {sadeleştirme}

Birçok oyun oyun sonuna geçişte belirlenir. Değişmeden önce ortaya çıkacak oyun sonunu gözünüzün önüne getirin: şah etkin mi? Uzak bir geçer piyon var mı? Fil iyi mi, kötü mü? Bir piyon fazlası, piyon oyun sonunu neredeyse her zaman kazandırır; kale oyun sonunu çoğu zaman kazandırmaz, zıt renkli fillerle oynanan bir oyun sonunu ise nadiren kazandırır.

Üstün olan, kesin olarak bildiği bir oyun sonuna doğru sadeleştirir. Bu yüzden oyun sonu çalışmak, saldırmayı seven oyuncular için bile karşılığını verir: hangi oyun sonlarının kazanıldığını bilen, oyun ortasında hangi değişimleri hedefleyeceğini de bilir. Daha fazlası *Oyun Sonu Rehberi*’nde.
`,
};
