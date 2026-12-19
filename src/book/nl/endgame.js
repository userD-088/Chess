export default {
  title: 'Het eindspel-abc',
  subtitle: 'Basismatten · Pionnen · Torens',
  short: 'Eindspel',
  preface: `
# Voorwoord

Het eindspel laat zien wat een voordeel waard is. Dit abc legt de stellingen en regels uit die elke schaker zou moeten kennen: hoe je met een dame of een toren matzet, wanneer een pion op eigen kracht kan promoveren, waar het bij de oppositie om draait en hoe je toreneindspelen wint of remise houdt. Daarna volgen de eindspelen met lichte stukken, dame tegen toren, vestingen waarin de zwakkere partij zich redt, en beroemde studies, de kunstwerken van het eindspel.

Onder sommige diagrammen vind je *Speel de stelling uit tegen de computer*. Daarmee komt de stelling op het bord, en je speelt haar uit tegen de sterkste computertegenstander, die zich taai verdedigt en precies aanvalt. Deze oefenpartijen tellen niet mee in je statistieken.
`,
  text: `
# De koning in het eindspel {eindspel}

Zodra de dames en de meeste stukken geruild zijn, begint het eindspel. Nu gelden andere wetten dan in het middenspel:

- De koning wordt een vechtend stuk. Breng hem naar het centrum en naar de pionnen.
- Vrijpionnen moeten lopen: een pion die door geen vijandelijke pion meer kan worden tegengehouden, is vaak evenveel waard als een stuk.
- Wie materiaal voor staat, ruilt stukken, geen pionnen; wie achter staat, ruilt pionnen.
- Pat is de laatste redding van de zwakkere partij. Wie aan het winnen is, houdt de vluchtvelden van de vijandelijke koning in de gaten.
- Haast je niet: in het eindspel loopt er weinig weg. Wie voordeel heeft, verbetert eerst koning en stukken voordat hij de beslissing zoekt.

Eén idee keert in het eindspel steeds terug: *zugzwang*. Zo heet een stelling waarin de partij aan zet liever helemaal niet zou zetten, omdat elke zet haar stelling verslechtert. In het middenspel is zugzwang zeldzaam; in eindspelen met weinig stukken beslist het hele partijen.

# De basismatten {basismatten}

Koning en dame of koning en toren zetten een eenzame koning altijd mat, maar alleen aan de rand van het bord. De kunst is hem daarheen te drijven.

## Mat met de dame {mat met de dame}

@ 8/8/8/4k3/8/8/8/3QK3 w - - 0 1 | | | Wit aan zet geeft mat in hoogstens tien zetten.

De dame sluit de koning in: ze staat een paardensprong van hem af en volgt hem, zodat zijn kooi met elke zet kleiner wordt. Staat hij aan de rand, dan komt je eigen koning dichterbij tot de dame mat kan geven, gedekt door de koning of op de randrij.

! play

@s 4k3/4Q3/4K3/8/8/8/8/8 | | | Mat aan de rand.
@s k7/8/1Q6/8/8/8/8/K7 | | | Let op: met Zwart aan zet is het pat.

Als de koning nog maar één of twee velden heeft, dreigt pat. Laat hem altijd een zet tot je eigen koning er is.

## Mat met de toren {mat met de toren}

@ 8/8/8/4k3/8/8/8/R3K3 w - - 0 1 | | | Wit aan zet: de toren snijdt af, de koning duwt.

De toren alleen kan de koning alleen afsnijden, niet terugdringen; dat doet je eigen koning. Die gaat tegenover de vijandelijke koning staan met één veld ertussen, en de toren geeft schaak: de koning moet een rij terug. Is er op dat moment geen zet, dan doet de toren een wachtzet. Aan de rand is het schaak op de randrij mat. Bij precies spel volstaan hoogstens 16 zetten.

! play

@ R3k3/8/4K3/8/8/8/8/8 | | | Torenmat: de toren beheerst de achtste rij, de koning de vluchtvelden.

## Twee lopers {loperpaar; twee paarden}

@ 7k/8/4BBK1/8/8/8/8/8 | | | Mat met twee lopers.

Twee lopers geven samen met de koning ook mat: naast elkaar vormen ze een muur die de vijandelijke koning niet kan passeren, en met elke zet schuiven ze die muur een stukje verder op. Het mat lukt alleen in een hoek en duurt bij precies spel hoogstens 19 zetten.

Twee paarden alleen kunnen daarentegen geen mat afdwingen: de verdedigende koning ontsnapt altijd, of hij staat pat. Merkwaardig genoeg verandert dat als de verdediger nog een pion heeft, want dan heeft hij zetten en kan hij niet meer pat gezet worden. De Russische studiecomponist Aleksej Troitski onderzocht aan het begin van de twintigste eeuw hoe ver die pion mag zijn opgerukt; zijn grens heet de *Troitski-lijn*.

## Loper en paard {loper en paard; W-manoeuvre}

@ 8/8/8/4k3/8/8/8/2B1KN2 w - - 0 1 | | | Wit aan zet wint, maar alleen in een hoek van de witte velden. Het kan tot 33 zetten duren.

Het moeilijkste basismat: koning, loper en paard zetten alleen mat in een hoek van de kleur die de loper beheerst. Eerst wordt de koning naar de rand gedreven. Vlucht hij in de verkeerde hoek, dan moet hij langs de rand naar de goede worden gedreven. Daarvoor bestaat een zettenreeks waarin het paard een W op het bord tekent: de *W-manoeuvre*.

Wie dit eindspel eenmaal tegen een goede verdediger heeft gewonnen, begrijpt hoe koning, loper en paard moeten samenwerken. In de toernooipraktijk komt het zelden voor, en toch hebben zelfs grootmeesters het verknoeid. De vijftigzettenregel is hier een echte tegenstander.

! play

# Pionneneindspelen {pionneneindspel}

Als er alleen koningen en pionnen over zijn, beslist vaak één tempo. Pionneneindspelen zijn preciezer te berekenen dan elke andere fase van de partij, en wie ze beheerst, weet bij elke vereenvoudiging of die wint. Eén pion meer is hier bijna altijd genoeg.

## De regel van het vierkant {regel van het vierkant; vrijpion}

@ 8/8/8/5k2/P7/8/8/7K w - - 0 1 | a4 e4 e8 a8 | a4a8 | Wit aan zet: de koning staat buiten het vierkant, de pion promoveert.

Kan een koning een vrijpion nog inhalen? Stel je een vierkant voor waarvan één zijde loopt van de pion tot zijn promotieveld. Kan de koning met zijn zet in dat vierkant stappen, dan haalt hij de pion in; anders loopt de pion door. Is de partij met de pion aan zet, dan moet de koning er al in staan. Een pion op zijn beginrij telt vanwege de dubbele stap alsof hij een veld verder stond.

In het diagram loopt het vierkant van a4 tot e8. Met Zwart aan zet zou de koning er met Ke5 in stappen; met Wit aan zet is het daarvoor te laat.

! play

## De oppositie {oppositie; sleutelveld; verre oppositie}

@ 4k3/8/4K3/4P3/8/8/8/8 w - - 0 1 | d6 f6 | | Wit aan zet wint met Kd6 of Kf6.

Staan de koningen op een lijn tegenover elkaar met één veld ertussen, dan heeft degene die *niet* aan zet is de *oppositie*: de ander moet opzij gaan en ruimte maken.

Bij koning en pion tegen koning wint de partij wier koning vóór de pion komt. De beslissende velden, de *sleutelvelden*, liggen twee rijen vóór de pion; staat de pion op de vijfde of zesde rij, dan tellen ook de velden direct ervoor. Bereikt de koning er een, dan is de partij gewonnen. In het diagram staat hij al op zo’n veld: na 1.Kd6 Kd8 2.e6 Ke8 3.e7 Kf7 4.Kd7 promoveert de pion.

! play

Staan de koningen op een lijn met drie of vijf velden ertussen, dan spreekt men van *verre oppositie*. Ook die is van de partij die niet aan zet is, en wie haar heeft, kan haar met elke stap omzetten in een nauwe oppositie. Er bestaat ook diagonale oppositie. Alle vormen hebben gemeen: de afstand is oneven, en de ander moet zetten.

## Zugzwang en driehoeksmanoeuvre {zugzwang; driehoeksmanoeuvre; wederzijdse zugzwang}

In sommige stellingen verliest wie aan zet is, welke partij dat ook is: een *wederzijdse zugzwang*. Wie de keus heeft, probeert dan de zet aan de tegenstander door te geven. Een pion die nog een veld kan opschuiven, is daarvoor een waardevol *reservetempo*.

Zijn er geen pionzetten meer, dan helpt vaak de *driehoeksmanoeuvre*: je koning loopt in drie zetten een driehoek en staat weer op hetzelfde veld, terwijl de vijandelijke koning, die minder velden heeft, voor dezelfde terugkeer maar twee zetten nodig heeft of helemaal niet opzij kan. Na de driehoek is dezelfde stelling ontstaan, maar met de tegenstander aan zet.

## De verre vrijpion {verre vrijpion}

@ 8/6pp/8/4k3/P7/4K3/6PP/8 w - - 0 1 | a4 | | Wit heeft een verre vrijpion en wint.

Een vrijpion ver van de andere pionnen beslist een pionneneindspel meestal. De vijandelijke koning moet hem tegenhouden en verwijdert zich daarbij van zijn eigen pionnen. Intussen marcheert de koning van de sterkere partij naar de andere vleugel en ruimt daar op. Vaak offert men de verre vrijpion zelfs alleen om de vijandelijke koning weg te lokken.

In het diagram speelt Wit de a-pion op. De zwarte koning haalt hem in, maar staat dan in de hoek, terwijl de witte koning de pionnen op g7 en h7 slaat en zelf een pion laat promoveren.

! play

## De doorbraak {doorbraak}

@ 7k/ppp5/8/PPP5/8/8/8/7K w - - 0 1 | | b5b6 | Wit aan zet breekt door: 1.b6!

Drie pionnen tegen drie op naburige lijnen, en beide koningen ver weg: de partij wier pionnen al de vijfde rij hebben bereikt, wint met een *doorbraak*. Na 1.b6! slaat Zwart met een van de twee pionnen. Op 1…axb6 volgt 2.c6! bxc6 3.a6, op 1…cxb6 2.a6! bxa6 3.c6, en in beide gevallen bereikt een witte pion het promotieveld voordat de zwarte koning er is.

! play

## De randpion {randpion}

@ k7/8/K7/P7/8/8/8/8 | | | Remise: de zwarte koning verlaat de hoek niet.

Met een pion op de a- of h-lijn helpen deze regels niet meer: bereikt de verdedigende koning de hoek vóór de pion, dan kan hij er niet uit verdreven worden zonder pat te staan. Het eindspel is remise. Het is zelfs genoeg als de verdedigende koning de velden vóór de pion beheerst, bijvoorbeeld op c7 of c8 tegen een pion op a5.

## De gedekte vrijpion {gedekte vrijpion}

Een vrijpion die door een eigen pion wordt gedekt, heet een *gedekte vrijpion*. In een pionneneindspel is hij goud waard: de vijandelijke koning kan hem niet slaan, want het veld is gedekt, en toch mag hij er nooit ver vandaan gaan, anders loopt de pion door. De koning zit eraan vast als aan een ketting.

Je eigen koning heeft intussen de handen vrij. Hij loopt naar de andere vleugel en slaat daar de pionnen, terwijl de vijandelijke koning alleen kan toekijken. Daarom is een gedekte vrijpion vaak meer waard dan een pion meer elders. Wie er een tegen zich heeft, moet de dekkende pion aanvallen of zelf een vrijpion maken voordat de vijandelijke koning bij zijn pionnen aankomt.

## Wegdrukken {wegdrukken}

In een race kunnen de koningen elkaar de weg versperren. Een koning die zich in de weg van de vijandelijke koning opstelt, zodat die een omweg moet maken, *drukt hem weg*. Omdat een omweg zetten kost, beslist wegdrukken vaak pionneneindspelen: de verdedigende koning komt een zet te laat.

Hetzelfde idee werkt in toreneindspelen, waar de toren de vijandelijke koning met een schaak naar de verkeerde kant drijft, en in races tussen twee vrijpionnen. De weg van een koning over het bord is daarbij vaak verrassend beweeglijk: de studie van Réti die nu volgt, laat zien hoe een koning langs een diagonaal twee doelen tegelijk kan nastreven zonder tijd te verliezen.

## De studie van Réti {studie van Réti; studie}

@ 7K/8/k1P5/7p/8/8/8/8 w - - 0 1 | | h8g7 | Wit aan zet houdt remise, hoewel hij de zwarte pion niet kan inhalen.

In 1921 publiceerde Richard Réti een studie die op een goocheltruc lijkt. De witte koning staat ver buiten het vierkant van de pion op h5, en de zwarte koning bewaakt de witte pion. Maar de koning loopt diagonaal, en op de diagonaal streeft hij twee doelen tegelijk na: 1.Kg7! h4 2.Kf6 Kb6 3.Ke5! Nu haalt hij ofwel de h-pion in, ofwel steunt hij zijn eigen pion: 3…h3 4.Kd6 h2 5.c7 h1D 6.c8D met remise, en op 3…Kxc6 volgt 4.Kf4, en de koning staat in het vierkant.

De les van de studie: een koning op de diagonaal komt even snel vooruit als in een rechte lijn, en onderweg kan hij in twee richtingen dreigingen maken. Hier speel je met Wit en moet je de remise vinden.

! play

## Kleine quiz

Vier pionneneindspelen waarin precies één zet het doel bereikt.

? 8/8/8/4k3/8/3K4/4P3/8 w - - 0 1 | d3e3 | Wit aan zet wint.
? 8/8/8/7k/8/1P6/8/7K w - - 0 1 | b3b4 | Wit aan zet wint.

? 7k/ppp5/8/PPP5/8/8/8/7K w - - 0 1 | b5b6 | Wit aan zet wint.
? 7K/8/k1P5/7p/8/8/8/8 w - - 0 1 | h8g7 | Wit aan zet houdt remise.

# Lichtstukeindspelen {lichtstukeindspel}

In eindspelen met lopers en paarden telt de pionnenstructuur het zwaarst: zij beslist welk stuk sterk is en welk zwak. De koning is hier nog belangrijker dan in toreneindspelen, want de lichte stukken alleen kunnen een actieve koning nauwelijks tegenhouden.

## Loper tegen paard {loper tegen paard}

Met pionnen op beide vleugels is de loper meestal sterker dan het paard: hij wisselt in één zet van de ene vleugel naar de andere, terwijl het paard daar drie of vier zetten voor nodig heeft. Een vrijpion aan de rand is voor het paard bijzonder onaangenaam, want daar heeft het weinig velden van waaruit het hem kan tegenhouden.

Staan alle pionnen op één vleugel of is de stelling gesloten, dan wordt het paard gelijkwaardig of zelfs sterker, vooral tegen een slechte loper wiens eigen pionnen op zijn kleur vastliggen. Wie de loper heeft, zet zijn pionnen daarom op de andere kleur, en wie het paard heeft, probeert de vijandelijke pionnen op de kleur van de loper vast te leggen.

## Ongelijke lopers {ongelijke lopers}

Heeft elke partij nog maar één loper en lopen die over verschillende kleuren, dan is het eindspel vaak remise, zelfs met twee pionnen minder. De verdediger zet koning en loper op de velden vóór de pionnen die zijn loper beheerst, en geen vijandelijk stuk komt erlangs. De sterkere partij heeft vooral winstkansen met twee vrijpionnen ver uit elkaar: dan kan één loper ze niet allebei tegenhouden en kan de koning niet overal tegelijk zijn.

## Gelijke lopers {gelijke lopers}

Lopen beide lopers over dezelfde kleur, dan vechten ze om dezelfde velden, en een pion meer wint veel vaker dan met ongelijke lopers. Een loper valt de vijandelijke pionnen aan die op zijn kleur staan; daarom zet je je eigen pionnen op de andere kleur, waar de vijandelijke loper ze niet kan bereiken.

Met loper en pion tegen loper houdt de verdediger meestal remise als zijn koning voor de pion staat op een veld dat de vijandelijke loper niet kan aanvallen: daar is hij niet te verdrijven. Staat de koning niet voor de pion, dan probeert de aanvaller de vijandelijke loper weg te drukken van de diagonaal waarop die de pion tegenhoudt, vaak door hem de eigen loper in de weg te zetten.

## Paardeneindspelen {paardeneindspel}

Michail Botvinnik zei dat paardeneindspelen eigenlijk pionneneindspelen zijn. Wat hij bedoelde: net als in pionneneindspelen beslissen de stand van de koning, het tempo en de vrijpionnen, en een pion meer wint meestal. Een paard heeft veel zetten nodig om van vleugel te wisselen, en tegen een ver opgerukte vrijpion is het vaak machteloos. Daar staat tegenover dat paarden verrassende vorken toelaten die geen andere combinatie van stukken biedt.

## Paard tegen pionnen {paard tegen pion}

Een paard houdt een eenzame vrijpion tegen als het op tijd een veld voor de pion bereikt; staat het eenmaal voor de pion, dan is het moeilijk te verdrijven. Het meeste moeite heeft het met een randpion: aan de rand heeft het weinig velden, en een pion op de zevende rij die door zijn koning wordt gesteund, is vaak niet meer te houden.

Tegen twee verbonden vrijpionnen is een paard alleen meestal machteloos, tegen twee ver uit elkaar liggende nog meer. Dan moet de koning helpen. Omgekeerd geldt: speel je tegen een paard, maak dan vrijpionnen op beide vleugels of aan de rand, waar het paard het traagst is. Het heeft veel zetten nodig om van de ene vleugel naar de andere te komen, en in het eindspel zijn het juist die zetten die het mist.

# Toreneindspelen {toreneindspel}

Toreneindspelen zijn de meest voorkomende eindspelen van allemaal; ongeveer elke tweede partij die een eindspel bereikt, komt in een toreneindspel terecht. Een grap die aan Savielly Tartakower wordt toegeschreven, zegt dat alle toreneindspelen remise zijn. Zo is het niet helemaal, maar een pion meer is hier vaak niet genoeg. Twee stellingen moet je kennen: een om te winnen, de andere om remise te houden.

## De stelling van Lucena {stelling van Lucena; brug bouwen}

@ 1K1k4/1P6/8/8/8/8/r7/2R5 w - - 0 1 | | | Wit aan zet wint door een brug te bouwen.

De witte koning staat vóór zijn pion op de zevende rij, zijn toren snijdt de zwarte koning af, en de zwarte toren houdt de witte koning met schaakjes vast. Wit wint door een *brug te bouwen*: 1.Td1+ Ke7 2.Td4! De toren gaat naar de vierde rij. Nu stapt de koning naar buiten, en tegen de schaakjes van opzij schuift de toren ertussen: 2…Ta1 3.Kc7 Tc1+ 4.Kb6 Tb1+ 5.Kc6 Tc1+ 6.Kb5 Tb1+ 7.Tb4.

! play

## De stelling van Philidor {stelling van Philidor}

@ 3k4/8/r7/3PK3/8/8/8/7R b - - 0 1 | | | Zwart aan zet houdt remise.

De verdedigende koning staat vóór de pion, zijn toren op de derde rij, gezien vanaf zijn kant. Daar houdt de toren de witte koning buiten: zolang de pion niet oprukt, wacht hij op deze rij. Gaat de pion naar de zesde rij, dan gaat de toren meteen helemaal terug en geeft schaak na schaak, want nu kan de witte koning zich nergens meer voor de schaakjes verschuilen. Hier speel je met Zwart.

! play

## De afgesneden koning {afgesneden koning}

Kan de verdedigende koning niet vóór de pion komen, dan hangt alles af van hoe ver hij is afgesneden. Staat de vijandelijke toren op een lijn tussen hem en de pion, dan komt een koning die één lijn is afgesneden meestal nog op tijd. Is hij twee lijnen of meer afgesneden, dan wint een pion die al op de vierde rij staat in de regel: de witte koning begeleidt hem naar voren, en aan het eind ontstaat de stelling van Lucena.

Afsnijden langs een rij is net zo belangrijk. Staat de verdedigende koning op de vijfde rij en de pion nog op de tweede, dan kan een toren op de vierde rij de koning lang van de pion weghouden.

## De korte en de lange kant {korte kant; lange kant}

Een pion verdeelt het bord in een korte en een lange kant. Een pion op de e-lijn heeft bijvoorbeeld drie lijnen ruimte naar de h-lijn en vier naar de a-lijn. De verdedigende koning hoort op de korte kant, de toren van de verdediger op de lange kant: alleen van grote afstand kan hij van opzij schaak geven zonder dat de vijandelijke koning hem aanvalt. Als vuistregel moeten er minstens drie lijnen tussen toren en pion liggen.

## Torens horen achter vrijpionnen {regel van Tarrasch}

Een toren achter een vrijpion wordt met elke stap van de pion sterker, een toren ervoor steeds zwakker. Dat geldt zowel voor je eigen vrijpionnen als voor die van de tegenstander; naar de leraar Siegbert Tarrasch heet dit de *regel van Tarrasch*. Bovendien: een actieve toren die aanvalt en schaak geeft, is in het eindspel vaak een pion waard. Een passieve toren die alleen een pion verdedigt, verliest daarentegen vaak de hele partij.

## De toren op de zevende rij {zevende rij}

Een toren die de zevende rij binnendringt, is een van de sterkste wapens in het eindspel. Daar staan de vijandelijke pionnen die nog niet hebben gezet, en hij valt ze van opzij aan, waar ze elkaar alleen onderling kunnen dekken. Tegelijk sluit hij de vijandelijke koning op de onderste rij op. Twee torens op de zevende rij zijn vaak beslissend: ze slaan de pionnen een voor een, dwingen eeuwig schaak af of zetten de opgesloten koning mat.

Daarom loont het vaak om een pion te geven als de toren daarvoor op de zevende rij komt. De verdediger probeert omgekeerd de zevende rij met zijn toren of koning af te dekken voordat de tegenstander daar aankomt.

## Toren tegen pion {toren tegen pion}

Een toren wint bijna altijd van een eenzame pion als de eigen koning op tijd komt. Lastig wordt het als de pion al ver is opgerukt en zijn koning hem begeleidt, terwijl je eigen koning ver weg staat. Dan telt elk tempo. Een handige truc is het wegduwen met de schouder: de toren geeft schaak en dwingt de vijandelijke koning opzij te gaan, weg van het veld waar je eigen koning heen wil.

## Een pion meer {pion meer}

Met vier pionnen tegen drie op dezelfde vleugel is een toreneindspel meestal remise als de verdediger precies speelt. Drie tegen twee op één vleugel is ook vaak te houden. De kansen zijn veel beter als de extra pion een vrijpion op de andere vleugel is. Dan bindt hij de vijandelijke toren, en je eigen koning dringt de stelling binnen.

Staat de vrijpion aan de rand en je eigen toren ervoor, zeg de pion op a6 en de toren op a8, dan verdedigt de tegenstander zich met zijn toren van opzij, vanaf de zesde rij achter de pion. Deze verdediging is genoemd naar de Tsjechische studiecomponist Josef Vančura, die haar in 1924 beschreef.

## Twee verbonden vrijpionnen tegen een toren {verbonden vrijpionnen}

Twee verbonden vrijpionnen kunnen het tegen een toren opnemen als ze ver genoeg zijn opgerukt en de vijandelijke koning ver weg staat. Een vuistregel: twee verbonden vrijpionnen op de zesde rij winnen op eigen kracht van een toren, want zodra een van beide de zevende rij betreedt, kan de toren hem alleen nog tegenhouden door zichzelf op te offeren.

Verder naar achteren wint meestal de toren: hij valt de pionnen van achteren of van opzij aan en dwingt ze om één voor één op te rukken, tot zijn koning te hulp komt. Staat de koning voor de pionnen, dan houdt de verdediger het vaak zelfs tegen pionnen op de vijfde rij. Zoals zo vaak in het eindspel beslist de stand van de koningen.

# Dame en toren tegen minder {dame tegen pion; dame tegen toren}

Sommige eindspelen met groot materieel voordeel zijn moeilijker dan ze lijken.

## Dame tegen pion {dame tegen pion}

@s 6Q1/6K1/8/8/8/8/3pk3/8 w - - 0 1 | | | Tegen de d-pion wint de dame.
@s 6Q1/6K1/8/8/8/8/1kp5/8 w - - 0 1 | | | Tegen de c-pion op de zevende rij is het maar remise.

Staat een pion, begeleid door zijn koning, op de voorlaatste rij, dan wint de dame tegen een centrum- of paardpion: met schaakjes en penningen dwingt ze de koning vóór de pion te gaan staan, en telkens wint je eigen koning een zet om dichterbij te komen. Tegen een loper- of randpion werkt dat niet, omdat de verdedigende koning de hoek in gaat, waar het slaan van de pion hem pat zet. Staat je eigen koning dichtbij genoeg, dan win je ook daar.

## Dame tegen toren {dame tegen toren}

De dame wint van de toren, maar het is een van de moeilijkste opgaven van het eindspel. De toren blijft dicht bij zijn koning, en de dame moet ze met schaakjes en dubbele aanvallen uit elkaar drijven. Philidor liet al in 1777 de stelling zien waar alles op uitloopt: de verdedigende koning aan de rand, de toren ervoor, en de dame dwingt de toren met een wachtzet zich van zijn koning los te maken.

## Toren tegen een licht stuk {toren tegen loper; toren tegen paard}

Een toren tegen een eenzame loper of een eenzaam paard is meestal remise. Tegen de loper vlucht de koning naar de hoek waarvan de loper de kleur niet beheerst: in de andere hoek dreigt mat. Tegen het paard blijft de koning zo mogelijk in het centrum, en het paard houdt zich dicht bij hem; aan de rand of in de hoek wordt het paard makkelijk gevangen.

# Dame-eindspelen {dame-eindspel}

Blijven alleen de dames en een paar pionnen over, dan draait alles om twee dingen: vrijpionnen en de veiligheid van de koningen. De dame is zo beweeglijk dat ze bijna overal kan ingrijpen; één ver opgerukte vrijpion bindt de vijandelijke dame al. Belangrijker dan een pion meer is vaak wiens vrijpion verder staat en wiens koning beter beschut is.

## Eeuwig schaak {eeuwig schaak}

Het sterkste wapen van de verdediger in een dame-eindspel is *eeuwig schaak*: de dame geeft schaak na schaak, en de vijandelijke koning vindt geen schuilplaats. Kan hij niet aan de schaakjes ontsnappen, dan eindigt de partij in remise, want vroeg of laat herhaalt de stelling zich. Wie voorstaat, zorgt daarom eerst voor zijn koning. Een paar eigen pionnen waarachter hij kan schuilen, zijn in een dame-eindspel meer waard dan een pion meer op het bord.

## Dame en pion tegen dame {kruisschaak}

Met dame en pion tegen dame beslist de stand van de verdedigende koning. Staat hij voor de pion, dan wordt het meestal remise. Staat hij ver weg, dan heeft de sterkere partij goede winstkansen, maar de weg is lang: bij elke stap van de pion moet de koning aan de schaakjes ontsnappen. Daarbij helpt het *kruisschaak*: een schaak wordt gepareerd doordat de eigen dame ertussen gaat en daarbij zelf schaak geeft. Dan moet de vijandelijke dame ruilen of ophouden met schaakgeven.

Verrassend genoeg zoekt de koning vaak geen beschutting bij zijn eigen pion, maar in de buurt van de vijandelijke koning. Daar kan de vijandelijke dame nauwelijks nog schaak geven zonder een kruisschaak toe te laten.

# Kleine vestingen {vesting}

Soms houdt de zwakkere partij ondanks minder materiaal remise, omdat de tegenstander niet meer in haar stelling kan binnendringen. Dat heet een *vesting*.

## De verkeerde loper {verkeerde loper}

@ 7k/8/8/7P/2B5/8/8/6K1 | h8 | | De loper beheerst het promotieveld h8 niet: remise.

Met loper en randpion win je alleen als de loper het promotieveld beheerst. Heeft hij de andere kleur, dan graaft de vijandelijke koning zich in de hoek in, en het is remise, zelfs met meerdere pionnen op dezelfde randlijn.

## Niet genoeg om mat te zetten {onvoldoende materiaal}

Koning en paard of koning en loper kunnen niet matzetten, en twee paarden kunnen het mat ook niet afdwingen. Wie naar zo’n eindspel afruilt, redt de remise. Kan geen van beide partijen nog matzetten, dan beëindigt Marble Chess de partij vanzelf.

# Studies {studie}

Een *studie* is een gecomponeerde stelling waarin een partij op een verrassende, unieke manier wint of remise houdt. Studies zijn de kunstvorm van het eindspel: ze tonen ideeën in zuivere vorm, en wie ze oplost, traint het rekenen beter dan met welke andere oefening ook.

## De stelling van Saavedra {stelling van Saavedra; minorpromotie}

@ 8/8/1KP5/3r4/8/8/8/k7 w - - 0 1 | | c6c7 | Wit aan zet wint.

De beroemdste studie uit de schaakgeschiedenis ontstond in 1895 in Glasgow. Georges Barbier had de stelling als remise gepubliceerd, maar de Spaanse priester Fernando Saavedra vond de winst: 1.c7 Td6+ 2.Kb5 Td5+ 3.Kb4 Td4+ 4.Kb3 Td3+ 5.Kc2. Nu lijkt de pion te promoveren, maar 5…Td4! zet een val: na 6.c8D? Tc4+! 7.Dxc4 staat Zwart pat.

Dus promoveert Wit tot toren: 6.c8T!! Nu dreigt 7.Ta8 mat, Zwart moet 6…Ta4 spelen, en na 7.Kb3! dreigen zowel mat op c1 als het slaan van de toren. Zo’n *minorpromotie* tot een zwakker stuk komt in partijen zelden voor; in studies is het een geliefd motief.

! play
`,
};
