// Das Schachbuch, deutsch. Auszeichnung: siehe parse() in markup.js. Die ECO-Codes prüft test/engine.test.js.
export default {
  subtitle: 'Regeln · Eröffnungen · Strategie · Taktik · Geschichte',
  contents: 'Inhalt',
  index: 'Register',
  appendix: 'Anhang',
  diagram: 'Diagramm',
  ecoTitle: 'Alle Eröffnungen',
  lines: 'Varianten: {n}',
  pieces: 'KDTLS',

  preface: `
# Vorwort

Dieses Buch begleitet dich vom ersten Zug bis zur Meisterpartie. Es beginnt mit dem Brett und den Figuren, erklärt die besonderen Züge, Schach, Matt und Remis, die Notation und das Verhalten am Turnierbrett. Danach geht es um Eröffnungen, Strategie und Taktik und zuletzt um die lange Geschichte des Spiels, von seinen Anfängen in Indien bis heute.

Zum Blättern klickst du auf die rechte oder die linke Seite oder benutzt die Pfeiltasten und das Mausrad. Ein Klick auf einen Eintrag im Inhaltsverzeichnis oder im Register schlägt die Seite auf. Das rote Lesebändchen unten am Buchrücken bringt dich jederzeit zum Inhalt zurück, ebenso die Taste Pos1; mit Ende gelangst du zum Register.

Im Anhang stehen alle Eröffnungen, die Marble Chess kennt, mit ihren Codes aus der *Encyclopaedia of Chess Openings*.

Viel Freude beim Lesen und beim Spielen.
`,

  text: `
# Das Spiel

Schach ist ein Spiel für zwei Personen, die abwechselnd ziehen. Es kennt keinen Zufall: Wer besser plant und genauer rechnet, gewinnt. Gerade deshalb fasziniert es die Menschen seit weit über tausend Jahren.

## Brett und Felder {Schachbrett; Feld; Linie; Reihe; Diagonale}

Gespielt wird auf einem Brett aus 64 Feldern, abwechselnd hell und dunkel. Es liegt so, dass jeder Spieler rechts unten ein helles Feld hat. Daher kommt die Merkregel »rechts weiß«.

Die senkrechten Spalten heißen *Linien* und tragen die Buchstaben a bis h; die waagerechten Zeilen heißen *Reihen* und sind von 1 bis 8 nummeriert, von Weiß aus gezählt. So hat jedes Feld einen eindeutigen Namen: e4 liegt auf der e-Linie und der vierten Reihe. Schräge Ketten gleichfarbiger Felder heißen *Diagonalen*.

## Die Grundstellung {Grundstellung}

@ rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR | | | Die Grundstellung. Rechts unten liegt ein helles Feld.

Zu Beginn stehen auf der ersten Reihe die weißen Figuren, davor auf der zweiten Reihe die acht weißen Bauern. Schwarz stellt seine Steine spiegelbildlich auf der achten und siebten Reihe auf. Von außen nach innen folgen Turm, Springer und Läufer, in der Mitte Dame und König. Die Dame steht auf ihrer eigenen Farbe: die weiße auf dem hellen Feld d1, die schwarze auf dem dunklen Feld d8.

## Das Ziel {Ziel des Spiels; Schlagen}

Weiß beginnt, danach ziehen die Spieler abwechselnd, jedes Mal genau einen Zug. Kein Stein darf auf ein Feld ziehen, auf dem schon ein eigener steht. Zieht er auf ein Feld mit einem gegnerischen Stein, wird dieser *geschlagen* und vom Brett genommen.

Ziel ist es, den gegnerischen König mattzusetzen: ihn so anzugreifen, dass er dem Angriff auf keine Weise mehr entkommt. Geschlagen wird der König nie, denn die Partie endet vorher. Eine Partie kann außerdem durch Aufgabe oder Zeitüberschreitung entschieden werden oder unentschieden enden, *remis*.

# Die Figuren {Gangart}

Jede Figur hat ihre eigene Gangart. Mit Ausnahme des Springers kann keine Figur über andere Steine hinwegziehen: Ihr Weg endet vor einem eigenen Stein oder auf einem gegnerischen, den sie dabei schlägt.

## Der König {König}

@ 8/8/8/8/3K4/8/8/8 | c5 d5 e5 c4 e4 c3 d3 e3 | | Der König auf d4 erreicht acht Felder.

Der König zieht ein Feld weit in jede Richtung. Er darf jedoch nie auf ein Feld ziehen, das ein gegnerischer Stein angreift, denn er darf sich nicht selbst ins Schach stellen. Deshalb können die beiden Könige auch nie direkt nebeneinanderstehen. Einmal in der Partie darf er zusammen mit einem Turm rochieren; davon handelt das nächste Kapitel.

## Die Dame {Dame}

@ 8/8/8/8/3Q4/8/8/8 | a4 b4 c4 e4 f4 g4 h4 d1 d2 d3 d5 d6 d7 d8 a1 b2 c3 e5 f6 g7 h8 a7 b6 c5 e3 f2 g1 | | Die Dame auf d4 beherrscht 27 Felder.

Die Dame ist die stärkste Figur. Sie zieht beliebig weit in gerader Linie (waagerecht, senkrecht und diagonal), solange der Weg frei ist. Gerade weil sie so viel kann, bringt man sie nicht zu früh ins Spiel: Sonst wird sie von leichteren Figuren mit Tempogewinn gejagt.

## Der Turm {Turm}

@ 8/8/8/8/3R4/8/8/8 | a4 b4 c4 e4 f4 g4 h4 d1 d2 d3 d5 d6 d7 d8 | | Der Turm auf d4 erreicht 14 Felder.

Der Turm zieht beliebig weit waagerecht oder senkrecht. Seine ganze Kraft entfaltet er auf offenen Linien und auf der siebten Reihe; im Endspiel ist er oft die wichtigste Figur.

## Der Läufer {Läufer}

@ 8/8/8/8/3B4/8/8/8 | a1 b2 c3 e5 f6 g7 h8 a7 b6 c5 e3 f2 g1 | | Der Läufer auf d4 erreicht 13 Felder, alle von derselben Farbe.

Der Läufer zieht beliebig weit diagonal. Er bleibt deshalb immer auf der Farbe, auf der er beginnt: Jeder Spieler hat einen weißfeldrigen und einen schwarzfeldrigen Läufer.

## Der Springer {Springer}

@ 8/8/8/8/3N4/8/8/8 | c6 e6 f5 f3 e2 c2 b3 b5 | | Der Springer auf d4 erreicht acht Felder.

Der Springer zieht in Form eines L: zwei Felder geradeaus und eines zur Seite. Als einzige Figur springt er über andere Steine hinweg, und mit jedem Zug wechselt er die Feldfarbe. Am Rand verliert er viel von seiner Kraft. Nicht umsonst heißt es: »Springer am Rand bringt Kummer und Schand«.

## Der Bauer {Bauer}

@ 8/8/3p1p2/4P3/8/8/3P4/8 | d3 d4 e6 d6 f6 | | Der Bauer d2 kann ein oder zwei Felder vorrücken; der Bauer e5 kann nach e6 ziehen oder auf d6 oder f6 schlagen.

Der Bauer zieht ein Feld geradeaus nach vorn, nie zurück. Aus seiner Grundstellung darf er auch zwei Felder auf einmal vorrücken. Er schlägt aber anders, als er zieht: schräg nach vorn auf eines der beiden Nachbarfelder. Steht ein Stein direkt vor ihm, ist er blockiert.

Was geschieht, wenn ein Bauer die letzte Reihe erreicht, und wie er im Vorbeigehen schlägt, erklärt das nächste Kapitel.

## Der Wert der Figuren {Figurenwert; Material; Qualität}

Für Tauschgeschäfte rechnet man grob in Bauerneinheiten:

| Figur | Wert |
| Bauer | 1 |
| Springer | 3 |
| Läufer | 3 |
| Turm | 5 |
| Dame | 9 |
| König | unbezahlbar |

Wer einen Turm gegen einen Läufer oder Springer gewinnt, gewinnt die *Qualität*. Die Zahlen sind nur ein Anhaltspunkt: Eine aktive Figur kann weit mehr wert sein als eine eingesperrte.

# Besondere Züge

Drei Regeln ergänzen die Gangarten: die Rochade, das Schlagen im Vorbeigehen und die Umwandlung.

## Die Rochade {Rochade; kurze Rochade; lange Rochade}

Einmal in der Partie dürfen König und Turm gemeinsam ziehen: Der König geht zwei Felder in Richtung des Turms, und der Turm springt auf das Feld, das der König dabei überquert hat. Nach der *kurzen Rochade* (0-0) steht der weiße König auf g1 und der Turm auf f1, nach der *langen Rochade* (0-0-0) der König auf c1 und der Turm auf d1. Für Schwarz gilt dasselbe auf der achten Reihe.

@s 4k3/8/8/8/8/8/PPP2PPP/R4RK1 | g1 f1 | | Nach der kurzen Rochade.
@s 4k3/8/8/8/8/8/PPP2PPP/2KR3R | c1 d1 | | Nach der langen Rochade.

Die Rochade ist nur erlaubt, wenn

- weder der König noch der beteiligte Turm schon gezogen haben,
- alle Felder zwischen König und Turm frei sind,
- der König nicht im Schach steht,
- der König kein Feld überquert oder betritt, das ein gegnerischer Stein angreift.

Der Turm dagegen darf angegriffen sein und bei der langen Rochade auch über ein angegriffenes Feld ziehen. In Marble Chess rochierst du, indem du den König zwei Felder weit oder direkt auf den Turm ziehst.

> Im Schach960 beginnen König und Türme auf anderen Feldern. Nach der Rochade stehen sie aber genau wie im klassischen Schach: der König auf g1 und der Turm auf f1 oder der König auf c1 und der Turm auf d1.

## Schlagen im Vorbeigehen {en passant; Schlagen im Vorbeigehen}

@ 4k3/8/8/3pP3/8/8/8/4K3 | d6 | e5d6 | Schwarz hat gerade d7-d5 gezogen. Weiß kann exd6 e.p. spielen und nimmt den Bauern d5 vom Brett.

Zieht ein Bauer aus der Grundstellung zwei Felder vor und landet dabei direkt neben einem gegnerischen Bauern, darf dieser ihn so schlagen, als wäre er nur ein Feld vorgerückt. Das geht nur im unmittelbar folgenden Zug; danach verfällt das Recht. In der Notation schreibt man oft »e.p.« für *en passant* dazu.

## Die Umwandlung {Umwandlung; Unterverwandlung}

@ 8/k3P3/8/8/8/8/8/4K3 | e8 | e7e8 | Der Bauer zieht nach e8 und wird zur Dame: e8=D.

Erreicht ein Bauer die letzte Reihe, wird er im selben Zug in eine Dame, einen Turm, einen Läufer oder einen Springer seiner Farbe umgewandelt. Der Spieler wählt frei, unabhängig davon, welche Figuren noch auf dem Brett stehen. Meist wählt man die Dame. Eine *Unterverwandlung* in einen Springer oder Turm kann nötig sein, um ein Patt zu vermeiden oder sofort mit Schach zu gewinnen. In Marble Chess schweben die vier Figuren zur Wahl über dem Bauern.

# Schach, Matt und Remis

## Schach {Schach}

Greift ein Stein den gegnerischen König an, steht dieser *im Schach*. Das Schach muss sofort aufgehoben werden, und zwar auf eine von drei Arten:

- der König zieht auf ein sicheres Feld,
- der angreifende Stein wird geschlagen,
- ein eigener Stein wird dazwischengestellt (gegen Springer und Bauern geht das nicht).

Ein Zug, der den eigenen König im Schach lässt oder hineinstellt, ist nicht erlaubt.

## Schachmatt {Schachmatt; Narrenmatt}

@ f2f3 e7e5 g2g4 d8h4 | | h4e1 | Narrenmatt: Die Dame auf h4 setzt den weißen König matt.

Lässt sich ein Schach auf keine dieser Arten aufheben, ist der König *schachmatt*, und die Partie ist verloren. Das kürzeste mögliche Matt ist das Narrenmatt nach nur zwei Zügen: 1.f3 e5 2.g4 Dh4#.

## Patt {Patt}

@ k7/8/1Q6/8/8/8/8/7K | | | Schwarz ist am Zug, steht nicht im Schach und kann nicht ziehen: patt.

Hat der Spieler am Zug keinen erlaubten Zug, steht aber nicht im Schach, ist er *patt*. Die Partie endet dann sofort remis, auch wenn der Gegner haushoch überlegen war. Gerade mit viel Material im Endspiel heißt es deshalb aufpassen.

## Remis {Remis; Stellungswiederholung; Fünfzig-Züge-Regel; ungenügendes Material}

Eine Partie endet unentschieden, wenn

- sich beide Spieler auf remis einigen,
- der Spieler am Zug patt ist,
- dieselbe Stellung zum dritten Mal mit demselben Spieler am Zug entsteht (dreifache Stellungswiederholung),
- beide Seiten in ihren letzten je fünfzig Zügen keinen Bauern gezogen und nichts geschlagen haben (Fünfzig-Züge-Regel),
- keine Seite mehr mattsetzen kann, etwa bei König gegen König oder bei König und Läufer oder Springer gegen König (ungenügendes Material).

Im Turnier muss man Wiederholung und Fünfzig-Züge-Regel beim Schiedsrichter beanspruchen; Marble Chess erkennt diese Fälle selbst und beendet die Partie.

## Zeitüberschreitung {Zeitüberschreitung; Bedenkzeit}

Wird mit Uhr gespielt, verliert, wessen Bedenkzeit zuerst abläuft. Es gibt eine Ausnahme: Kann der Gegner mit seinen verbliebenen Steinen auf keine Weise mehr mattsetzen, endet die Partie remis.

# Die Notation {Notation}

Mit der Notation lassen sich Partien aufschreiben, nachspielen und weitergeben. Heute ist überall die *algebraische Notation* üblich.

## Figuren und Felder {algebraische Notation}

Ein Zug wird durch die Figur und ihr Zielfeld beschrieben, etwa Sf3: Ein Springer zieht nach f3. Die Figuren kürzt man mit Großbuchstaben ab; Bauernzüge bekommen keinen Buchstaben, »e4« heißt also: Ein Bauer zieht nach e4.

| Figur | Deutsch | Englisch |
| König | K | K |
| Dame | D | Q |
| Turm | T | R |
| Läufer | L | B |
| Springer | S | N |

## Die Zeichen {Schlagzeichen; Schachgebot}

- **x** schlägt, etwa Lxf7. Ein schlagender Bauer nennt seine Linie: exd5
- **+** gibt Schach, etwa Dh5+
- **#** setzt matt, etwa Dxf7#
- **0-0** und **0-0-0** sind die kurze und die lange Rochade
- **e8=D** wandelt in eine Dame um
- **e.p.** steht für Schlagen im Vorbeigehen

Können zwei gleiche Steine auf dasselbe Feld ziehen, nennt man zusätzlich die Linie oder Reihe, von der der Zug ausgeht: Sbd2 heißt, der Springer von der b-Linie zieht nach d2; T1e2, der Turm von der ersten Reihe zieht nach e2.

## Bewertungszeichen {Bewertungszeichen}

Kommentatoren bewerten Züge mit Satzzeichen:

| Zeichen | Bedeutung |
| ! | guter Zug |
| !! | glänzender Zug |
| ? | Fehler |
| ?? | grober Fehler, ein Patzer |
| !? | interessanter Zug |
| ?! | zweifelhafter Zug |

Die Analyse in Marble Chess markiert Ungenauigkeiten mit ?!, Fehler mit ? und Patzer mit ??.

## Eine Partie lesen {Partieformular; Schäfermatt}

Die Züge werden paarweise nummeriert, erst der weiße, dann der schwarze. Ein berühmtes Beispiel ist das Schäfermatt, auf das schon viele Anfänger hereingefallen sind:

1.e4 e5 2.Lc4 Sc6 3.Dh5 Sf6?? 4.Dxf7#

@ e2e4 e7e5 f1c4 b8c6 d1h5 g8f6 h5f7 | | | Nach 4.Dxf7# kann der König die Dame nicht schlagen, denn der Läufer c4 deckt sie.

Am Brett schreiben beide Spieler die Partie auf einem *Partieformular* mit, so wie der Stift in Marble Chess jeden Zug auf das Blatt neben dem Brett schreibt.

## PGN und FEN {PGN; FEN}

Am Computer speichert man Partien meist im Format *PGN* (Portable Game Notation): erst Kopfzeilen wie \`[White "Morphy"]\` und \`[Result "1-0"]\`, dann die Züge in englischer Notation. Eine einzelne Stellung beschreibt die *FEN* (Forsyth-Edwards-Notation) in einer Zeile, zum Beispiel die Grundstellung:

\`rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1\`

Im Archiv von Marble Chess kannst du PGN-Partien importieren und jede Partie als PGN kopieren; im Stellungseditor gibst du eine FEN ein.

# Am Brett

Wer im Verein oder im Turnier spielt, begegnet einigen Regeln und Gepflogenheiten, die über die Gangarten hinausgehen.

## Berührt, geführt {berührt, geführt; j'adoube}

Wer am Zug ist und absichtlich einen eigenen Stein berührt, muss mit ihm ziehen; wer einen gegnerischen berührt, muss ihn schlagen, sofern das möglich ist. Ein losgelassener Stein steht. Will man einen Stein nur zurechtrücken, kündigt man das vorher an: »Ich rücke zurecht« oder französisch *j'adoube*.

## Die Schachuhr {Schachuhr; Inkrement; Blitzschach; Schnellschach}

Im Turnier hat jeder Spieler eine eigene Bedenkzeit. Nach dem Zug drückt man mit derselben Hand die Uhr; damit läuft die Zeit des Gegners. Bei einem *Inkrement*, etwa »15+10«, bekommt man nach jedem Zug zusätzliche Sekunden gutgeschrieben. Man unterscheidet Bullet (unter drei Minuten), Blitzschach (bis zehn Minuten), Schnellschach (bis unter einer Stunde) und klassische Partien, die mehrere Stunden dauern können.

## Fairness {Etikette; Remisangebot; Aufgabe}

- Vor und nach der Partie gibt man sich die Hand.
- Während der Partie spricht man nicht mit dem Gegner und stört ihn nicht.
- Hilfsmittel wie Bücher, Notizen oder Computer sind tabu.
- Ein Remisangebot macht man, nachdem man gezogen und bevor man die Uhr gedrückt hat.
- Wer aufgeben will, sagt es oder legt den eigenen König um.
- Ein regelwidriger Zug wird zurückgenommen; im Turnier gibt es dafür Zeitstrafen, und beim zweiten Mal ist die Partie verloren.

# Eröffnungen {Eröffnung}

Die Eröffnung ist die Phase, in der beide Seiten ihre Figuren ins Spiel bringen. Wichtiger als auswendig gelernte Zugfolgen sind ihre Grundsätze; wer sie versteht, findet sich auch in unbekannten Stellungen zurecht.

## Grundsätze {Entwicklung; Zentrum}

- Besetze oder kontrolliere das Zentrum, die Felder e4, d4, e5 und d5.
- Entwickle zuerst Springer und Läufer, und ziehe jede Figur möglichst nur einmal.
- Bringe deinen König mit der Rochade in Sicherheit.
- Hole die Dame nicht zu früh heraus.
- Verbinde die Türme und stelle sie auf offene Linien.
- Schlage keinen Bauern um jeden Preis, wenn der Gegner dafür an Entwicklung gewinnt.

Jede Eröffnung hat einen Code der *Encyclopaedia of Chess Openings* (ECO), etwa C60 für die Spanische Partie. Im Anhang stehen alle Eröffnungen mit ihren Codes.

## Offene Spiele {Offene Spiele; Italienische Partie; Spanische Partie; Königsgambit}

Nach 1.e4 e5 entstehen *offene Spiele* mit schnellem Figurenspiel.

**Italienische Partie** (C50): 1.e4 e5 2.Sf3 Sc6 3.Lc4. Der Läufer zielt auf f7, den schwächsten Punkt im schwarzen Lager. Sie zählt zu den ältesten Eröffnungen und wird ruhig gespielt, als Giuoco Piano, oder scharf, etwa im Evans-Gambit mit 3…Lc5 4.b4.

**Spanische Partie** (C60): 1.e4 e5 2.Sf3 Sc6 3.Lb5. Benannt nach Ruy López de Segura. Weiß setzt den Verteidiger des Bauern e5 unter Druck; die Spanische gehört bis heute zu den am tiefsten erforschten Eröffnungen.

@s e2e4 e7e5 g1f3 b8c6 f1c4 | | | Italienische Partie
@s e2e4 e7e5 g1f3 b8c6 f1b5 | | | Spanische Partie

**Schottische Partie** (C44): 1.e4 e5 2.Sf3 Sc6 3.d4 öffnet sofort das Zentrum.

**Russische Verteidigung** (C42): 1.e4 e5 2.Sf3 Sf6. Schwarz greift sofort zurück an; solide und schwer zu knacken.

**Königsgambit** (C30): 1.e4 e5 2.f4. Weiß opfert einen Bauern für schnelle Entwicklung und Angriff auf f7. Es war die Eröffnung der Romantiker des 19. Jahrhunderts.

## Halboffene Spiele {Halboffene Spiele; Sizilianische Verteidigung; Französische Verteidigung; Caro-Kann-Verteidigung}

Antwortet Schwarz auf 1.e4 nicht mit 1…e5, spricht man von *halboffenen Spielen*.

**Sizilianische Verteidigung** (B20): 1.e4 c5. Die beliebteste Antwort auf 1.e4: Schwarz kämpft mit einem Flügelbauern um d4, die Stellung wird unsymmetrisch, und beide Seiten spielen auf Gewinn.

**Französische Verteidigung** (C00): 1.e4 e6 2.d4 d5. Solide, mit einer festen Bauernkette; der Läufer c8 bleibt allerdings oft lange eingesperrt.

@s e2e4 c7c5 | | | Sizilianische Verteidigung
@s e2e4 e7e6 d2d4 d7d5 | | | Französische Verteidigung

**Caro-Kann-Verteidigung** (B10): 1.e4 c6, meist gefolgt von 2.d4 d5. Ähnlich fest wie die Französische, doch der Läufer c8 kommt vor …e6 ins Spiel.

**Skandinavische Verteidigung** (B01): 1.e4 d5 greift den Bauern e4 sofort an.

**Aljechin-Verteidigung** (B02): 1.e4 Sf6 lockt die weißen Bauern nach vorn, um sie später anzugreifen.

**Pirc-Verteidigung** (B07): 1.e4 d6 2.d4 Sf6 3.Sc3 g6. Schwarz überlässt Weiß zunächst das Zentrum und greift es später an.

## Geschlossene Spiele {Geschlossene Spiele; Damengambit; Slawische Verteidigung}

Nach 1.d4 d5 spricht man von *geschlossenen Spielen*: Die Bauernstruktur ist fester, der Kampf langsamer und strategischer.

**Damengambit** (D06): 1.d4 d5 2.c4. Weiß bietet einen Bauern an, um das schwarze Zentrum zu untergraben. Nimmt Schwarz an (2…dxc4, D20), gewinnt Weiß den Bauern meist bald zurück; abgelehnt wird das Gambit klassisch mit 2…e6 (D30) oder slawisch mit 2…c6 (D10).

@s d2d4 d7d5 c2c4 | | | Damengambit
@s d2d4 d7d5 c2c4 c7c6 | | | Slawische Verteidigung

**Londoner System**: 1.d4 mit Lf4, e3, Sf3 und c3. Ein bequemer Aufbau, den Weiß gegen fast jede Antwort spielen kann.

## Indische Verteidigungen {Indische Verteidigungen; Königsindische Verteidigung; Nimzowitsch-Indische Verteidigung; Grünfeld-Indische Verteidigung}

Auf 1.d4 antwortet Schwarz heute oft mit 1…Sf6. Statt das Zentrum mit Bauern zu besetzen, kontrolliert er es zunächst mit Figuren.

**Königsindische Verteidigung** (E61): 1.d4 Sf6 2.c4 g6 3.Sc3 Lg7. Schwarz lässt Weiß ein großes Zentrum bauen und greift es später mit …e5 oder …c5 an; oft greifen beide Seiten auf entgegengesetzten Flügeln an.

**Nimzowitsch-Indische Verteidigung** (E20): 1.d4 Sf6 2.c4 e6 3.Sc3 Lb4. Schwarz fesselt den Springer und kämpft um das Feld e4.

@s d2d4 g8f6 c2c4 g7g6 b1c3 f8g7 | | | Königsindische Verteidigung
@s d2d4 g8f6 c2c4 e7e6 b1c3 f8b4 | | | Nimzowitsch-Indische Verteidigung

**Grünfeld-Indische Verteidigung** (D80): 1.d4 Sf6 2.c4 g6 3.Sc3 d5. Schwarz greift das weiße Zentrum sofort mit Bauern und Figuren an.

**Damenindische Verteidigung** (E12): 1.d4 Sf6 2.c4 e6 3.Sf3 b6.

**Holländische Verteidigung** (A80): 1.d4 f5 kämpft mit dem f-Bauern um das Feld e4.

**Benoni-Verteidigung** (A60): 1.d4 Sf6 2.c4 c5 3.d5 e6. Unsymmetrisch und kämpferisch.

## Flankeneröffnungen {Flankeneröffnungen; Englische Eröffnung; Réti-Eröffnung}

Nicht jede Eröffnung beginnt mit einem Zentrumsbauern.

**Englische Eröffnung** (A10): 1.c4 kontrolliert d5 von der Seite und führt oft zu Stellungen mit vertauschten Farben, etwa einer Sizilianischen mit Weiß.

**Réti-Eröffnung** (A09): 1.Sf3 d5 2.c4. Weiß greift das schwarze Zentrum vom Flügel aus an.

**Königsindischer Angriff** (A07): Sf3, g3, Lg2, 0-0, d3 und e4. Ein Aufbau, der gegen fast alles funktioniert.

## Gambits {Gambit}

Ein *Gambit* ist eine Eröffnung, in der man Material opfert, meist einen Bauern, um schneller zu entwickeln oder anzugreifen. Berühmt sind das Königsgambit, das Evans-Gambit und das Schottische Gambit. Das Damengambit ist dagegen kein echtes Opfer, weil Weiß den Bauern fast immer zurückgewinnt.

# Strategie {Strategie}

Strategie heißt: einen Plan haben. Ein Bonmot, das Savielly Tartakower zugeschrieben wird, sagt es so: Taktik bedeutet zu wissen, was zu tun ist, wenn es etwas zu tun gibt; Strategie bedeutet zu wissen, was zu tun ist, wenn es nichts zu tun gibt.

## Das Zentrum {Zentrum; Raumvorteil}

Wer das Zentrum beherrscht, hat mehr Raum und bringt seine Figuren schneller auf beide Flügel. Figuren in der Mitte sind beweglicher: Ein Springer auf e5 erreicht acht Felder, einer auf a1 nur zwei. Mehr Raum heißt auch, dass der Gegner seine Figuren schlechter umgruppieren kann.

## Königssicherheit {Königssicherheit}

In Eröffnung und Mittelspiel ist ein König in der Brettmitte gefährdet. Nach der Rochade schützen ihn seine Bauern. Ziehe sie nicht ohne Grund vor, denn jeder Bauernzug schafft Löcher, in die feindliche Figuren eindringen können. Erst im Endspiel, wenn die Damen getauscht sind, wird der König zu einer starken, aktiven Figur.

## Die Bauernstruktur {Bauernstruktur; Doppelbauer; isolierter Bauer; rückständiger Bauer; Freibauer}

@ 8/5ppp/3p4/P7/4P3/2P5/2P3PP/8 | a5 c2 c3 e4 | | Weiß hat einen Freibauern auf a5, Doppelbauern auf c2 und c3 und einen isolierten Bauern auf e4.

»Die Bauern sind die Seele des Schachspiels«, schrieb François-André Danican Philidor 1749. Weil Bauern nicht zurückziehen können, bleibt jede Bauernstruktur lange bestehen und bestimmt die Pläne beider Seiten.

- *Doppelbauern* stehen auf derselben Linie hintereinander und können sich nicht gegenseitig decken.
- Ein *isolierter Bauer* hat keine eigenen Bauern auf den Nachbarlinien; er muss von Figuren geschützt werden.
- Ein *rückständiger Bauer* ist hinter seinen Nachbarn zurückgeblieben; das Feld vor ihm wird oft zum Stützpunkt des Gegners.
- Ein *Freibauer* hat keine gegnerischen Bauern mehr vor sich, weder auf seiner Linie noch auf den Nachbarlinien. Freibauern müssen laufen!

## Gute und schlechte Läufer {schlechter Läufer; Läuferpaar}

Ein Läufer, dessen eigene Bauern auf seiner Feldfarbe festgelegt sind, ist *schlecht*: Er beißt auf Granit. Stelle deine Bauern deshalb eher auf die Farbe, die dein Läufer nicht beherrscht. Beide Läufer zusammen, das *Läuferpaar*, sind in offenen Stellungen oft stärker als Läufer und Springer.

## Springer und Vorposten {Vorposten}

@ r4rk1/pp3ppp/3p4/3N4/4P3/8/PPP2PPP/R4RK1 | d5 | | Der Springer auf d5 steht auf einem Vorposten: Der Bauer e4 deckt ihn, und kein schwarzer Bauer kann ihn vertreiben.

Springer brauchen feste Stützpunkte. Ein *Vorposten* ist ein Feld in der gegnerischen Hälfte, das ein eigener Bauer deckt und das kein gegnerischer Bauer mehr angreifen kann. Für einen Springer ist das der ideale Platz.

## Türme und offene Linien {offene Linie; siebte Reihe}

Türme brauchen offene Linien, also Linien ohne Bauern. Von dort dringen sie oft auf die siebte Reihe ein, wo sie Bauern angreifen und den gegnerischen König auf der Grundreihe einsperren. Zwei Türme auf der siebten Reihe entscheiden die Partie häufig.

## Tausch und Plan {Abtausch; Plan}

Wer mehr Material hat, sollte Figuren tauschen, aber keine Bauern: Je leerer das Brett, desto deutlicher zählt der Vorteil. Wer im Nachteil ist, vermeidet den Tausch und sucht Verwicklungen. Jeder Zug sollte einem Plan dienen: eine Schwäche schaffen und angreifen, eine Linie öffnen, die eigenen Figuren verbessern. Die Frage »Welche ist meine schlechteste Figur?« führt oft zum besten Zug.

## Das Endspiel {Endspiel; Opposition; Quadratregel}

@ 8/8/4k3/8/4K3/8/8/8 | e5 | | Opposition: Wer hier am Zug ist, muss den anderen König vorbeilassen.

Im Endspiel gelten eigene Gesetze:

- Der König wird zur Kampffigur: Führe ihn ins Zentrum.
- *Opposition*: Stehen sich die Könige mit einem Feld Abstand gegenüber, muss der Spieler am Zug ausweichen; der andere hat die Opposition. Sie entscheidet viele Bauernendspiele.
- *Quadratregel*: Ein Freibauer läuft ungehindert zur Dame, wenn der gegnerische König das Quadrat zwischen dem Bauern und seinem Umwandlungsfeld nicht mehr betreten kann.
- Türme gehören hinter Freibauern, hinter die eigenen wie hinter die gegnerischen.

## Die Grundmatts {Grundmatt; Turmmatt}

@ R3k3/8/4K3/8/8/8/8/8 | | | Turmmatt: Der Turm beherrscht die achte Reihe, der weiße König nimmt die Fluchtfelder.

Mit König und Dame oder König und Turm gegen den einzelnen König muss man mattsetzen können: den gegnerischen König Schritt für Schritt an den Rand drängen, den eigenen König heranführen und dann zuschlagen. Mit zwei Läufern oder mit Läufer und Springer geht es auch, ist aber schwieriger; zwei Springer allein können kein Matt erzwingen.

# Taktik {Taktik}

Die meisten Partien werden durch Taktik entschieden: kurze, erzwungene Zugfolgen, die Material gewinnen oder mattsetzen. Die folgenden Motive solltest du kennen und nach jedem Zug des Gegners nach ihnen Ausschau halten.

## Die Gabel {Gabel; Doppelangriff}

@ r3k3/2N5/8/8/8/8/8/4K3 | | c7e8 c7a8 | Der Springer auf c7 greift König und Turm zugleich an. Nach dem Königszug fällt der Turm.

Ein Stein greift zwei gegnerische gleichzeitig an; der Gegner kann nur einen retten. Besonders gefürchtet ist die Springergabel, aber auch Bauern, Damen und Könige gabeln.

## Die Fesselung {Fesselung}

@ 4k3/8/2n5/1B6/8/8/8/4K3 | | b5e8 | Der Läufer b5 fesselt den Springer c6 an den König.

Ein Stein kann nicht ziehen, ohne einen wertvolleren Stein hinter sich preiszugeben. Steht dahinter der König, ist die Fesselung absolut: Der gefesselte Stein darf überhaupt nicht ziehen.

## Der Spieß {Spieß}

@ 7q/8/8/4k3/8/8/1B6/4K3 | | b2h8 | Nach Lb2+ muss der König die Diagonale verlassen, und der Läufer schlägt die Dame auf h8.

Das Gegenstück zur Fesselung: Der wertvollere Stein steht vorn, muss ausweichen, und der Stein dahinter geht verloren.

## Abzug und Doppelschach {Abzugsangriff; Abzugsschach; Doppelschach}

@ 3qk3/8/8/8/4N3/8/8/4RK2 | | e4f6 e1e8 | Sf6+ ist ein Doppelschach: Springer und Turm geben zugleich Schach, der König muss ziehen.

Zieht ein Stein weg und gibt dabei die Linie eines anderen eigenen Steins frei, entsteht ein *Abzugsangriff*: zwei Drohungen mit einem Zug. Greift der freigegebene Stein den König an, spricht man von *Abzugsschach*. Geben beide Steine Schach, ist es ein *Doppelschach*: Dagegen hilft nur noch ein Königszug.

## Ablenkung und Hinlenkung {Ablenkung; Hinlenkung; Überlastung}

Eine *Ablenkung* lockt einen Verteidiger von seiner Aufgabe weg, etwa mit einem Opfer, das er annehmen muss. Eine *Hinlenkung* zwingt einen gegnerischen Stein auf ein ungünstiges Feld, oft den König in ein Mattnetz. Muss ein Stein zwei Aufgaben zugleich erfüllen, ist er *überlastet* und kann meist nur eine davon erfüllen.

## Der Zwischenzug {Zwischenzug}

Statt die erwartete Antwort sofort zu spielen, etwa das Zurückschlagen, schiebt man einen stärkeren Zug dazwischen: meist ein Schach oder eine Drohung, die der Gegner beachten muss. Wer nach Zwischenzügen sucht, findet oft Wendungen, die der Gegner übersehen hat.

## Typische Mattbilder {Grundreihenmatt; ersticktes Matt}

@s 3R2k1/5ppp/8/8/8/8/8/6K1 | | | Grundreihenmatt: Td8#
@s 6rk/5Npp/8/8/8/8/8/6K1 | | | Ersticktes Matt: Sf7#

Manche Mattbilder kehren immer wieder:

- *Grundreihenmatt*: Der König ist hinter seinen eigenen Bauern eingesperrt, ein Turm oder die Dame setzt auf der Grundreihe matt.
- *Ersticktes Matt*: Ein Springer setzt einen König matt, den seine eigenen Steine umstellen.

## Das Opfer {Opfer; Kombination; Opernpartie}

@ e2e4 e7e5 g1f3 d7d6 d2d4 c8g4 d4e5 g4f3 d1f3 d6e5 f1c4 g8f6 f3b3 d8e7 b1c3 c7c6 c1g5 b7b5 c3b5 c6b5 c4b5 b8d7 e1c1 a8d8 d1d7 d8d7 h1d1 e7e6 b5d7 f6d7 b3b8 d7b8 d1d8 | | | Die Opernpartie endete mit 16.Db8+ Sxb8 17.Td8#.

Eine *Kombination* verbindet mehrere Motive, oft mit einem *Opfer*: Man gibt Material bewusst her, um mehr zurückzubekommen oder mattzusetzen. Das berühmteste Beispiel spielte Paul Morphy 1858 in einer Loge der Pariser Oper gegen den Herzog Karl von Braunschweig und den Grafen Isouard: Nach einem Damenopfer setzte er mit seinem letzten Turm matt.

# Geschichte des Schachs {Geschichte des Schachs}

## Ursprünge {Chaturanga; Schatrandsch}

Die ältesten sicheren Spuren des Schachspiels führen ins Indien des 6. Jahrhunderts. Das *Chaturanga* bildete die vier Truppenteile eines Heeres nach: Fußsoldaten, Reiterei, Elefanten und Streitwagen. In Persien hieß das Spiel *Schatrandsch*, und nach der arabischen Eroberung Persiens verbreitete es sich in der ganzen islamischen Welt. Aus dem persischen *Schah*, dem König, wurde unser Wort Schach, aus *Schah mat*, »der König ist hilflos«, das Schachmatt.

## Das Mittelalter {Mittelalter}

Um das Jahr 1000 war das Spiel über das maurische Spanien und über Italien nach Europa gelangt; bald spielte man es an Fürstenhöfen und in Klöstern. Die Figuren waren noch schwach: Der Vorgänger der Dame, der Wesir, zog nur ein Feld schräg, und der Läufer, damals ein Elefant, sprang genau zwei Felder diagonal. Eine Partie konnte sich deshalb über Stunden hinziehen.

## Die neue Dame {Lucena; Ruy López}

Gegen Ende des 15. Jahrhunderts änderten sich in Spanien und Italien die Regeln: Dame und Läufer erhielten ihre heutige weite Gangart. Das Spiel wurde schneller und angriffslustiger; in Italien sprach man vom Schach *alla rabiosa*, mit der »rasenden« Dame. 1497 erschien in Salamanca das Lehrbuch von Luis Ramírez de Lucena, 1561 das des Priesters Ruy López de Segura, nach dem die Spanische Partie benannt ist. Rochade und Schlagen im Vorbeigehen setzten sich in den folgenden Jahrhunderten durch.

## Kaffeehäuser und Meister {Philidor; Café de la Régence}

Im 18. Jahrhundert wurde das Café de la Régence in Paris zum Mittelpunkt der Schachwelt. Dort spielte François-André Danican Philidor, Opernkomponist und stärkster Spieler seiner Zeit. Sein Buch *L'Analyze des échecs* von 1749 erkannte als erstes die strategische Bedeutung der Bauern.

## Das romantische Zeitalter {Anderssen; Morphy; Staunton-Figuren}

1851 fand in London das erste internationale Turnier statt; es gewann Adolf Anderssen aus Breslau. Im selben Jahr spielte er die »Unsterbliche Partie« gegen Lionel Kieseritzky, in der er einen Läufer, beide Türme und die Dame opferte. 1858 reiste der junge Amerikaner Paul Morphy nach Europa und besiegte die führenden Meister. Seit 1849 werden Schachfiguren nach dem Muster gefertigt, das Nathaniel Cooke entwarf und der englische Meister Howard Staunton bekannt machte; diese *Staunton-Figuren* sind bis heute der Standard.

## Die Weltmeister {Weltmeister; Steinitz; Lasker}

1886 gewann Wilhelm Steinitz gegen Johannes Zukertort den ersten offiziellen Wettkampf um die Weltmeisterschaft. Steinitz begründete das positionelle Denken: Ein Angriff muss auf Vorteilen in der Stellung beruhen. Sein Nachfolger Emanuel Lasker hielt den Titel 27 Jahre lang, länger als jeder andere.

| Jahr | Weltmeister |
| 1886 | Wilhelm Steinitz |
| 1894 | Emanuel Lasker |
| 1921 | José Raúl Capablanca |
| 1927 | Alexander Aljechin |
| 1935 | Max Euwe |
| 1937 | Alexander Aljechin |
| 1948 | Michail Botwinnik |
| 1957 | Wassili Smyslow |
| 1958 | Michail Botwinnik |
| 1960 | Michail Tal |
| 1961 | Michail Botwinnik |
| 1963 | Tigran Petrosjan |
| 1969 | Boris Spasski |
| 1972 | Bobby Fischer |
| 1975 | Anatoli Karpow |
| 1985 | Garri Kasparow |
| 2000 | Wladimir Kramnik |
| 2007 | Viswanathan Anand |
| 2013 | Magnus Carlsen |
| 2023 | Ding Liren |
| 2024 | Gukesh Dommaraju |

Die Tabelle nennt das Jahr, in dem der Titel gewonnen wurde. Von 1993 bis 2006 war der Titel gespalten; sie folgt bis zur Wiedervereinigung der klassischen Linie.

## Das 20. Jahrhundert {FIDE; Schacholympiade; Hypermoderne; Elo-Zahl}

1924 wurde in Paris der Weltschachbund FIDE gegründet. 1927 fand in London die erste offizielle Schacholympiade statt, und Vera Menchik wurde die erste Weltmeisterin. Die »Hypermodernen« um Aron Nimzowitsch und Richard Réti zeigten, dass man das Zentrum auch aus der Ferne beherrschen kann. Nach dem Zweiten Weltkrieg prägte die sowjetische Schachschule das Spiel über Jahrzehnte; 1972 durchbrach Bobby Fischer ihre Vorherrschaft in einem Wettkampf in Reykjavík, den die ganze Welt verfolgte. Seit 1970 misst die FIDE die Spielstärke mit der *Elo-Zahl*, benannt nach dem Physiker Arpad Elo.

## Mensch und Maschine {Computerschach; Deep Blue; AlphaZero}

Um 1950 beschrieben Claude Shannon und Alan Turing, wie ein Computer Schach spielen könnte; Turing rechnete sein Programm noch von Hand auf Papier durch. 1997 besiegte der IBM-Rechner Deep Blue den Weltmeister Garri Kasparow in einem Wettkampf über sechs Partien. Heute spielen Schachprogramme weit stärker als jeder Mensch; seit AlphaZero (2017) lernen sie mit neuronalen Netzen. Für Spieler aller Stärken sind sie unentbehrliche Trainingspartner geworden, so wie die Analyse in Marble Chess.

## Schach heute {Schach960; Online-Schach}

1996 stellte Bobby Fischer eine Variante mit 960 möglichen Grundstellungen vor, in der auswendig gelernte Eröffnungen nichts nützen: das *Schach960*, das du auch in Marble Chess wählen kannst. Seit der Pandemie 2020 und der Fernsehserie »Das Damengambit« spielen so viele Menschen Schach wie nie zuvor, die meisten online. Magnus Carlsen erreichte 2014 eine Elo-Zahl von 2882, mehr als je ein Spieler vor ihm; Judit Polgár stieß als bislang einzige Frau unter die besten zehn der Welt vor. 2024 wurde der Inder Gukesh Dommaraju mit 18 Jahren der jüngste Weltmeister der Geschichte.
`,

  ecoIntro: `
Die *Encyclopaedia of Chess Openings* ordnet alle Eröffnungen in fünf Bände mit Codes von A00 bis E99:

| Band | Inhalt |
| A | Flankeneröffnungen, seltene Antworten auf 1.d4, Benoni und Holländisch |
| B | Halboffene Spiele außer der Französischen |
| C | Offene Spiele und die Französische Verteidigung |
| D | Geschlossene Spiele und Grünfeld-Indisch |
| E | Indische Verteidigungen |

Auf den folgenden Seiten stehen alle {n} Eröffnungsfamilien, die Marble Chess erkennt, mit ihren Codes, der Zugfolge ihrer Grundform und der Zahl ihrer benannten Varianten. Die Namen folgen, wie international üblich, dem Englischen.
`,
};
