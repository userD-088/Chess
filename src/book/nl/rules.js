export default {
  title: 'De spelregels van het schaken',
  subtitle: 'Een zakgids',
  short: 'Spelregels',
  preface: `
# Voorwoord

Dit boekje vat de spelregels van het schaken op een paar bladzijden samen, zoals ze zijn vastgelegd door de FIDE, de Wereldschaakbond. Het is bedoeld om snel iets op te zoeken; *De basis van het schaken* legt ze uitgebreid uit, met veel voorbeelden.
`,
  text: `
# Het spel {spelregels}

## Bord en stukken {beginstelling}

@s rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR | | | De beginstelling.

Schaken speel je op een bord met 64 lichte en donkere velden, zo neergelegd dat elke speler rechts in de hoek een licht veld heeft. Elke speler heeft 16 stukken: een koning, een dame, twee torens, twee lopers, twee paarden en acht pionnen. Aan het begin staat de dame op een veld van haar eigen kleur.

## Om de beurt {zet}

Wit begint, daarna zetten de spelers om de beurt. Elke zet verplaatst precies één stuk; alleen de rokade verplaatst er twee. Wie aan zet is, moet zetten, ook als elke zet schade doet.

## Het doel {doel van het spel}

Het doel is de koning van de tegenstander mat te zetten: hij wordt aangevallen en kan nergens heen. Een partij eindigt ook als een speler opgeeft, als de tijd van een speler op is, of in remise.

# Hoe de stukken gaan {gang van de stukken}

| Stuk | Zet |
| Koning | één veld in elke richting |
| Dame | elke afstand recht of schuin |
| Toren | elke afstand recht |
| Loper | elke afstand schuin |
| Paard | twee velden recht en één opzij |
| Pion | één veld vooruit, bij zijn eerste zet twee |

Alleen het paard mag over andere stukken springen; alle andere hebben een vrije weg nodig. Een stuk slaat door naar het veld van een vijandelijk stuk te gaan, dat dan van het bord verdwijnt. De pion slaat anders dan hij gaat: één veld schuin vooruit. Je kunt je eigen stukken niet slaan, en de vijandelijke koning ook niet: die wordt mat gezet.

# Bijzondere zetten

## Rokade {rokade}

@s 4k3/8/8/8/8/8/8/R3K2R | g1 c1 | | De koning gaat twee velden opzij, de toren springt over hem heen.

Eén keer per partij bewegen de koning en een toren samen: de koning gaat twee velden naar de toren toe, en de toren komt op het veld dat de koning is overgestoken. Dat mag alleen als

- de koning en die toren allebei nog niet hebben gezet,
- er niets tussen hen in staat,
- de koning niet schaak staat en niet over een aangevallen veld gaat of erop terechtkomt.

## En passant {en passant}

@s 4k3/8/8/3pP3/8/8/8/4K3 w - d6 0 1 | d6 | e5d6 | Zwart speelde net d7-d5; wit slaat exd6 en passant.

Als een pion vanaf zijn beginveld twee velden opschuift en precies naast een vijandelijke pion belandt, mag die pion hem bij de allereerste volgende zet slaan alsof hij maar één veld was opgeschoven. De slaande pion komt op het overgeslagen veld, en de geslagen pion verdwijnt van het bord. Wie de kans niet meteen grijpt, is haar kwijt.

## Promotie {promotie}

@s 4k3/1P6/8/8/8/8/8/4K3 w - - 0 1 | b8 | b7b8 | Met b7-b8 wordt de pion een dame, toren, loper of paard.

Als een pion de laatste rij bereikt, wordt hij in dezelfde zet een dame, een toren, een loper of een paard van zijn eigen kleur, naar keuze van de speler. Er kunnen dus meerdere dames tegelijk op het bord staan. Bijna altijd kiest men de dame; een zwakker stuk kiezen heet *minorpromotie*.

# Schaak en mat

## Schaak {schaak}

Een koning die wordt aangevallen, staat schaak. Het schaak moet meteen worden opgeheven: door de koning te verplaatsen, de aanvaller te slaan of een stuk ertussen te zetten. Geen enkele zet mag je eigen koning schaak laten staan of schaak zetten.

## Schaakmat {schaakmat}

@s f2f3 e7e5 g2g4 d8h4 | | | Het gekkenmat: 1.f3 e5 2.g4 Dh4#.

Kan het schaak niet worden opgeheven, dan staat de koning mat. De partij is afgelopen, en de speler die mat gaf, wint.

# Remise {remise; pat; zetherhaling; vijftigzettenregel}

De partij eindigt in remise als

- de speler die aan zet is geen enkele reglementaire zet heeft maar niet schaak staat (*pat*),
- beide spelers remise overeenkomen,
- dezelfde stelling voor de derde keer ontstaat met dezelfde speler aan zet en dezelfde mogelijke zetten, en een speler remise claimt; bij de vijfde keer eindigt de partij vanzelf,
- vijftig zetten lang geen van beiden een pion heeft verzet of iets heeft geslagen, en een speler remise claimt; na 75 zulke zetten eindigt de partij vanzelf,
- geen van beiden nog mat kan zetten, zelfs niet bij de onhandigste zetten van de tegenstander (een *dode stelling*), bijvoorbeeld koning tegen koning, koning en loper tegen koning, of koning en paard tegen koning.

In Marble Chess eindigt de partij al vanzelf bij de derde herhaling en na vijftig zetten.

@s k7/8/1Q6/8/8/8/8/7K | | | Zwart is aan zet en staat pat.

## De drievoudige herhaling {drievoudige herhaling}

Een stelling geldt alleen als herhaald als ze in elk opzicht dezelfde is: dezelfde stukken op dezelfde velden, dezelfde speler aan zet en dezelfde mogelijke zetten, dus ook dezelfde rokaderechten en hetzelfde recht om en passant te slaan. De herhalingen hoeven niet op elkaar te volgen; het is genoeg dat de stelling in de loop van de partij drie keer ontstaat.

De remise komt niet vanzelf: de speler die aan zet is, claimt remise bij de arbiter, ofwel omdat de stelling net voor de derde keer is ontstaan, ofwel omdat zijn volgende zet die stelling zal opleveren. In het tweede geval schrijft hij de zet op zonder hem uit te voeren en dient dan de claim in. Is de claim onjuist, dan gaat de partij verder en krijgt de tegenstander twee minuten extra. Sinds 2014 eindigt de partij bij de vijfde herhaling vanzelf, ook als niemand remise claimt.

Herhaling is een verdedigingswapen. Wie verliest, zoekt een eeuwig schaak of een stelling waarin de tegenstander niet aan zetherhaling kan ontkomen; wie wint, moet een manier vinden om vooruitgang te boeken.

## De vijftigzettenregel {vijftigzettenregel; vijfenzeventigzettenregel}

Vijftig zetten betekent vijftig zetten van elke kant: honderd halve zetten waarin geen pion is verzet en niets is geslagen. Elke pionzet en elke slagzet laat de telling opnieuw beginnen. Net als bij herhaling claimt de speler die aan zet is de remise; sinds 2014 eindigt de partij na 75 zulke zetten vanzelf, tenzij de laatste zet mat gaf.

De regel is oud; hij komt al in de zestiende eeuw voor. Hij is bedoeld voor eindspelen die niet te winnen zijn, maar eindeloos door te spelen zouden zijn. Toen computers in de jaren tachtig eindspelen volledig begonnen op te lossen, vonden ze stellingen die gewonnen zijn maar meer dan vijftig zetten vergen, zoals koning, toren en loper tegen koning en toren. Voor sommige van deze eindspelen stond de FIDE een tijdlang honderd zetten toe, maar in 1992 keerde ze voor alle terug naar vijftig: in een echte partij speelt toch niemand zulke eindspelen foutloos. De eindspeltabellen van nu kennen winstvoeringen die meer dan vijfhonderd zetten zonder slagzet of pionzet duren.

## Dode stellingen {dode stelling; onvoldoende materiaal}

Een stelling is *dood* als geen van beiden nog mat kan zetten, zelfs niet met de slechtst denkbare hulp van de tegenstander. De partij is dan meteen remise, zonder claim. Bij koning tegen koning, koning en loper tegen koning, koning en paard tegen koning, en koning en loper tegen koning en loper met beide lopers op velden van dezelfde kleur is helemaal geen mat mogelijk.

Anders is het met twee paarden tegen een eenzame koning: mat afdwingen gaat niet, maar als de verdediger blundert, kan het gebeuren. De stelling is dus niet dood, en de partij gaat door tot ze door herhaling of de vijftigzettenregel remise wordt.

Het verschil telt als de tijd op is. Wie zijn tijd overschrijdt, verliest, tenzij de tegenstander met geen enkele reeks reglementaire zetten mat zou kunnen zetten. Koning en paard tegen een eenzame koning zijn daarom ook bij tijdsoverschrijding remise, maar koning en paard tegen koning en pion niet: zolang de pion op het bord staat, is een mat denkbaar, bijvoorbeeld als de eigen pion van de verdediger zijn koning het vluchtveld afneemt.

| Materiaal | Kan de partij met mat eindigen? |
| Koning tegen koning | nee |
| Koning en loper tegen koning | nee |
| Koning en paard tegen koning | nee |
| Koning en twee paarden tegen koning | ja, maar niet af te dwingen |
| Koning en paard tegen koning en pion | ja, maar bijna nooit af te dwingen |
| Koning en toren tegen koning | ja, af te dwingen |

# De klok {schaakklok; tijdsoverschrijding}

Met een klok heeft elke speler een vaste bedenktijd. Na zijn zet drukt een speler de klok in, en dan loopt de tijd van de tegenstander. Wie het eerst door zijn tijd heen is, verliest, tenzij de tegenstander op geen enkele manier meer mat kan zetten: dan is het remise. Met *increment* komen er na elke zet een paar seconden bij. Bobby Fischer heeft het bedacht: het voorkomt dat iemand een gewonnen stelling verliest alleen omdat zijn tijd op raakt.

| Soort | Bedenktijd per speler |
| Klassiek | een uur of meer, op grote toernooien vaak 90 minuten voor 40 zetten, daarna 30 minuten, plus 30 seconden per zet |
| Rapid | meer dan 10 en minder dan 60 minuten |
| Snelschaak | 10 minuten of minder |
| Bullet | minder dan drie minuten, populair op internet |

## Increment en vertraging {increment; vertraging}

Bij *increment* telt de klok na elke zet een vast aantal seconden bij; bij 90 minuten plus 30 seconden per zet heeft een speler voor elke zet altijd minstens een halve minuut, hoe krap zijn tijd ook is. Bij de *vertraging* die David Bronstein bedacht, geeft de klok na elke zet de verbruikte tijd terug, maar hoogstens de afgesproken seconden: je wint nooit tijd, maar snelle zetten kosten niets. Een eenvoudige vertraging werkt net zo, alleen wacht de klok de afgesproken seconden voordat hij begint te lopen.

Increment werd pas mogelijk met de elektronische klokken van eind jaren tachtig. De mechanische klokken daarvoor hadden een klein rood *vlaggetje* dat de minutenwijzer optilde en dat op het hele uur viel. Nog altijd zegt men dat iemands vlag is gevallen als zijn tijd op is.

## Armageddon {Armageddon}

Als een match of toernooi per se een winnaar moet hebben en geen enkele tiebreak er een heeft opgeleverd, beslist een *armageddonpartij*: Wit krijgt meer bedenktijd dan Zwart, bijvoorbeeld vijf minuten tegen vier, maar Zwart heeft aan remise genoeg om te winnen. De kleuren worden vaak geloot; soms bieden de spelers met hoe weinig tijd ze genoegen zouden nemen als remise dan genoeg is.

Armageddon werd beroemd door het toernooi Norway Chess: vanaf 2019 volgde daar op elke klassieke remisepartij meteen een armageddonpartij, zodat elke ronde een winnaar had.

# Aan het bord {aanraken is zetten}

- Raak je met opzet een van je eigen stukken aan, dan moet je ermee zetten; raak je een stuk van de tegenstander aan, dan moet je het slaan als dat kan. Wil je een stuk recht zetten op zijn veld, zeg dat dan eerst: *ik zet recht* (*j’adoube*).
- Een onreglementaire zet wordt teruggenomen. Op een toernooi krijgt de tegenstander de eerste keer twee minuten extra, en een tweede onreglementaire zet kost de partij; Marble Chess staat alleen reglementaire zetten toe.
- Remise bied je aan nadat je je zet hebt gedaan en voordat je de klok indrukt.
- In partijen met een lange bedenktijd noteert elke speler alle zetten op een notatieformulier.
- Mobiele telefoons en andere elektronische apparaten zijn in de speelzaal verboden; wie er een bij zich blijkt te hebben, verliest meestal de partij.
- Stoor je tegenstander niet, gebruik geen hulp van buitenaf, en geef elkaar voor en na de partij een hand.

## De arbiter {arbiter}

In een toernooi waakt de *arbiter* over de regels. Hij beslist over remiseclaims wegens herhaling of de vijftigzettenregel, bestraft onreglementaire zetten, houdt in tijdnood de klokken in de gaten en beslecht geschillen. In snelle partijen grijpt hij vaak pas in als een speler iets claimt, en hij geeft nooit advies over de partij.

Gaat er aan het bord iets mis, zet dan de klok stil en roep de arbiter, in plaats van met je tegenstander in discussie te gaan. Tegen zijn beslissing kun je meestal in beroep gaan bij een commissie van beroep. Arbiters worden opgeleid en geëxamineerd; de hoogste titel is die van internationaal arbiter, die de FIDE toekent.

# Chess960 {Chess960}

Bij Chess960, ook Fischer Random Chess genoemd, wordt vóór elke partij geloot hoe de stukken op de achterste rij staan; de pionnen staan zoals gewoonlijk. Er gelden twee voorwaarden: de lopers staan op velden van verschillende kleur, en de koning staat ergens tussen de twee torens. De stukken van zwart zijn het spiegelbeeld van die van wit. Zo zijn er 960 mogelijke beginstellingen, waaronder de gewone.

@s bqnbrkrn/pppppppp/8/8/8/8/PPPPPPPP/BQNBRKRN | | | Een van de 960 beginstellingen.

Alle regels blijven hetzelfde; alleen de rokade is veralgemeend: na de korte rokade staan koning en toren op g1 en f1, net als bij gewoon schaken, na de lange op c1 en d1. Alle velden tussen koning en toren en hun doelvelden moeten leeg zijn, behalve de koning en de toren zelf, en de koning mag niet schaak staan of over een aangevallen veld gaan.

# Andere manieren van spelen {schaakvarianten}

Chess960 is maar een van de vele varianten. Er zijn er honderden bedacht; een paar worden door veel mensen gespeeld, vooral online, en sommige scherpen vaardigheden aan die ook in het gewone schaak van pas komen.

## Crazyhouse en bughouse {crazyhouse; bughouse}

Bij *crazyhouse* wisselt een geslagen stuk van kant: in plaats van een zet te doen, mag een speler een stuk dat hij heeft geslagen als eigen stuk op een willekeurig leeg veld zetten, een pion echter niet op de eerste of laatste rij. De partij wordt wild, want er is nooit een rustig moment; in het Japanse shogi is hetzelfde idee al eeuwen oud.

*Bughouse* is crazyhouse met z’n vieren: twee teams van twee spelen op twee borden naast elkaar, de partners met verschillende kleuren. Wat de een slaat, krijgt de ander, die het op zijn bord mag inzetten. De partners praten tijdens de partij met elkaar en vragen om de stukken die ze nodig hebben.

## Driemaal schaak en King of the Hill {driemaal schaak; King of the Hill}

Bij *driemaal schaak* wint ook wie voor de derde keer schaak geeft. Bij *King of the Hill* wint ook wie zijn koning op een van de vier centrumvelden d4, e4, d5 en e5 brengt. Beide varianten scherpen de blik voor de koning: bij driemaal schaak telt elk schaak, en bij King of the Hill marcheren de koningen moedig naar voren, wat in het gewone schaak meestal zelfmoord is.

## Antischaak {antischaak}

Bij *antischaak* is alles omgekeerd: slaan is verplicht, de koning is een gewoon stuk zonder schaak, en wie al zijn stukken verliest of niet meer kan zetten, wint. Wie meerdere slagzetten heeft, mag daaruit kiezen. Sterke spelers hebben de variant grondig onderzocht; in 2016 bewees een computer dat Wit na 1.e3 wint.

# Toernooien {toernooi}

Wie in een club of op toernooien speelt, komt regels tegen die verder gaan dan het spel op het bord: hoe er wordt ingedeeld, hoe punten worden geteld, wat een Elo-rating betekent en hoe je een titel behaalt.

## Toernooivormen {allen-tegen-allen; Zwitsers systeem; knock-outsysteem}

In een toernooi *allen-tegen-allen* speelt iedereen tegen iedereen, in een dubbelrondig toernooi twee keer, een keer met wit en een keer met zwart. Zo is ook het kandidatentoernooi opgezet, waarvan de winnaar de wereldkampioen uitdaagt. Met veel deelnemers duurt dat te lang. Dan speelt men volgens het *Zwitsers systeem*, dat in 1895 in Zürich voor het eerst werd toegepast: er is een vast aantal ronden, en in elke ronde spelen spelers met evenveel punten tegen elkaar. Zo treffen de besten elkaar snel, zonder dat iedereen tegen iedereen hoeft te spelen.

In het *knock-outsysteem* valt af wie een match verliest; vaak zijn dat twee partijen, bij gelijke stand gevolgd door rapid- en snelschaakpartijen. Zo wordt de FIDE World Cup gespeeld.

| Ronde | Bord 1 | Bord 2 |
| 1 | 1 – 4 | 2 – 3 |
| 2 | 4 – 3 | 1 – 2 |
| 3 | 2 – 4 | 3 – 1 |

De tabel toont een toernooi allen-tegen-allen met vier spelers; wie als eerste genoemd wordt, speelt met wit.

## Punten en weerstandspunten {weerstandspunten; Buchholz; Sonneborn-Berger}

Een overwinning levert een punt op, een remise een half punt, een nederlaag niets. Eindigen meerdere spelers met evenveel punten, dan beslissen de *weerstandspunten*. Bij het *Buchholz*-systeem tel je de punten van al je tegenstanders op: wie tegen sterkere tegenstanders speelde, staat hoger. Bij het *Sonneborn-Berger*-systeem tellen de punten van de tegenstanders die je versloeg volledig mee en die van de tegenstanders tegen wie je remise speelde voor de helft. Andere criteria zijn het onderlinge resultaat en het aantal overwinningen. Gaat het om een titel, dan speelt men vaak een barrage met kortere bedenktijd.

## Teamwedstrijden {teamwedstrijd; Schaakolympiade}

In een teamwedstrijd spelen twee teams op meerdere borden tegen elkaar, meestal vier tot acht. De spelers zitten op volgorde van sterkte, de sterkste aan het eerste bord, en de kleuren wisselen van bord tot bord. Elke partij levert bordpunten op, en het team met de meeste bordpunten wint de wedstrijd en krijgt de matchpunten. In veel landen zijn er competities waarin clubs een heel seizoen lang tegen elkaar spelen.

Het grootste teamtoernooi is de *Schaakolympiade*, die sinds 1927 meestal om de twee jaar wordt gehouden. Daar spelen teams uit bijna alle landen ter wereld op vier borden, in een open afdeling en een vrouwenafdeling.

## De Elo-rating {Elo-rating; rating}

De Elo-rating schat de speelsterkte. Uit het verschil tussen twee ratings volgt hoeveel punten je gemiddeld tegen de ander mag verwachten. Wie beter scoort dan verwacht, stijgt, anders daalt de rating. Hoe sterk hij beweegt, hangt af van de ontwikkelingsfactor: nieuwe spelers winnen en verliezen sneller punten dan ervaren spelers, zodat hun rating al snel bij hun sterkte past.

| Verschil | Verwachte score van de sterkste |
| 0 | 50% |
| 100 | 64% |
| 200 | 76% |
| 300 | 85% |
| 400 | 91% |

Een goede clubspeler heeft zo’n 1800 tot 2000, grootmeesters hebben meestal meer dan 2500, en de wereldtop zit boven de 2750. Ook Marble Chess schat je sterkte volgens dit principe; het verloop zie je in het spelerspaspoort bij de statistieken.

## Titels {grootmeester; internationaal meester; FIDE-meester}

De FIDE kent titels voor het leven toe. De titels *grootmeester* en *internationaal meester* voerde ze in 1950 in. Voor deze twee titels heb je een minimale rating nodig en daarnaast meerdere *normen*: bijzonder sterke resultaten in toernooien met titelhouders uit verschillende landen, samen over minstens 27 partijen. De titels FIDE-meester en kandidaat-meester krijg je al met de rating. Daarnaast zijn er aparte titels voor vrouwen; alle andere titels staan ook voor hen open.

| Titel | Afkorting | Rating |
| Grootmeester | GM | 2500 |
| Internationaal meester | IM | 2400 |
| FIDE-meester | FM | 2300 |
| Kandidaat-meester | CM | 2200 |
| Vrouwengrootmeester | WGM | 2300 |
| Internationaal meester bij de vrouwen | WIM | 2200 |
| FIDE-meester bij de vrouwen | WFM | 2100 |
| Kandidaat-meester bij de vrouwen | WCM | 2000 |
`,
};
