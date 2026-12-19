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

# De klok {schaakklok; tijdsoverschrijding}

Met een klok heeft elke speler een vaste bedenktijd. Na zijn zet drukt een speler de klok in, en dan loopt de tijd van de tegenstander. Wie het eerst door zijn tijd heen is, verliest, tenzij de tegenstander op geen enkele manier meer mat kan zetten: dan is het remise. Met *increment* komen er na elke zet een paar seconden bij. Bobby Fischer heeft het bedacht: het voorkomt dat iemand een gewonnen stelling verliest alleen omdat zijn tijd op raakt.

| Soort | Bedenktijd per speler |
| Klassiek | een uur of meer, op grote toernooien vaak 90 minuten voor 40 zetten, daarna 30 minuten, plus 30 seconden per zet |
| Rapid | meer dan 10 en minder dan 60 minuten |
| Snelschaak | 10 minuten of minder |
| Bullet | minder dan drie minuten, populair op internet |

# Aan het bord {aanraken is zetten}

- Raak je met opzet een van je eigen stukken aan, dan moet je ermee zetten; raak je een stuk van de tegenstander aan, dan moet je het slaan als dat kan. Wil je een stuk recht zetten op zijn veld, zeg dat dan eerst: *ik zet recht* (*j’adoube*).
- Een onreglementaire zet wordt teruggenomen. Op een toernooi krijgt de tegenstander de eerste keer twee minuten extra, en een tweede onreglementaire zet kost de partij; Marble Chess staat alleen reglementaire zetten toe.
- Remise bied je aan nadat je je zet hebt gedaan en voordat je de klok indrukt.
- In partijen met een lange bedenktijd noteert elke speler alle zetten op een notatieformulier.
- Mobiele telefoons en andere elektronische apparaten zijn in de speelzaal verboden; wie er een bij zich blijkt te hebben, verliest meestal de partij.
- Stoor je tegenstander niet, gebruik geen hulp van buitenaf, en geef elkaar voor en na de partij een hand.

# Chess960 {Chess960}

Bij Chess960, ook Fischer Random Chess genoemd, wordt vóór elke partij geloot hoe de stukken op de achterste rij staan; de pionnen staan zoals gewoonlijk. Er gelden twee voorwaarden: de lopers staan op velden van verschillende kleur, en de koning staat ergens tussen de twee torens. De stukken van zwart zijn het spiegelbeeld van die van wit. Zo zijn er 960 mogelijke beginstellingen, waaronder de gewone.

@s bqnbrkrn/pppppppp/8/8/8/8/PPPPPPPP/BQNBRKRN | | | Een van de 960 beginstellingen.

Alle regels blijven hetzelfde; alleen de rokade is veralgemeend: na de korte rokade staan koning en toren op g1 en f1, net als bij gewoon schaken, na de lange op c1 en d1. Alle velden tussen koning en toren en hun doelvelden moeten leeg zijn, behalve de koning en de toren zelf, en de koning mag niet schaak staan of over een aangevallen veld gaan.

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
