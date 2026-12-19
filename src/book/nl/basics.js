export default {
  title: 'De basis van het schaken',
  subtitle: 'Bord · Stukken · Regels · Notatie',
  short: 'Basis',
  preface: `
# Voorwoord

Dit boek legt het schaken vanaf het begin uit: het bord en de stukken, de bijzondere zetten, schaak, mat en remise, de notatie en hoe je je aan het bord gedraagt op een toernooi. Wil je snel een regel opzoeken, pak dan het spelregelboekje dat ernaast staat; wil je meer leren, pak dan *Tactiek en strategie*.

Om een bladzijde om te slaan klik je op de rechter- of linkerbladzijde of gebruik je de pijltjestoetsen. Met het muiswiel haal je het boek dichterbij en zet je het weer terug. Een klik op een regel in de inhoud of het register opent die bladzijde; Home brengt je naar de inhoud, End naar het register. Het rode lint onthoudt waar je was.
`,
  text: `
# Het spel

Schaken is een spel voor twee spelers die om de beurt zetten. Geluk speelt geen rol: wie beter plant en nauwkeuriger rekent, wint. Juist daarom fascineert het mensen al ruim duizend jaar.

## Bord en velden {schaakbord; veld; lijn; rij; diagonaal}

Er wordt gespeeld op een bord van 64 velden, afwisselend licht en donker. Het wordt zo neergelegd dat elke speler in de dichtstbijzijnde rechterhoek een licht veld heeft. Vandaar de regel “wit rechts”.

De verticale rijen velden heten *lijnen* en worden aangeduid met de letters a tot en met h; de horizontale heten *rijen* en worden genummerd van 1 tot 8, geteld vanaf de kant van wit. Zo heeft elk veld een eigen naam: e4 ligt op de e-lijn en de vierde rij. Schuine rijen velden van dezelfde kleur heten *diagonalen*.

## De beginstelling {beginstelling}

@ rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR | | | De beginstelling. Rechtsonder ligt een licht veld.

Aan het begin staan de witte stukken op de eerste rij, met de acht witte pionnen ervoor op de tweede. Zwart stelt zich in spiegelbeeld op op de achtste en de zevende rij. Van buiten naar binnen staan toren, paard en loper, met dame en koning in het midden. De dame staat op haar eigen kleur: de witte dame op het lichte veld d1, de zwarte dame op het donkere veld d8.

## Het doel {doel van het spel; slaan}

Wit begint, daarna zetten de spelers om de beurt, telkens precies één zet. Geen stuk mag naar een veld gaan waar een stuk van de eigen partij staat. Gaat het naar een veld met een vijandelijk stuk, dan wordt dat stuk *geslagen* en van het bord genomen.

Het doel is de vijandelijke koning mat te zetten: hem zo aan te vallen dat hij op geen enkele manier meer aan de aanval kan ontsnappen. De koning zelf wordt nooit geslagen, want de partij is daarvoor al afgelopen. Een partij kan ook beslist worden door opgave of door tijdsoverschrijding, of onbeslist eindigen, in *remise*.

# De stukken {gang van de stukken}

Elk stuk heeft zijn eigen manier van gaan. Behalve het paard kan geen enkel stuk over andere heen springen: zijn weg eindigt vóór een stuk van de eigen partij of op een vijandelijk stuk, dat het slaat.

## De koning {koning}

@ 8/8/8/8/3K4/8/8/8 | c5 d5 e5 c4 e4 c3 d3 e3 | | De koning op d4 bereikt acht velden.

De koning gaat één veld in elke richting. Maar hij mag nooit naar een veld gaan dat door een vijandelijk stuk wordt aangevallen, want hij mag zichzelf niet schaak zetten. Daarom kunnen de twee koningen ook nooit naast elkaar staan. Eén keer per partij mag hij samen met een toren rokeren; hoe dat gaat, legt het volgende hoofdstuk uit.

## De dame {dame}

@ 8/8/8/8/3Q4/8/8/8 | a4 b4 c4 e4 f4 g4 h4 d1 d2 d3 d5 d6 d7 d8 a1 b2 c3 e5 f6 g7 h8 a7 b6 c5 e3 f2 g1 | | De dame op d4 beheerst 27 velden.

De dame is het sterkste stuk. Ze gaat in een rechte lijn (horizontaal, verticaal of schuin) zo ver als ze wil, zolang de weg vrij is. Juist omdat ze zoveel kan, moet ze niet te vroeg uitkomen: anders jagen kleinere stukken haar op en winnen ze tijd.

## De toren {toren}

@ 8/8/8/8/3R4/8/8/8 | a4 b4 c4 e4 f4 g4 h4 d1 d2 d3 d5 d6 d7 d8 | | De toren op d4 bereikt 14 velden.

De toren gaat horizontaal of verticaal zo ver als hij wil. Zijn volle kracht toont hij op open lijnen en op de zevende rij; in het eindspel is hij vaak het belangrijkste stuk.

## De loper {loper}

@ 8/8/8/8/3B4/8/8/8 | a1 b2 c3 e5 f6 g7 h8 a7 b6 c5 e3 f2 g1 | | De loper op d4 bereikt 13 velden, allemaal van dezelfde kleur.

De loper gaat schuin zo ver als hij wil. Daarom blijft hij altijd op de kleur waarop hij begint: elke speler heeft een witveldige en een zwartveldige loper.

## Het paard {paard}

@ 8/8/8/8/3N4/8/8/8 | c6 e6 f5 f3 e2 c2 b3 b5 | | Het paard op d4 bereikt acht velden.

Het paard gaat in de vorm van een L: twee velden recht vooruit en één opzij. Het is het enige stuk dat over andere heen springt, en bij elke zet wisselt het van veldkleur. Aan de rand verliest het een groot deel van zijn kracht. Zoals het spreekwoord zegt: “een paard aan de rand is een schande”.

## De pion {pion}

@ 8/8/3p1p2/4P3/8/8/3P4/8 | d3 d4 e6 d6 f6 | | De pion op d2 kan één of twee velden vooruit; de pion op e5 kan naar e6 gaan of slaan op d6 of f6.

De pion gaat één veld recht vooruit, nooit terug. Vanaf zijn beginveld mag hij ook in één keer twee velden opschuiven. Maar hij slaat anders dan hij gaat: schuin vooruit, op een van de twee buurvelden. Staat er een stuk vlak voor hem, dan zit hij vast.

Wat er gebeurt als een pion de laatste rij bereikt, en hoe hij en passant slaat, legt het volgende hoofdstuk uit.

## De waarde van de stukken {waarde van de stukken; materiaal; kwaliteit}

Bij afruilen rekent men ongeveer in pionnen:

| Stuk | Waarde |
| Pion | 1 |
| Paard | 3 |
| Loper | 3 |
| Toren | 5 |
| Dame | 9 |
| Koning | onbetaalbaar |

Een toren winnen voor een loper of een paard heet *de kwaliteit* winnen. De getallen zijn maar een richtlijn: een actief stuk kan veel meer waard zijn dan een ingesloten stuk.

## Stukken als team {batterij; samenspel}

Een stuk alleen richt zelden veel uit; sterk worden de stukken pas samen. Staan dame en loper achter elkaar op een diagonaal of twee torens op een lijn, dan spreek je van een *batterij*: het achterste stuk versterkt het voorste, en samen vallen ze een veld twee keer aan. Zo mikken dame en loper samen op h7, of dringen twee verdubbelde torens binnen over een open lijn.

Ook bij het verdedigen telt het samenspel: stukken die elkaar dekken, zijn moeilijk aan te vallen, terwijl een ongedekt stuk een makkelijk doelwit is. Daarom geldt als vuistregel: elk stuk moet gedekt zijn of een taak hebben.

# Bijzondere zetten

Drie regels maken de gang van de stukken compleet: de rokade, het en passant slaan en de promotie.

## De rokade {rokade; korte rokade; lange rokade}

Eén keer per partij mogen koning en toren samen bewegen: de koning gaat twee velden naar de toren toe, en de toren springt naar het veld dat de koning net is overgestoken. Na de *korte rokade* (0-0) staat de witte koning op g1 en de toren op f1; na de *lange rokade* (0-0-0) staat de koning op c1 en de toren op d1. Voor zwart geldt hetzelfde op de achtste rij.

@s 4k3/8/8/8/8/8/PPP2PPP/R4RK1 | g1 f1 | | Na de korte rokade.
@s 4k3/8/8/8/8/8/PPP2PPP/2KR3R | c1 d1 | | Na de lange rokade.

Rokeren mag alleen als

- de koning en de betrokken toren allebei nog niet hebben gezet,
- alle velden tussen koning en toren leeg zijn,
- de koning niet schaak staat,
- de koning niet over een veld gaat of op een veld komt dat door een vijandelijk stuk wordt aangevallen.

De toren mag daarentegen wel aangevallen staan, en bij de lange rokade mag hij ook over een aangevallen veld gaan. In Marble Chess rokeer je door de koning twee velden te verplaatsen of rechtstreeks op de toren te zetten.

> Bij Chess960 beginnen de koning en de torens op andere velden. Na de rokade staan ze echter precies zoals bij het klassieke schaken: de koning op g1 en de toren op f1, of de koning op c1 en de toren op d1.

## En passant slaan {en passant}

@ 4k3/8/8/3pP3/8/8/8/4K3 | d6 | e5d6 | Zwart speelde net d7-d5. Wit kan exd6 e.p. spelen en de pion op d5 van het bord nemen.

Als een pion vanaf zijn beginveld twee velden opschuift en precies naast een vijandelijke pion terechtkomt, mag die pion hem slaan alsof hij maar één veld was opgeschoven. Dat mag alleen bij de allereerstvolgende zet; daarna vervalt het recht. In de notatie zet men er vaak “e.p.” achter, van het Franse *en passant*, “in het voorbijgaan”.

## Promotie {promotie; minorpromotie}

@ 8/k3P3/8/8/8/8/8/4K3 | e8 | e7e8 | De pion gaat naar e8 en wordt een dame: e8=D.

Als een pion de laatste rij bereikt, wordt hij in dezelfde zet een dame, toren, loper of paard van zijn eigen kleur. De speler kiest vrij, welke stukken er ook nog op het bord staan. Meestal neemt men een dame. Een *minorpromotie* tot paard of toren kan nodig zijn om pat te vermijden of om meteen met schaak te winnen. In Marble Chess zweven de vier stukken om uit te kiezen boven de pion.

# Schaak, mat en remise

## Schaak {schaak}

Als een stuk de vijandelijke koning aanvalt, staat die koning *schaak*. Het schaak moet meteen worden opgeheven, op een van drie manieren:

- de koning gaat naar een veilig veld,
- het schaakgevende stuk wordt geslagen,
- er wordt een stuk tussen gezet (dat werkt niet tegen paarden en pionnen).

Een zet die de eigen koning schaak laat staan of schaak zet, is niet toegestaan.

## Schaakmat {schaakmat; gekkenmat}

@ f2f3 e7e5 g2g4 d8h4 | | h4e1 | Het gekkenmat: de dame op h4 zet de witte koning mat.

Kan een schaak op geen van deze manieren worden opgeheven, dan staat de koning *mat* en is de partij verloren. Het kortst mogelijke mat is het gekkenmat, na maar twee zetten: 1.f3 e5 2.g4 Dh4#.

## Pat {pat}

@ k7/8/1Q6/8/8/8/8/7K | | | Zwart is aan zet, staat niet schaak en kan niet zetten: pat.

Heeft de speler die aan zet is geen enkele reglementaire zet maar staat hij niet schaak, dan is het *pat*. De partij eindigt meteen in remise, ook als de tegenstander ver voor stond. Let dus op, vooral in het eindspel met veel materiaal.

## Remise {remise; drievoudige herhaling; vijftigzettenregel; onvoldoende materiaal}

Een partij eindigt in remise als

- beide spelers remise overeenkomen,
- de speler die aan zet is pat staat,
- dezelfde stelling voor de derde keer ontstaat met dezelfde speler aan zet (drievoudige herhaling),
- geen van beiden in zijn laatste vijftig zetten een pion heeft verzet of iets heeft geslagen (vijftigzettenregel),
- geen van beiden nog mat kan zetten, zoals bij koning tegen koning, of koning en loper of paard tegen koning (onvoldoende materiaal).

Op toernooien moet een herhaling of de vijftigzettenregel bij de arbiter worden geclaimd; Marble Chess herkent deze gevallen zelf en beëindigt de partij.

## De tijd is op {tijdsoverschrijding; bedenktijd}

Wie met een klok speelt en het eerst door zijn tijd heen is, verliest. Er is één uitzondering: kan de tegenstander met de overgebleven stukken met geen enkele reeks zetten meer mat zetten, dan is het remise.

## Een kleine quiz

Twee stellingen om zelf op te lossen. “Oplossen” zet de opgave op het bord; daarna staat ze ook in je training.

? 6k1/5ppp/8/8/8/8/5PPP/R5K1 w - - 0 1 | a1a8 | Wit geeft mat in één.
? k7/2K5/8/1Q6/8/8/8/8 w - - 0 1 | b5a6 b5a5 b5a4 b5b7 b5b8 | Wit geeft mat. Pas op voor pat!

# Notatie {notatie}

Met de notatie kun je partijen opschrijven, naspelen en doorgeven. Tegenwoordig gebruikt men overal de *algebraïsche notatie*.

## Stukken en velden {algebraïsche notatie}

Een zet wordt beschreven met het stuk en het veld waar het naartoe gaat, bijvoorbeeld Pf3: een paard gaat naar f3. Stukken worden afgekort met hoofdletters; pionzetten krijgen geen letter, dus “e4” betekent dat een pion naar e4 gaat.

| Stuk | Nederlands | Engels |
| Koning | K | K |
| Dame | D | Q |
| Toren | T | R |
| Loper | L | B |
| Paard | P | N |

## De tekens {notatietekens}

- **x** slaat, zoals in Lxf7. Een slaande pion noemt zijn lijn: exd5
- **+** geeft schaak, zoals in Dh5+
- **#** geeft mat, zoals in Dxf7#
- **0-0** en **0-0-0** zijn de korte en de lange rokade
- **e8=D** promoveert tot dame
- **e.p.** staat voor en passant

Kunnen twee stukken van hetzelfde soort naar hetzelfde veld, dan voegt men de lijn of rij toe waar de zet begint: Pbd2 betekent dat het paard van de b-lijn naar d2 gaat; T1e2, dat de toren van de eerste rij naar e2 gaat.

## Waarderingstekens {waarderingstekens}

Commentatoren beoordelen zetten met leestekens:

| Teken | Betekenis |
| ! | goede zet |
| !! | briljante zet |
| ? | fout |
| ?? | blunder |
| !? | interessante zet |
| ?! | twijfelachtige zet |

De analyse van Marble Chess markeert onnauwkeurigheden met ?!, fouten met ? en blunders met ??.

## Een partij lezen {notatieformulier; herdersmat}

Zetten worden per paar genummerd, eerst die van wit, dan die van zwart. Een beroemd voorbeeld is het herdersmat, waar veel beginners in zijn getrapt:

1.e4 e5 2.Lc4 Pc6 3.Dh5 Pf6?? 4.Dxf7#

@ e2e4 e7e5 f1c4 b8c6 d1h5 g8f6 h5f7 | | | Na 4.Dxf7# kan de koning de dame niet slaan, want de loper op c4 dekt haar.

Aan het bord noteren beide spelers de partij op een *notatieformulier*, net zoals de pen in Marble Chess elke zet op het vel naast het bord schrijft.

## PGN en FEN {PGN; FEN}

Op de computer worden partijen meestal opgeslagen als *PGN* (Portable Game Notation): eerst kopregels zoals \`[White "Morphy"]\` en \`[Result "1-0"]\`, dan de zetten. Eén enkele stelling beschrijf je in één regel met *FEN* (Forsyth-Edwards Notation), bijvoorbeeld de beginstelling:

\`rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1\`

In het archief van Marble Chess kun je PGN-partijen importeren en elke partij als PGN kopiëren; in de stellingeditor voer je een FEN in.

# Aan het bord

Wie in een club of op een toernooi speelt, krijgt te maken met een paar regels en gewoonten die verder gaan dan de gang van de stukken.

## Aanraken is zetten {aanraken is zetten; j’adoube}

Ben je aan zet en raak je met opzet een van je eigen stukken aan, dan moet je ermee zetten; raak je een stuk van de tegenstander aan, dan moet je het slaan, als dat kan. Een stuk dat je hebt losgelaten, blijft staan waar het staat. Wil je een stuk alleen recht zetten, zeg dat dan eerst: “ik zet recht”, of in het Frans *j’adoube*.

## De schaakklok {schaakklok; increment; snelschaak; rapidschaak}

Op toernooien heeft elke speler zijn eigen bedenktijd. Na je zet druk je met dezelfde hand de klok in, waardoor de tijd van je tegenstander gaat lopen. Met een *increment*, bijvoorbeeld “15+10”, komen er na elke zet extra seconden bij. Partijen worden ingedeeld in bullet (minder dan drie minuten), snelschaak (tot tien minuten), rapid (minder dan een uur) en klassieke partijen, die uren kunnen duren.

## Fair play {etiquette; remiseaanbod; opgave}

- Voor en na de partij geven de spelers elkaar een hand.
- Tijdens de partij praat je niet met je tegenstander en stoor je hem niet.
- Hulpmiddelen zoals boeken, aantekeningen of computers zijn verboden.
- Remise bied je aan nadat je je zet hebt gedaan en voordat je de klok indrukt.
- Om op te geven zeg je dat, of je legt je eigen koning om.
- Een onreglementaire zet wordt teruggenomen; op toernooien kost hij tijd, en de tweede kost de partij.

# Goed leren spelen

Wie de regels kent, kan schaken; goed schaken is iets anders. Dit hoofdstuk geeft je een paar wegwijzers die vanaf de eerste dag helpen.

## De drie fasen van een partij {fasen van de partij}

Een partij heeft drie fasen die in elkaar overlopen. In de *opening* brengen beide partijen hun stukken in het spel, zetten ze de koning in veiligheid en vechten ze om het centrum. In het *middenspel* staan de meeste stukken nog op het bord; hier beslissen plannen, aanvallen en combinaties. In het *eindspel* zijn er nog maar weinig stukken, de koning wordt een strijdend stuk, en de pionnen racen naar de promotie. *Openingslexicon*, *Tactiek en strategie* en *Het eindspel-abc* wijden elk een boek aan een van deze fasen.

## Openingsprincipes {openingsprincipes; ontwikkeling}

- Bezet of beheers het centrum met pionnen, bijvoorbeeld met e4 of d4.
- Ontwikkel de paarden en lopers, meestal eerst de paarden.
- Zet in de opening zo mogelijk niet twee keer met hetzelfde stuk.
- Haal de dame niet te vroeg naar buiten, anders jagen kleinere stukken haar op en verlies je tijd.
- Rokeer vroeg, zodat je koning veilig staat en de torens verbonden zijn.
- Zet de torens op open of halfopen lijnen.

@ e2e4 e7e5 g1f3 b8c6 f1c4 f8c5 c2c3 g8f6 d2d4 | | | Italiaanse partij na 5.d4: de lichte stukken zijn ontwikkeld, en wit bouwt met c3 en d4 een pionnencentrum.

## Het herdersmat stoppen {herdersmat}

Veel beginners trappen in het herdersmat, waarbij dame en loper samen op f7 mikken. De verdediging is eenvoudig zodra je de dreiging ziet: na 1.e4 e5 2.Lc4 Pc6 3.Dh5 sluit 3…g6 de diagonaal naar f7 af en valt tegelijk de dame aan. Een fout zou 3…Pf6?? zijn, vanwege 4.Dxf7#.

@ e2e4 e7e5 f1c4 b8c6 d1h5 g7g6 | f7 | | Na 3…g6 moet de dame weg; na 4.Df3 dekt 4…Pf6 het veld f7.

## Hoe vind je een zet {denkmethode; kandidaatzetten}

Voor elke zet loont een snelle blik volgens een vaste routine:

- Wat wil mijn tegenstander met zijn laatste zet? Wat valt hij aan, wat kan hij slaan, waar kan hij schaak geven?
- Welke schaakjes, slagzetten en dreigingen heb ik zelf?
- Welke twee of drie zetten zijn serieuze opties? Vergelijk deze *kandidaatzetten* in plaats van verliefd te worden op de eerste.
- Voordat ik zet: laat mijn zet iets ongedekt, of geeft hij mijn tegenstander een schaak, een vork, een slagzet?

## Aanvallers en verdedigers tellen {aanvallers en verdedigers}

Voordat je slaat, of voordat je een stuk laat staan, tel je: hoe vaak wordt het veld aangevallen, en hoe vaak wordt het gedekt? Wordt een stuk vaker aangevallen dan gedekt, dan is het meestal te winnen; wordt het even vaak gedekt als aangevallen, dan leidt slaan alleen tot een reeks ruilen.

Tellen alleen is echter niet genoeg, want ook de waarden tellen. Een toren die twee keer gedekt is, gaat toch verloren als een pion hem aanvalt. En bij een reeks slagzetten op één veld slaat het goedkoopste stuk eerst: wie met de dame begint, verliest haar vaak tegen een goedkoper stuk.

@ e2e4 e7e5 g1f3 b8c6 f1c4 f8c5 c2c3 g8f6 d2d4 | | f3e5 d4e5 c6e5 | Na 5.d4 wordt de pion op e5 twee keer aangevallen, door pion en paard, en maar één keer gedekt; bovendien valt de pion op d4 de loper aan. Zwart lost beide problemen op met 5…exd4.

## Typische beginnersfouten {beginnersfouten; hangend stuk}

- Stukken laten *hangen*: een aangevallen stuk dat niet gedekt is, gaat verloren.
- Te vroeg met de dame aanvallen en de ontwikkeling vergeten.
- De eigen koning in het centrum laten staan als de lijnen opengaan.
- Alleen aan je eigen plannen denken en de dreigingen van de tegenstander over het hoofd zien.
- Pat zetten met een groot materieel voordeel: zorg dat de vijandelijke koning nog een zet heeft.
- Te snel spelen terwijl er genoeg tijd op de klok staat.

## Wanneer je moet ruilen {ruilen}

Een ruil is nooit neutraal, ook al geven beide partijen evenveel weg. Een paar vuistregels helpen bij de beslissing:

- Wie materiaal voorstaat, ruilt graag stukken: met minder stukken op het bord weegt het voordeel zwaarder.
- Wie wordt aangevallen, ruilt de aanvallende stukken af; wie aanvalt, vermijdt ruilen.
- Ruil geen goed stuk tegen een slecht stuk van de tegenstander, zoals een actief paard tegen een loper die achter de eigen pionnen opgesloten zit.
- Ruil zo dat je er daarna beter voor staat, niet alleen om de stelling te vereenvoudigen.

Voor elke slagzet loont het om te tellen: hoe vaak wordt het veld aangevallen, hoe vaak gedekt, en wat is elk betrokken stuk waard?

## Je tijd indelen {tijdsindeling; tijdnood}

Met een klok hoort de bedenktijd net zo goed bij de partij als de stukken. Wie in de opening lang over bekende zetten nadenkt, komt later in *tijdnood* en moet in de moeilijkste fase snel spelen; dan worden de meeste fouten gemaakt. Neem de tijd voor de belangrijke momenten: als de tegenstander iets nieuws dreigt, als een ruil de stelling verandert of als je een plan kiest. Eenvoudige zetten, zoals terugslaan na een ruil, speel je vlot.

Een partij die je op tijd verliest, is net zo goed verloren als een partij waarin je mat wordt gezet. Kijk daarom regelmatig op de klok, en wen er met partijen met increment aan om ook op krappe momenten rustig te blijven.

## De eerste eindspelen {elementaire matten}

Veel partijen worden in het eindspel beslist, en al een beetje kennis levert daar veel halve en hele punten op. Leer eerst de elementaire matten: mat met de dame en mat met de toren. Wie ze goed beheerst, laat nooit meer een overwinning schieten als de tegenstander alleen nog zijn koning heeft. Daarna volgen koning en pion tegen koning, met de oppositie en de regel van het vierkant.

*Het eindspel-abc* legt al deze stellingen uit. Onder veel diagrammen kun je de stelling tegen de computer uitspelen tot je haar met je ogen dicht beheerst.

## Schaakwijsheden {schaakwijsheden}

Veel vuistregels zijn als gezegden overgeleverd. Zoals alle regels in het schaken hebben ze uitzonderingen, maar ze kloppen veel vaker dan dat ze ernaast zitten.

| Gezegde | Wat het betekent |
| Een paard aan de rand is een schand. | Aan de rand beheerst een paard hoogstens half zoveel velden als in het centrum. |
| Zie je een goede zet, zoek dan een betere. | Speel niet meteen het eerste goede idee, maar vergelijk het met andere. |
| Torens horen achter vrijpionnen. | Van achteren duwt een toren de eigen pion vooruit of houdt hij die van de tegenstander tegen. |
| De dreiging is sterker dan de uitvoering. | Een dreiging bindt de tegenstander; uitgevoerd is ze vaak alleen een ruil. |
| Elke pionzet schept een zwakte. | Pionnen gaan nooit terug; de velden die ze achter zich laten, blijven zwak. |
| De pionnen zijn de ziel van het schaakspel. | De pionnenstructuur bepaalt waar de stukken thuishoren. |

Het gezegde over de betere zet wordt toegeschreven aan Emanuel Lasker, dat over de dreiging aan Aron Nimzowitsch of Savielly Tartakower, de regel over de torens aan Siegbert Tarrasch en de ziel van het schaakspel aan Philidor.

## Hoe word je beter {training}

Je wordt het snelst beter door regelmatig tactiekopgaven op te lossen, want de meeste partijen tussen amateurs worden door een tactische fout beslist. Net zo belangrijk is het naspelen van je eigen partijen: waar heb ik iets over het hoofd gezien, waar was een beter plan mogelijk? De analyse van Marble Chess laat je de belangrijkste momenten zien, en de *Training* bevat stellingen uit je eigen partijen.

Speel liever lange partijen dan alleen snelschaak, leer de basismatten en de belangrijkste eindspelen, en speel de meesterpartijen uit *Onsterfelijke partijen* na. Je leert enorm veel door voor elke zet te proberen te raden wat de meester speelde.
`,
};
