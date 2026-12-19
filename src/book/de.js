// Die Bücher der Bibliothek, deutsch. Auszeichnung: siehe parse() in markup.js. Die ECO-Codes prüft test/engine.test.js.
export default {
  contents: 'Inhalt',
  index: 'Register',
  appendix: 'Anhang',
  diagram: 'Diagramm',
  volume: 'Band',
  lines: 'Varianten: {n}',
  pieces: 'K D T L S',
  play: 'Gegen den Computer ausspielen',
  replay: 'Auf dem Brett nachspielen',
  solve: 'Lösen',
  board: 'Auf dem Brett ansehen',
  peek: 'Diagramm zeigen',
  // what the analysis names in a move: the book and the index term that explain it (book.js motifPage)
  motifs: { mate: ['tactics', 'Mattbild'], fork: ['tactics', 'Gabel'], loose: ['tactics', 'lose Figur'], hung: ['basics', 'hängende Figur'],
    // the endings the analysis names (engine/analysis.js endingOf)
    pawns: ['endgame', 'Bauernendspiel'], square: ['endgame', 'Quadratregel'], opposition: ['endgame', 'Opposition'],
    edgePawn: ['endgame', 'Randbauer'], queenMate: ['endgame', 'Damenmatt'], rookMate: ['endgame', 'Turmmatt'], twoBishops: ['endgame', 'Läuferpaar'],
    twoKnights: ['endgame', 'zwei Springer'], bishopKnight: ['endgame', 'Läufer und Springer'], minor: ['endgame', 'Leichtfigurenendspiel'],
    bishopVsKnight: ['endgame', 'Läufer gegen Springer'], oppositeBishops: ['endgame', 'ungleichfarbige Läufer'],
    knights: ['endgame', 'Springerendspiel'], rooks: ['endgame', 'Turmendspiel'], lucena: ['endgame', 'Lucena-Stellung'],
    philidor: ['endgame', 'Philidor-Stellung'], cutOff: ['endgame', 'abgeschnittener König'], rookPawn: ['endgame', 'Turm gegen Bauer'],
    rookUp: ['endgame', 'Mehrbauer'], queenPawn: ['endgame', 'Dame gegen Bauer'], queenRook: ['endgame', 'Dame gegen Turm'],
    rookBishop: ['endgame', 'Turm gegen Läufer'], rookKnight: ['endgame', 'Turm gegen Springer'], wrongBishop: ['endgame', 'falscher Läufer'],
    insufficient: ['endgame', 'ungenügendes Material'], queens: ['endgame', 'Damenendspiel'],
  },
  mine: { games: 'Deine Partien: {n} · {p} %', none: 'Noch nicht gespielt', play: 'Spielen mit', learn: 'Üben mit', playHint: 'Eine Partie gegen den Computer, die mit dieser Eröffnung beginnt', learnHint: 'Der Eröffnungstrainer zeigt dir die Züge und fragt sie dann ab. Die Linie kommt in dein Repertoire und kehrt im Training wieder.', drop: 'Im Repertoire – anklicken, um die Linie herauszunehmen', white: 'Weiß', black: 'Schwarz' },

  // the index's cross references: a word that is no term points to the terms it is under ("siehe"), a term to related
  // ones ("siehe auch"); each target is a term of some book (test/engine.test.js)
  see: 'siehe', seeAlso: 'siehe auch',
  aliases: {
    'Matt': 'Schachmatt', 'Unentschieden': 'Remis', 'Uhr': 'Schachuhr', 'Wiederholung': 'Stellungswiederholung', 'Isolani': 'isolierter Bauer',
    'gefesselte Figur': 'Fesselung', 'Damenopfer': 'Opfer', 'Abzug': 'Abzugsangriff; Abzugsschach', 'Mittelspiel': 'Taktik; Strategie',
    'Mattbilder': 'Grundmatt; Grundreihenmatt; ersticktes Matt', 'Rochade': 'kurze Rochade; lange Rochade', 'Doppelangriff': 'Gabel',
    'Schachgebot': 'Schach', 'Schlagen im Vorbeigehen': 'en passant', 'König': 'Königssicherheit; Königsjagd', 'Dame': 'Damenmatt',
    'Turm': 'Turmendspiel; Turmmatt', 'Läufer': 'Läuferpaar; schlechter Läufer; falscher Läufer', 'Springer': 'Gabel; Vorposten',
    'Bauer': 'Freibauer; Doppelbauer; isolierter Bauer; rückständiger Bauer; Randbauer', 'Luis Ramírez de Lucena': 'Lucena-Stellung',
    'Philidor': 'Philidor-Stellung', 'Ruy López de Segura': 'Spanische Partie',
  },

  books: {
    rules: {
      title: 'Die Schachregeln',
      subtitle: 'Das kleine Regelheft',
      short: 'Regeln',
      preface: `
# Vorwort

Dieses Heft fasst die Regeln des Schachspiels auf wenigen Seiten zusammen, so wie sie der Weltschachbund FIDE festlegt. Es ist zum schnellen Nachschlagen gedacht; ausführlich und mit vielen Beispielen erklärt sie das Buch *Grundlagen des Schachs*.
`,
      text: `
# Das Spiel {Schachregeln}

## Brett und Steine {Grundstellung}

@s rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR | | | Die Grundstellung.

Gespielt wird auf einem Brett aus 64 hellen und dunklen Feldern, das so liegt, dass jeder Spieler rechts unten ein helles Feld hat. Jeder Spieler hat 16 Steine: einen König, eine Dame, zwei Türme, zwei Läufer, zwei Springer und acht Bauern. Die Dame steht zu Beginn auf dem Feld ihrer eigenen Farbe.

## Der Ablauf {Zug}

Weiß beginnt, danach ziehen die Spieler abwechselnd. Jeder Zug bewegt genau einen Stein, nur die Rochade bewegt zwei. Wer am Zug ist, muss ziehen, auch wenn ihm jeder Zug schadet.

## Das Ziel {Ziel des Spiels}

Ziel ist es, den gegnerischen König mattzusetzen: Er wird angegriffen und kann dem Angriff auf keine Weise entgehen. Eine Partie endet außerdem durch Aufgabe, durch Zeitüberschreitung oder unentschieden, also remis.

# Die Gangarten {Gangart}

| Stein | Zug |
| König | ein Feld in jede Richtung |
| Dame | beliebig weit gerade oder schräg |
| Turm | beliebig weit gerade |
| Läufer | beliebig weit schräg |
| Springer | zwei Felder gerade und eins zur Seite |
| Bauer | ein Feld vorwärts, beim ersten Zug auch zwei |

Nur der Springer darf über andere Steine springen; alle anderen brauchen freie Bahn. Geschlagen wird, indem ein Stein auf das Feld eines gegnerischen zieht, der dann vom Brett kommt. Der Bauer schlägt anders, als er zieht: ein Feld schräg nach vorn. Eigene Steine kann man nicht schlagen, den gegnerischen König auch nicht: Er wird mattgesetzt.

# Besondere Züge

## Die Rochade {Rochade}

@s 4k3/8/8/8/8/8/8/R3K2R | g1 c1 | | Der König zieht zwei Felder, der Turm springt über ihn.

Einmal in der Partie ziehen König und Turm gemeinsam: Der König geht zwei Felder auf den Turm zu, und der Turm stellt sich auf das Feld, das der König überquert hat. Erlaubt ist das nur, wenn

- König und Turm noch nicht gezogen haben,
- zwischen ihnen kein Stein steht,
- der König nicht im Schach steht und kein angegriffenes Feld überquert oder betritt.

## Schlagen im Vorbeigehen {en passant}

@s 4k3/8/8/3pP3/8/8/8/4K3 w - d6 0 1 | d6 | e5d6 | Schwarz hat d7-d5 gezogen; Weiß schlägt exd6 im Vorbeigehen.

Zieht ein Bauer aus der Grundstellung zwei Felder vor und landet direkt neben einem gegnerischen Bauern, darf dieser ihn im unmittelbar folgenden Zug so schlagen, als wäre er nur ein Feld gezogen. Der schlagende Bauer landet auf dem übersprungenen Feld, der geschlagene verschwindet vom Brett. Wer die Gelegenheit nicht sofort nutzt, verliert sie.

## Die Umwandlung {Umwandlung}

@s 4k3/1P6/8/8/8/8/8/4K3 w - - 0 1 | b8 | b7b8 | Mit b7-b8 wird der Bauer zur Dame, zum Turm, zum Läufer oder zum Springer.

Erreicht ein Bauer die letzte Reihe, wird er im selben Zug zu einer Dame, einem Turm, einem Läufer oder einem Springer seiner Farbe, ganz nach Wahl des Spielers. Es können also mehrere Damen zugleich auf dem Brett stehen. Fast immer wählt man die Dame; eine schwächere Figur zu wählen heißt *Unterverwandlung*.

# Schach und Matt

## Schach {Schach}

Wird der König angegriffen, steht er im Schach. Das Schach muss sofort aufgehoben werden: durch einen Königszug, durch Schlagen des Angreifers oder durch Dazwischenziehen. Kein Zug darf den eigenen König im Schach lassen oder ins Schach stellen.

## Matt {Schachmatt}

@s f2f3 e7e5 g2g4 d8h4 | | | Das Narrenmatt: 1.f3 e5 2.g4 Dh4#.

Lässt sich das Schach nicht aufheben, ist der König matt. Die Partie ist zu Ende, und wer mattgesetzt hat, gewinnt.

# Remis {Remis; Patt; Stellungswiederholung; Fünfzig-Züge-Regel}

Die Partie endet unentschieden, wenn

- der Spieler am Zug keinen erlaubten Zug hat, aber nicht im Schach steht (*Patt*),
- sich beide Spieler darauf einigen,
- dieselbe Stellung zum dritten Mal mit demselben Spieler am Zug und denselben Zugmöglichkeiten entsteht und ein Spieler das beansprucht; beim fünften Mal endet die Partie von selbst,
- fünfzig Züge lang auf keiner Seite ein Bauer gezogen oder etwas geschlagen wurde und ein Spieler das beansprucht; nach 75 solchen Zügen endet die Partie von selbst,
- keine Seite mehr mattsetzen kann, auch nicht mit den ungeschicktesten Zügen des Gegners (*tote Stellung*), etwa bei König gegen König, König und Läufer gegen König oder König und Springer gegen König.

In Marble Chess endet die Partie schon bei der dritten Wiederholung und nach fünfzig Zügen von selbst.

@s k7/8/1Q6/8/8/8/8/7K | | | Schwarz am Zug ist patt.

## Die dreifache Stellungswiederholung {dreifache Stellungswiederholung}

Eine Stellung gilt nur dann als wiederholt, wenn sie in jeder Hinsicht dieselbe ist: dieselben Steine auf denselben Feldern, derselbe Spieler am Zug und dieselben Zugmöglichkeiten, also auch dieselben Rochaderechte und dasselbe Recht, en passant zu schlagen. Die Wiederholungen müssen nicht aufeinander folgen; es genügt, dass die Stellung im Lauf der Partie dreimal entsteht.

Das Remis kommt nicht von selbst: Der Spieler am Zug beansprucht es beim Schiedsrichter, entweder weil die Stellung gerade zum dritten Mal entstanden ist oder weil sein nächster Zug sie herbeiführen wird. Im zweiten Fall schreibt er den Zug auf, ohne ihn auszuführen, und meldet dann den Anspruch an. Ist der Anspruch falsch, geht die Partie weiter, und der Gegner erhält zwei Minuten zusätzliche Bedenkzeit. Seit 2014 endet die Partie bei der fünften Wiederholung von selbst, auch wenn niemand sie beansprucht.

Die Wiederholung ist eine Waffe der Verteidigung. Wer verliert, sucht ein Dauerschach oder eine Stellung, in der der Gegner der Zugwiederholung nicht ausweichen kann; wer gewinnt, muss einen Weg finden, Fortschritte zu machen.

## Die Fünfzig-Züge-Regel {Fünfzig-Züge-Regel; 75-Züge-Regel}

Fünfzig Züge heißt fünfzig Züge jeder Seite: hundert Halbzüge, in denen kein Bauer gezogen und nichts geschlagen wurde. Jeder Bauernzug und jeder Schlagzug lässt die Zählung von vorn beginnen. Wie bei der Wiederholung beansprucht der Spieler am Zug das Remis; seit 2014 endet die Partie nach 75 solchen Zügen von selbst, es sei denn, der letzte Zug setzte matt.

Die Regel ist alt; man findet sie schon im 16. Jahrhundert. Sie ist für Endspiele gedacht, die sich nicht gewinnen, aber endlos weiterspielen lassen. Als Computer in den 1980er Jahren begannen, Endspiele vollständig zu lösen, fanden sie Stellungen, die gewonnen sind, aber mehr als fünfzig Züge brauchen, etwa König, Turm und Läufer gegen König und Turm. Für einige dieser Endspiele erlaubte die FIDE eine Zeit lang hundert Züge, kehrte aber 1992 für alle zu fünfzig zurück: In einer echten Partie spielt solche Endspiele ohnehin niemand fehlerfrei. Die heutigen Endspieldatenbanken kennen Gewinne, die mehr als fünfhundert Züge ohne Schlagzug und Bauernzug dauern.

## Tote Stellungen {tote Stellung; ungenügendes Material}

Eine Stellung ist *tot*, wenn keine Seite mehr mattsetzen kann, auch nicht mit der schlechtesten Hilfe des Gegners. Die Partie ist dann sofort remis, ohne dass jemand es beanspruchen muss. Bei König gegen König, König und Läufer gegen König, König und Springer gegen König und bei König und Läufer gegen König und Läufer, wenn beide Läufer auf Feldern derselben Farbe stehen, ist überhaupt kein Matt möglich.

Anders bei zwei Springern gegen den einzelnen König: Erzwingen lässt sich kein Matt, aber wenn der Verteidiger patzt, kann es geschehen. Die Stellung ist darum nicht tot, und die Partie geht weiter, bis sie durch Wiederholung oder die Fünfzig-Züge-Regel remis wird.

Der Unterschied zählt, wenn die Zeit abläuft. Wer seine Bedenkzeit überschreitet, verliert, es sei denn, der Gegner könnte mit keiner Folge erlaubter Züge mattsetzen. König und Springer gegen den einzelnen König sind darum auch nach Zeitüberschreitung remis, König und Springer gegen König und Bauer aber nicht: Solange der Bauer auf dem Brett steht, ist ein Matt denkbar, etwa wenn der eigene Bauer dem König das Fluchtfeld nimmt.

| Material | Kann die Partie mit Matt enden? |
| König gegen König | nein |
| König und Läufer gegen König | nein |
| König und Springer gegen König | nein |
| König und zwei Springer gegen König | ja, aber nicht erzwungen |
| König und Springer gegen König und Bauer | ja, aber fast nie erzwungen |
| König und Turm gegen König | ja, erzwungen |

# Die Uhr {Schachuhr; Zeitüberschreitung}

Mit Uhr hat jeder Spieler eine feste Bedenkzeit. Nach seinem Zug drückt er die Uhr, und die Zeit des Gegners läuft. Wessen Zeit zuerst abläuft, der verliert, es sei denn, der Gegner könnte auf keine Weise mehr mattsetzen: Dann ist die Partie remis. Bei einem *Inkrement* kommen nach jedem Zug einige Sekunden hinzu. Erfunden hat es Bobby Fischer: Es bewahrt einen Spieler davor, eine gewonnene Stellung nur wegen der Zeit zu verlieren.

| Art | Bedenkzeit je Spieler |
| Klassisch | eine Stunde und mehr, bei großen Turnieren oft 90 Minuten für 40 Züge, dann 30 Minuten, dazu 30 Sekunden je Zug |
| Schnellschach | mehr als 10 und weniger als 60 Minuten |
| Blitz | 10 Minuten oder weniger |
| Bullet | weniger als drei Minuten, beliebt im Internet |

## Inkrement und Verzögerung {Inkrement; Verzögerung}

Beim *Inkrement* schreibt die Uhr nach jedem Zug eine feste Zahl von Sekunden gut; bei 90 Minuten plus 30 Sekunden je Zug hat ein Spieler für jeden Zug mindestens eine halbe Minute, so knapp seine Zeit auch ist. Bei der *Verzögerung*, die David Bronstein ersann, schreibt die Uhr nach jedem Zug die verbrauchte Zeit wieder gut, höchstens aber die vereinbarten Sekunden: Man gewinnt nie Zeit hinzu, aber schnelle Züge kosten keine. Die einfache Verzögerung wirkt ebenso, nur wartet die Uhr die vereinbarten Sekunden ab, bevor sie zu laufen beginnt.

Inkremente wurden erst mit den elektronischen Uhren der späten 1980er Jahre möglich. Die mechanischen Uhren davor hatten ein kleines rotes *Fallblättchen*, das der Minutenzeiger anhob und das zur vollen Stunde fiel. Noch heute sagt man, das Blättchen sei gefallen, wenn die Zeit eines Spielers abgelaufen ist.

## Armageddon {Armageddon}

Braucht ein Wettkampf oder Turnier unbedingt einen Sieger und hat auch keiner der Stichkämpfe einen gefunden, entscheidet eine *Armageddon*-Partie: Weiß erhält mehr Bedenkzeit als Schwarz, etwa fünf gegen vier Minuten, dafür genügt Schwarz ein Remis zum Sieg. Die Farben werden oft gelost; manchmal bieten die Spieler, mit wie wenig Zeit sie sich begnügen würden, wenn ihnen dafür das Remis genügt.

Berühmt wurde das Armageddon durch das Turnier Norway Chess: Dort folgte von 2019 an auf jede remis ausgegangene klassische Partie sofort eine Armageddon-Partie, damit jede Runde einen Sieger hatte.

# Am Brett {berührt, geführt}

- Wer einen eigenen Stein absichtlich berührt, muss mit ihm ziehen; wer einen gegnerischen berührt, muss ihn schlagen, wenn es geht. Will man einen Stein nur zurechtrücken, sagt man es vorher an: *j'adoube*.
- Ein unmöglicher Zug wird zurückgenommen. Im Turnier erhält der Gegner beim ersten Mal zwei Minuten zusätzliche Bedenkzeit, beim zweiten Mal ist die Partie verloren; Marble Chess lässt nur erlaubte Züge zu.
- Remis bietet man an, nachdem man gezogen und bevor man die Uhr gedrückt hat.
- In Partien mit langer Bedenkzeit schreibt jeder Spieler alle Züge auf einem Partieformular mit.
- Mobiltelefone und andere elektronische Geräte sind im Turniersaal verboten; wer eines bei sich trägt, verliert in der Regel die Partie.
- Man stört den Gegner nicht, benutzt keine Hilfsmittel und gibt sich vor und nach der Partie die Hand.

## Der Schiedsrichter {Schiedsrichter}

Im Turnier wacht der *Schiedsrichter* über die Regeln. Er entscheidet über Remisansprüche wegen Wiederholung oder der Fünfzig-Züge-Regel, ahndet unmögliche Züge, beobachtet in der Zeitnot die Uhren und schlichtet Streit. In schnellen Partien greift er oft erst ein, wenn ein Spieler etwas beansprucht, und Ratschläge zur Partie gibt er nie.

Geht am Brett etwas schief, hält man die Uhr an und ruft den Schiedsrichter, statt mit dem Gegner zu streiten. Gegen seine Entscheidung kann man sich meist an ein Schiedsgericht wenden. Schiedsrichter werden ausgebildet und geprüft; der höchste Titel ist der des Internationalen Schiedsrichters, den die FIDE verleiht.

# Schach960 {Schach960}

Beim Schach960, auch Fischer-Random-Schach genannt, werden die Figuren der Grundreihe vor jeder Partie ausgelost; die Bauern stehen wie gewohnt. Dabei gelten zwei Bedingungen: Die Läufer stehen auf Feldern verschiedener Farbe, und der König steht irgendwo zwischen den beiden Türmen. Die schwarzen Figuren stehen spiegelbildlich gegenüber. So entstehen 960 mögliche Grundstellungen, eine davon die gewohnte.

@s bqnbrkrn/pppppppp/8/8/8/8/PPPPPPPP/BQNBRKRN | | | Eine der 960 Grundstellungen.

Alle Regeln bleiben gleich, nur die Rochade wird verallgemeinert: Nach der kurzen Rochade stehen König und Turm wie im gewöhnlichen Schach auf g1 und f1, nach der langen auf c1 und d1. Alle Felder zwischen König und Turm und ihren Zielfeldern müssen frei sein, abgesehen von König und Turm selbst, und der König darf weder im Schach stehen noch über ein angegriffenes Feld ziehen.

# Andere Arten zu spielen {Schachvarianten}

Chess960 ist nur eine von vielen Varianten. Hunderte wurden erfunden; einige spielen viele Menschen, vor allem im Internet, und manche schärfen Fähigkeiten, die auch im gewöhnlichen Schach nützen.

## Crazyhouse und Tandem {Crazyhouse; Tandem}

Beim *Crazyhouse* wechselt ein geschlagener Stein die Seite: Statt zu ziehen, darf ein Spieler einen Stein, den er geschlagen hat, als eigenen auf ein beliebiges leeres Feld einsetzen, einen Bauern aber nicht auf die erste oder letzte Reihe. Die Partie wird wild, denn es gibt nie einen ruhigen Moment; im japanischen Shogi ist dieselbe Idee schon Jahrhunderte alt.

*Tandem*, auf Englisch Bughouse, ist Crazyhouse zu viert: Zwei Teams zu je zwei Spielern spielen an zwei Brettern nebeneinander, die Partner mit verschiedenen Farben. Was der eine schlägt, bekommt der andere und kann es auf seinem Brett einsetzen. Die Partner sprechen während der Partie miteinander und fordern die Steine an, die sie brauchen.

## Dreischach und King of the Hill {Dreischach; King of the Hill}

Beim *Dreischach* gewinnt auch, wer zum dritten Mal Schach bietet. Bei *King of the Hill* gewinnt auch, wer seinen König auf eines der vier Zentrumsfelder d4, e4, d5 und e5 bringt. Beide Varianten schulen den Blick für den König: Beim Dreischach zählt jedes Schach, und bei King of the Hill marschieren die Könige kühn nach vorn, was im gewöhnlichen Schach meist Selbstmord ist.

## Räuberschach {Räuberschach}

Beim *Räuberschach*, auch Schlagschach genannt, ist alles umgekehrt: Schlagen ist Pflicht, der König ist ein gewöhnlicher Stein ohne Schach, und wer alle seine Steine verliert oder nicht mehr ziehen kann, gewinnt. Wer mehrere Schlagzüge hat, darf unter ihnen wählen. Starke Spieler haben die Variante gründlich erforscht; 2016 bewies ein Computer, dass Weiß nach 1.e3 gewinnt.

# Turniere {Turnier}

Wer im Verein oder auf Turnieren spielt, begegnet Regeln, die über das Spiel am Brett hinausgehen: wie gepaart wird, wie man Punkte zählt, was eine Elo-Zahl bedeutet und wie man einen Titel erwirbt.

## Turnierformen {Rundenturnier; Schweizer System; K.-o.-System}

Im *Rundenturnier* spielt jeder gegen jeden, im doppelten Rundenturnier zweimal, einmal mit Weiß und einmal mit Schwarz. So ist auch das Kandidatenturnier aufgebaut, dessen Sieger den Weltmeister herausfordert. Für viele Teilnehmer dauert das zu lange. Dann spielt man nach dem *Schweizer System*, das 1895 in Zürich zum ersten Mal angewandt wurde: Es gibt eine feste Zahl von Runden, und in jeder Runde spielen Spieler mit gleich vielen Punkten gegeneinander. So treffen die Besten bald aufeinander, ohne dass jeder gegen jeden spielen muss.

Beim *K.-o.-System* scheidet aus, wer einen Wettkampf verliert; oft sind es zwei Partien, bei Gleichstand gefolgt von Schnell- und Blitzpartien. So wird der Weltpokal der FIDE ausgetragen.

| Runde | Brett 1 | Brett 2 |
| 1 | 1 – 4 | 2 – 3 |
| 2 | 4 – 3 | 1 – 2 |
| 3 | 2 – 4 | 3 – 1 |

Die Tabelle zeigt ein Rundenturnier mit vier Spielern; wer zuerst genannt ist, hat Weiß.

## Punkte und Feinwertung {Feinwertung; Buchholz; Sonneborn-Berger}

Für einen Sieg gibt es einen Punkt, für ein Remis einen halben, für eine Niederlage nichts. Haben am Ende mehrere Spieler gleich viele Punkte, entscheidet die *Feinwertung*. Bei der *Buchholz-Wertung* zählt man die Punkte aller Gegner zusammen: Wer gegen stärkere Gegner gespielt hat, liegt vorn. Bei der *Sonneborn-Berger-Wertung* zählt man die Punkte der Gegner, die man besiegt hat, ganz und die der Gegner, gegen die man remis gespielt hat, zur Hälfte. Weitere Wertungen sind der direkte Vergleich und die Zahl der Siege. Geht es um einen Titel, spielt man oft einen Stichkampf mit kürzerer Bedenkzeit.

## Mannschaftskämpfe {Mannschaftskampf; Schacholympiade}

Beim Mannschaftskampf spielen zwei Mannschaften an mehreren Brettern gegeneinander, meist an vier bis acht. Die Spieler sitzen nach ihrer Spielstärke, am ersten Brett der stärkste, und die Farben wechseln von Brett zu Brett. Jede Partie bringt Brettpunkte, und wer mehr Brettpunkte holt, gewinnt den Kampf und erhält die Mannschaftspunkte. In vielen Ländern gibt es Ligen, in denen Vereine eine ganze Saison lang gegeneinander antreten.

Das größte Mannschaftsturnier ist die *Schacholympiade*, die seit 1927 meist alle zwei Jahre stattfindet. Dort spielen Mannschaften aus fast allen Ländern der Welt an vier Brettern, in einer offenen Wertung und einer Wertung der Frauen.

## Die Elo-Zahl {Elo-Zahl; Wertungszahl}

Die Elo-Zahl schätzt die Spielstärke. Aus dem Unterschied zweier Zahlen ergibt sich, wie viele Punkte man im Schnitt gegen den anderen erwarten darf. Wer besser abschneidet als erwartet, steigt, sonst sinkt die Zahl. Wie stark sie sich bewegt, hängt vom Entwicklungsfaktor ab: Neue Spieler gewinnen und verlieren schneller Punkte als erfahrene, damit ihre Zahl bald zu ihrer Stärke passt.

| Unterschied | Erwartung des Stärkeren |
| 0 | 50 % |
| 100 | 64 % |
| 200 | 76 % |
| 300 | 85 % |
| 400 | 91 % |

Ein guter Vereinsspieler hat etwa 1800 bis 2000, Großmeister haben meist über 2500, und die Weltspitze liegt über 2750. Auch Marble Chess schätzt deine Stärke nach diesem Prinzip; den Verlauf zeigt der Spielerpass in der Statistik.

## Titel {Großmeister; Internationaler Meister; FIDE-Meister}

Die FIDE vergibt Titel auf Lebenszeit. Den *Großmeister* und den *Internationalen Meister* führte sie 1950 ein. Für diese beiden Titel braucht man eine Mindest-Elo-Zahl und dazu mehrere *Normen*, also besonders starke Ergebnisse in Turnieren mit Titelträgern aus verschiedenen Ländern, zusammen über mindestens 27 Partien. Den FIDE-Meister und den Candidate Master erhält man schon mit der Elo-Zahl. Daneben gibt es eigene Titel für Frauen; alle anderen Titel stehen ihnen ebenso offen.

| Titel | Kürzel | Elo-Zahl |
| Großmeister | GM | 2500 |
| Internationaler Meister | IM | 2400 |
| FIDE-Meister | FM | 2300 |
| Candidate Master | CM | 2200 |
| Großmeisterin | WGM | 2300 |
| Internationale Meisterin | WIM | 2200 |
| FIDE-Meisterin | WFM | 2100 |
| Candidate Master der Frauen | WCM | 2000 |
`,
    },
    basics: {
      title: 'Grundlagen des Schachs',
      subtitle: 'Brett · Figuren · Regeln · Notation',
      short: 'Grundlagen',
      preface: `
# Vorwort

Dieses Buch erklärt das Schachspiel von Grund auf: das Brett und die Figuren, die besonderen Züge, Schach, Matt und Remis, die Notation und wie man sich am Turnierbrett verhält. Wer nur schnell eine Regel nachschlagen will, greift zum kleinen Regelheft daneben; wer weiterlernen will, zu *Taktik und Strategie*.

Zum Blättern klickst du auf die rechte oder die linke Seite oder benutzt die Pfeiltasten. Mit dem Mausrad holst du das Buch nah heran und schiebst es wieder zurück. Ein Klick auf einen Eintrag im Inhaltsverzeichnis oder im Register schlägt die Seite auf; Pos1 führt zum Inhalt, Ende zum Register. Das rote Lesebändchen merkt sich, wo du aufgehört hast.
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

## Figuren im Team {Batterie; Zusammenspiel}

Eine Figur allein richtet selten viel aus; stark werden die Figuren erst gemeinsam. Stehen Dame und Läufer hintereinander auf einer Diagonale oder zwei Türme auf einer Linie, spricht man von einer *Batterie*: Die hintere Figur verstärkt die vordere, und zusammen greifen sie ein Feld zweimal an. So zielen etwa Dame und Läufer gemeinsam auf h7, oder zwei verdoppelte Türme dringen auf einer offenen Linie ein.

Auch in der Verteidigung zählt das Zusammenspiel: Figuren, die einander decken, sind schwer anzugreifen, während eine ungedeckte Figur ein leichtes Ziel ist. Darum gilt als Faustregel: Jede Figur sollte gedeckt sein oder eine Aufgabe haben.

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

## Kleines Quiz

Zwei Stellungen zum Selberlösen. „Lösen“ stellt die Aufgabe aufs Brett; danach liegt sie auch in deinem Training.

? 6k1/5ppp/8/8/8/8/5PPP/R5K1 w - - 0 1 | a1a8 | Weiß setzt in einem Zug matt.
? k7/2K5/8/1Q6/8/8/8/8 w - - 0 1 | b5a6 b5a5 b5a4 b5b7 b5b8 | Weiß setzt matt. Vorsicht, Patt!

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

# Gut spielen lernen

Wer die Regeln kennt, kann Schach spielen; gut spielen ist eine andere Sache. Dieses Kapitel gibt dir einige Wegweiser mit, die dir vom ersten Tag an helfen.

## Die drei Phasen einer Partie {Partiephasen}

Eine Partie hat drei Abschnitte, die ineinander übergehen. In der *Eröffnung* bringen beide Seiten ihre Figuren ins Spiel, bringen den König in Sicherheit und kämpfen um das Zentrum. Im *Mittelspiel* stehen die meisten Figuren noch auf dem Brett; hier entscheiden Pläne, Angriffe und Kombinationen. Im *Endspiel* sind nur noch wenige Steine übrig, der König wird zur kämpfenden Figur, und die Bauern laufen zur Umwandlung. Das *Eröffnungslexikon*, *Taktik und Strategie* und die *Endspiel-Fibel* widmen sich je einem dieser Abschnitte.

## Grundsätze der Eröffnung {Eröffnungsgrundsätze; Entwicklung}

- Besetze oder beherrsche das Zentrum mit Bauern, etwa mit e4 oder d4.
- Entwickle die Springer und Läufer, meist die Springer zuerst.
- Ziehe in der Eröffnung möglichst keine Figur zweimal.
- Bringe die Dame nicht zu früh heraus, sonst wird sie von kleineren Figuren gejagt, und du verlierst Zeit.
- Rochiere früh, damit dein König sicher steht und sich die Türme verbinden.
- Stelle die Türme auf offene oder halboffene Linien.

@ e2e4 e7e5 g1f3 b8c6 f1c4 f8c5 c2c3 g8f6 d2d4 | | | Italienische Partie nach 5.d4: Die Leichtfiguren sind entwickelt, und Weiß baut mit c3 und d4 ein Bauernzentrum auf.

## Das Schäfermatt abwehren {Schäfermatt}

Viele Anfänger fallen auf das Schäfermatt herein, bei dem Dame und Läufer gemeinsam auf f7 zielen. Die Abwehr ist einfach, wenn man die Drohung sieht: Nach 1.e4 e5 2.Lc4 Sc6 3.Dh5 sperrt 3…g6 die Diagonale zu f7 und greift zugleich die Dame an. Ein Fehler wäre 3…Sf6?? wegen 4.Dxf7#.

@ e2e4 e7e5 f1c4 b8c6 d1h5 g7g6 | f7 | | Nach 3…g6 muss die Dame weichen; auf 4.Df3 deckt 4…Sf6 den Punkt f7.

## Wie man einen Zug findet {Denkschema; Kandidatenzüge}

Vor jedem Zug lohnt sich ein kurzer Blick nach festem Schema:

- Was will mein Gegner mit seinem letzten Zug? Was greift er an, was kann er schlagen, wo kann er Schach geben?
- Welche Schachgebote, Schlagzüge und Drohungen habe ich selbst?
- Welche zwei oder drei Züge kommen ernsthaft in Frage? Diese *Kandidatenzüge* vergleicht man, statt sich in den ersten zu verlieben.
- Bevor ich ziehe: Lässt mein Zug etwas ungedeckt stehen, oder erlaubt er dem Gegner ein Schach, eine Gabel, einen Schlag?

## Angreifer und Verteidiger zählen {Angreifer und Verteidiger}

Bevor man schlägt oder einen Stein stehen lässt, zählt man: Wie oft ist das Feld angegriffen, wie oft gedeckt? Ist ein Stein öfter angegriffen als gedeckt, lässt er sich meist gewinnen; ist er ebenso oft gedeckt wie angegriffen, führt das Schlagen nur zu einer Reihe von Abtäuschen.

Zählen allein genügt aber nicht, denn auch die Werte zählen. Ein zweimal gedeckter Turm ist trotzdem verloren, wenn ihn ein Bauer angreift. Und bei einer Folge von Schlagzügen auf einem Feld schlägt der billigste Stein zuerst: Wer mit der Dame beginnt, verliert sie oft gegen einen billigeren Stein.

@ e2e4 e7e5 g1f3 b8c6 f1c4 f8c5 c2c3 g8f6 d2d4 | | f3e5 d4e5 c6e5 | Nach 5.d4 ist der Bauer e5 zweimal angegriffen, von Bauer und Springer, und nur einmal gedeckt; zudem greift der Bauer d4 den Läufer an. Schwarz löst beides mit 5…exd4.

## Typische Anfängerfehler {Anfängerfehler; hängende Figur}

- Figuren *hängen lassen*: Eine angegriffene Figur, die nicht gedeckt ist, geht verloren.
- Zu früh mit der Dame angreifen und darüber die Entwicklung vergessen.
- Den eigenen König in der Mitte lassen, wenn sich die Linien öffnen.
- Nur an die eigenen Pläne denken und die Drohungen des Gegners übersehen.
- Mit großem Materialvorteil patt setzen: Achte darauf, dass der gegnerische König noch einen Zug hat.
- Zu schnell spielen, obwohl genug Zeit auf der Uhr ist.

## Wann man tauschen sollte {Abtausch}

Ein Tausch ist nie neutral, auch wenn beide Seiten gleich viel hergeben. Einige Faustregeln helfen bei der Entscheidung:

- Wer Material mehr hat, tauscht gern Figuren: Mit weniger Steinen auf dem Brett wiegt der Vorteil schwerer.
- Wer angegriffen wird, tauscht die angreifenden Figuren ab; wer angreift, vermeidet den Tausch.
- Tausche keine gute Figur gegen eine schlechte des Gegners, etwa einen aktiven Springer gegen einen Läufer, der hinter den eigenen Bauern eingesperrt ist.
- Tausche so, dass du danach besser stehst, nicht nur, um die Stellung zu vereinfachen.

Vor jedem Schlagzug lohnt es sich zu zählen: Wie oft ist das Feld angegriffen, wie oft gedeckt, und was ist jede beteiligte Figur wert?

## Mit der Zeit haushalten {Zeiteinteilung; Zeitnot}

Mit Uhr gehört die Bedenkzeit zur Partie wie die Figuren. Wer in der Eröffnung lange über bekannte Züge nachdenkt, gerät später in *Zeitnot* und muss in der schwierigsten Phase schnell ziehen; dann passieren die meisten Fehler. Nimm dir Zeit für die wichtigen Momente: wenn der Gegner etwas Neues droht, wenn ein Tausch die Stellung verändert oder wenn du einen Plan wählst. Einfache Züge, etwa das Zurückschlagen nach einem Tausch, spielt man zügig.

Eine Partie, die du wegen der Zeit verlierst, ist genauso verloren wie eine, in der du mattgesetzt wirst. Schau deshalb regelmäßig auf die Uhr, und gewöhne dich mit Partien mit Inkrement daran, auch in knappen Momenten ruhig zu bleiben.

## Die ersten Endspiele {Grundmatt}

Viele Partien werden im Endspiel entschieden, und schon wenige Kenntnisse bringen dort viele halbe und ganze Punkte. Lerne zuerst die Grundmatts: das Matt mit der Dame und das Matt mit dem Turm. Wer sie sicher beherrscht, verschenkt keinen Sieg mehr, wenn der Gegner nur noch den König hat. Danach folgen König und Bauer gegen König mit der Opposition und die Quadratregel.

Alle diese Stellungen erklärt die *Endspiel-Fibel*. Unter vielen Diagrammen kannst du die Stellung gegen den Computer ausspielen, bis du sie im Schlaf beherrschst.

## Schachweisheiten {Schachweisheiten}

Viele Faustregeln sind als Sprüche überliefert. Wie alle Regeln im Schach haben sie Ausnahmen, aber sie stimmen viel öfter, als sie irren.

| Spruch | Was er meint |
| Springer am Rand bringt Kummer und Schand. | Am Rand beherrscht ein Springer höchstens halb so viele Felder. |
| Siehst du einen guten Zug, such einen besseren. | Spiel nicht sofort die erste gute Idee, sondern vergleiche sie mit anderen. |
| Türme gehören hinter Freibauern. | Von hinten treibt ein Turm den eigenen Bauern voran oder hält den gegnerischen auf. |
| Die Drohung ist stärker als die Ausführung. | Eine Drohung bindet den Gegner; ausgeführt ist sie oft nur ein Tausch. |
| Jeder Bauernzug schafft eine Schwäche. | Bauern ziehen nie zurück; die Felder, die sie hinter sich lassen, bleiben schwach. |
| Die Bauern sind die Seele des Schachspiels. | Die Bauernstellung entscheidet, wohin die Figuren gehören. |

Der Spruch vom besseren Zug wird Emanuel Lasker zugeschrieben, der von der Drohung Aron Nimzowitsch oder Savielly Tartakower, die Regel von den Türmen Siegbert Tarrasch und die Seele des Schachspiels Philidor.

## Wie man besser wird {Training}

Am schnellsten wird besser, wer regelmäßig Taktikaufgaben löst, denn die meisten Partien unter Amateuren entscheidet ein taktischer Fehler. Ebenso wichtig ist es, die eigenen Partien nachzuspielen: Wo habe ich etwas übersehen, wo hätte ich einen besseren Plan gehabt? Die Analyse in Marble Chess zeigt dir die wichtigsten Momente, und im *Training* findest du Stellungen aus deinen eigenen Partien.

Spiele lieber längere Partien als nur Blitz, lerne die Grundmatts und die wichtigsten Endspiele, und spiele die Meisterpartien aus den *Unsterblichen Partien* nach. Man lernt besonders viel, wenn man vor jedem Zug zu erraten versucht, was der Meister gespielt hat.
`,
    },
    tactics: {
      title: 'Taktik und Strategie',
      subtitle: 'Motive · Kombinationen · Pläne',
      short: 'Taktik',
      preface: `
# Vorwort

Taktik ist die Kunst, Gelegenheiten zu ergreifen, Strategie die Kunst, sie zu schaffen. Der erste Teil dieses Buches zeigt die taktischen Motive, von der Gabel bis zum Opfer, der zweite die Grundsätze der Strategie: das Zentrum, die Sicherheit des Königs, die Bauernstruktur, die Figuren und den Plan. Die Beispiele reichen von einfachen Motiven bis zu Stellungen, wie sie Meister am Brett lösen müssen, und stammen oft aus berühmten Partien. Wie man einen Vorteil im Endspiel verwertet, steht in der *Endspiel-Fibel*.
`,
      text: `
# Taktik {Taktik}

Die meisten Partien werden durch Taktik entschieden: kurze, erzwungene Zugfolgen, die Material gewinnen oder mattsetzen. Die folgenden Motive solltest du kennen und nach jedem Zug des Gegners nach ihnen Ausschau halten. Hinter fast jeder Kombination steckt eines davon, oft mehrere zugleich.

## Der Wert der Steine {Figurenwert; Qualität}

Um Material zu zählen, gibt man den Steinen Werte in Bauerneinheiten:

| Stein | Wert | Bemerkung |
| Bauer | 1 | gewinnt mit jedem Schritt an Wert |
| Springer | 3 | stark in geschlossenen Stellungen |
| Läufer | 3 | etwas stärker in offenen Stellungen |
| Turm | 5 | braucht offene Linien |
| Dame | 9 | etwa so viel wie zwei Türme |

Wer einen Turm gegen einen Läufer oder Springer tauscht, gewinnt die *Qualität*. Das Läuferpaar ist etwa einen halben Bauern mehr wert als zwei einzelne Leichtfiguren. Die Werte sind nur ein Anhalt: Ein Springer auf einem starken Feld kann mehr leisten als ein eingesperrter Turm, und ein Bauer auf der siebten Reihe ist oft so viel wert wie eine Figur. Entscheidend ist, was die Steine in der Stellung tun können.

## Wie man Taktik findet {Kandidatenzüge; lose Figur}

Taktik entsteht aus Schwächen: einem ungeschützten Stein, einem eingesperrten König, einer überlasteten Figur. Prüfe in jeder Stellung zuerst die *forcierenden* Züge, denn sie lassen dem Gegner die wenigsten Antworten:

- **Schachs**: Jedes Schach verdient einen Blick, auch das unwahrscheinliche.
- **Schlagzüge**: Was hängt? Was ist nur einmal gedeckt, aber zweimal angegriffen?
- **Drohungen**: Welche Züge greifen etwas an oder drohen Matt?

Der englische Großmeister John Nunn hat eine Faustregel geprägt: *Lose Figuren fallen ab.* Ungedeckte Steine sind das Ziel fast jeder Gabel, jedes Spießes und jedes Abzugs. Achte darauf, deine eigenen Figuren gedeckt zu halten, und zähle bei den Steinen des Gegners nach, welcher nur scheinbar sicher steht.

Ebenso wichtig ist der Blick auf die eigene Stellung. Bevor du ziehst, frage dich: Was droht der Gegner nach meinem Zug? Viele Partien gehen nicht durch eine brillante Kombination verloren, sondern durch einen übersehenen Schlag. Diesen letzten Kontrollblick nennt man auf Englisch *blunder check*.

## Die Gabel {Gabel; Doppelangriff}

@ r3k3/2N5/8/8/8/8/8/4K3 | | c7e8 c7a8 | Der Springer auf c7 greift König und Turm zugleich an. Nach dem Königszug fällt der Turm.

Ein Stein greift zwei gegnerische gleichzeitig an; der Gegner kann nur einen retten. Besonders gefürchtet ist die Springergabel, weil der Springer Steine angreift, die ihn nicht zurück angreifen können. Aber auch Bauern, Damen und Könige gabeln. Die Dame findet Doppelangriffe am häufigsten, oft ein Schach, das zugleich einen losen Stein angreift.

Eine Springergabel gegen König und Dame heißt *königliche Gabel*, eine gegen König, Dame und Turm *Familiengabel*. Wer Gabeln finden will, schaut auf die Felder, von denen aus ein Springer zwei wertvolle Steine trifft, und fragt dann, wie er dorthin kommt, notfalls mit einem Opfer, das einen Stein auf das richtige Feld lockt.

@ e2e4 e7e5 g1f3 b8c6 f1c4 g8f6 b1c3 f6e4 c3e4 d7d5 | | d5c4 d5e4 | Der Gabeltrick: Nach 4…Sxe4 5.Sxe4 d5 gabelt der Bauer Läufer und Springer, und Schwarz gewinnt die Figur zurück.

Der *Gabeltrick* ist ein typisches Eröffnungsmotiv: Man gibt eine Figur scheinbar weg und holt sie mit einer Bauerngabel zurück, wobei man oft das Zentrum gewinnt.

## Die Fesselung {Fesselung}

@ 4k3/8/2n5/1B6/8/8/8/4K3 | | b5e8 | Der Läufer b5 fesselt den Springer c6 an den König.

Ein Stein kann nicht ziehen, ohne einen wertvolleren Stein hinter sich preiszugeben. Steht dahinter der König, ist die Fesselung *absolut*: Der gefesselte Stein darf überhaupt nicht ziehen. Steht dahinter nur die Dame oder ein Turm, ist sie *relativ*: Ziehen ist erlaubt, kostet aber Material.

Eine Fesselung nutzt man aus, indem man den gefesselten Stein noch einmal angreift, am besten mit einem Bauern, denn der gefesselte Stein kann nicht ausweichen. Der Gefesselte wiederum versucht, die Fesselung zu lösen: Er stellt einen Stein dazwischen, zieht den König oder die Dame aus der Linie oder vertreibt den fesselnden Stein mit einem Bauern.

@ e2e4 e7e5 g1f3 d7d6 f1c4 c8g4 b1c3 g7g6 f3e5 g4d1 c4f7 e8e7 c3d5 | | | Seekadettenmatt: 5.Sxe5! Lxd1? 6.Lxf7+ Ke7 7.Sd5#.

Dass eine relative Fesselung keine absolute ist, zeigt das *Seekadettenmatt*, benannt nach dem französischen Meister Legall de Kermeur, der es um 1750 im Pariser Café de la Régence gespielt haben soll. Nach 1.e4 e5 2.Sf3 d6 3.Lc4 Lg4 4.Sc3 g6? zieht Weiß den gefesselten Springer einfach weg: 5.Sxe5! Nimmt Schwarz die Dame, setzen die drei weißen Leichtfiguren matt. Besser ist 5…dxe5, doch nach 6.Dxg4 hat Weiß einen Bauern gewonnen.

## Der Spieß {Spieß; Röntgenangriff}

@ 7q/8/8/4k3/8/8/1B6/4K3 | | b2h8 | Nach Lb2+ muss der König die Diagonale verlassen, und der Läufer schlägt die Dame auf h8.

Das Gegenstück zur Fesselung: Der wertvollere Stein steht vorn, muss ausweichen, und der Stein dahinter geht verloren. Spieße entstehen vor allem auf langen Linien und Diagonalen, oft mit einem Schach gegen den König.

Verwandt ist der *Röntgenangriff*: Ein Stein wirkt durch einen anderen hindurch. Stehen etwa zwei weiße Türme hintereinander auf einer Linie, deckt der hintere ein Feld, das der vordere angreift, auch wenn der vordere dort geschlagen wird.

## Abzug und Doppelschach {Abzugsangriff; Abzugsschach; Doppelschach; Windmühle}

@ 3qk3/8/8/8/4N3/8/8/4RK2 | | e4f6 e1e8 | Sf6+ ist ein Doppelschach: Springer und Turm geben zugleich Schach, der König muss ziehen.

Zieht ein Stein weg und gibt dabei die Linie eines anderen eigenen Steins frei, entsteht ein *Abzugsangriff*: zwei Drohungen mit einem Zug. Greift der freigegebene Stein den König an, spricht man von *Abzugsschach*. Der ziehende Stein darf dann fast alles tun, sogar die Dame schlagen oder sich opfern, denn der Gegner muss zuerst sein Schach abwehren. Geben beide Steine Schach, ist es ein *Doppelschach*: Dagegen hilft nur noch ein Königszug, weder Schlagen noch Dazwischenziehen genügt.

@ 5n1k/pq3pR1/5B1p/8/8/8/5PPP/6K1 w - - 0 1 | | g7f7 g7b7 | Die Windmühle: 1.Txf7+ Kg8 2.Tg7+ Kh8 3.Txb7+ und so fort.

Die stärkste Form ist die *Windmühle*: Ein Turm pendelt zwischen zwei Feldern und gibt dabei abwechselnd direktes Schach und Abzugsschach, während er Stein um Stein abräumt. Das berühmteste Beispiel spielte Carlos Torre 1925 in Moskau gegen den früheren Weltmeister Emanuel Lasker: Nach einem Damenopfer räumte sein Turm mit lauter Schachs die halbe siebte Reihe ab.

## Ablenkung und Hinlenkung {Ablenkung; Hinlenkung; Überlastung}

Eine *Ablenkung* lockt einen Verteidiger von seiner Aufgabe weg, etwa mit einem Opfer, das er annehmen muss. Eine *Hinlenkung* zwingt einen gegnerischen Stein auf ein ungünstiges Feld, oft den König in ein Mattnetz. Muss ein Stein zwei Aufgaben zugleich erfüllen, ist er *überlastet* und kann meist nur eine davon erfüllen.

@ 2r1r1k1/1p3ppp/3p1b2/pq1P4/6Q1/5N2/PP2RPPP/4R1K1 w - - 2 19 | e8 | | Weiß am Zug: Die schwarze Dame muss e8 decken. Nach 19.Dc4! Dd7 20.Dc7! Db5 21.a4! Dxa4 22.Te4! Db5 23.Dxb7! gab Schwarz auf.

Das berühmteste Beispiel für eine Überlastung ist die Partie Adams gegen Torre, New Orleans 1920, deren Echtheit allerdings bezweifelt wird. Die schwarze Dame und der Turm c8 müssen beide den Turm e8 decken, denn sonst setzt Weiß mit Txe8+ und Txe8 auf der Grundreihe matt. Weiß bietet seine Dame viermal hintereinander an: Jedes Mal darf sie nicht genommen werden, weil die nehmende Figur die Grundreihe verließe. Am Ende kann die schwarze Dame e8 nicht mehr decken.

> Ein Opfer, das man nicht annehmen darf, ist oft stärker als eines, das man annehmen muss: Es wirkt als Drohung, solange es auf dem Brett steht.

## Der Zwischenzug {Zwischenzug; Elefantenfalle}

Statt die erwartete Antwort sofort zu spielen, etwa das Zurückschlagen, schiebt man einen stärkeren Zug dazwischen: meist ein Schach oder eine Drohung, die der Gegner beachten muss. Wer nach Zwischenzügen sucht, findet oft Wendungen, die der Gegner übersehen hat.

@ d2d4 d7d5 c2c4 e7e6 b1c3 g8f6 c1g5 b8d7 c4d5 e6d5 c3d5 f6d5 g5d8 | | f8b4 | Die Elefantenfalle: Schwarz schlägt nicht sofort zurück, sondern spielt erst 7…Lb4+!

Ein Lehrbuchbeispiel ist die *Elefantenfalle* im Damengambit: 1.d4 d5 2.c4 e6 3.Sc3 Sf6 4.Lg5 Sbd7 5.cxd5 exd5 6.Sxd5? Weiß glaubt, der Springer f6 sei gefesselt. Doch nach 6…Sxd5! 7.Lxd8 nimmt Schwarz die Dame nicht zurück, sondern gibt mit 7…Lb4+! Schach. Nach 8.Dd2 Lxd2+ 9.Kxd2 Kxd8 hat Schwarz eine Figur mehr.

## Räumung und Linienunterbrechung {Räumungsopfer; Linienunterbrechung; Desperado}

Bei einer *Räumung* zieht ein Stein weg, oft mit Schach oder unter Opfer, um ein Feld oder eine Linie für einen anderen eigenen Stein freizumachen. Typisch ist ein Springer, der sich auf h6 opfert, damit die Dame auf g7 eindringen kann, oder ein Bauer, der vorstürmt, um eine Diagonale für den Läufer zu öffnen.

Die *Linienunterbrechung* ist das Gegenstück: Man stellt einen Stein zwischen zwei gegnerische Steine, die sich gegenseitig decken, oder zwischen einen Verteidiger und das Feld, das er schützen soll. Oft genügt ein Bauernzug, der eine Diagonale versperrt.

Ein *Desperado* schließlich ist ein Stein, der ohnehin verloren ist und sich vorher noch so teuer wie möglich verkauft: Er schlägt, was er kriegen kann, bevor er selbst geschlagen wird.

## Der stille Zug {stiller Zug}

Nicht jede Kombination besteht aus Schachs und Schlagzügen. Manchmal folgt mitten in einer Kombination ein unscheinbarer Zug, der nichts schlägt und kein Schach gibt, aber eine Drohung aufstellt, gegen die es keine Abwehr mehr gibt. Solche *stillen Züge* sind am schwersten zu finden, denn beim Rechnen schaut man zuerst auf die erzwingenden Züge, und der Gegner übersieht sie ebenso leicht.

Typisch ist ein Zug, der dem gegnerischen König das letzte Fluchtfeld nimmt, eine Figur abschneidet oder eine weitere Figur in den Angriff bringt. Wenn eine Kombination fast funktioniert, lohnt sich die Frage: Gibt es einen ruhigen Zug, nach dem der Gegner nichts mehr tun kann? Auch im Endspiel entscheiden stille Züge, etwa Wartezüge, die den Gegner in Zugzwang bringen.

## Gefangene Steine {gefangene Figur}

Ein Stein ohne sicheres Feld ist *gefangen*, und oft ist er verloren, obwohl er noch gar nicht angegriffen wird. Die berühmtesten Opfer sind Läufer, die am Rand einen Bauern schlagen: Nach Lxa7 schneidet …b6 dem Läufer den Rückweg ab, und der König oder ein Turm holt ihn sich. In derselben Gefahr schweben Springer am Rand und Damen, die tief im gegnerischen Lager auf Bauernjagd gehen.

@ 2kr3r/B1p2ppp/1p6/8/8/8/PPP2PPP/3R2K1 w - - 0 1 | b8 | c8b7 | Der Läufer auf a7 ist gefangen: b8 deckt der König, und auf b6 würde der Läufer geschlagen. Mit …Kb7 holt Schwarz ihn sich.

Bevor man also tief im gegnerischen Lager einen Bauern nimmt, fragt man sich, wie der Stein zurückkommt. Umgekehrt lohnt es sich, nach Zügen zu suchen, die einem gegnerischen Stein die letzten Felder nehmen.

## Typische Mattbilder {Mattbild; Grundreihenmatt; ersticktes Matt; Arabisches Matt; Anastasias Matt; Bodens Matt; Epaulettenmatt}

Manche Mattbilder kehren so oft wieder, dass ein starker Spieler sie auf einen Blick erkennt. Sie sind das Ziel vieler Kombinationen: Wer das Bild kennt, sucht den Weg dorthin.

@s 3R2k1/5ppp/8/8/8/8/8/6K1 | | | Grundreihenmatt
@s 6rk/5Npp/8/8/8/8/8/6K1 | | | Ersticktes Matt

- *Grundreihenmatt*: Der König ist hinter seinen eigenen Bauern eingesperrt, ein Turm oder die Dame setzt auf der Grundreihe matt. Ein Luftloch, etwa h3 oder h6 zur rechten Zeit, beugt vor.
- *Ersticktes Matt*: Ein Springer setzt einen König matt, den seine eigenen Steine umstellen.

@s 7k/7R/5N2/8/8/8/8/6K1 | | | Arabisches Matt
@s 8/4N1pk/8/7R/8/8/8/6K1 | | | Anastasias Matt

- *Arabisches Matt*: Turm und Springer arbeiten zusammen; der Springer deckt den Turm und das Fluchtfeld. Es ist schon in arabischen Handschriften des Mittelalters beschrieben.
- *Anastasias Matt*: Ein Springer auf e7 nimmt dem König die Felder g6 und g8, ein Turm setzt auf der h-Linie matt. Der Name stammt aus einem Roman von Wilhelm Heinse aus dem Jahr 1803.

@s 2kr4/p2n4/B1p5/8/5B2/8/8/6K1 | | | Bodens Matt
@s 3rkr2/8/4Q3/8/8/8/8/4K3 | | | Epaulettenmatt

- *Bodens Matt*: Zwei Läufer auf sich kreuzenden Diagonalen setzen einen König matt, der lang rochiert hat. Benannt nach Samuel Boden, der es 1853 spielte.
- *Epaulettenmatt*: Die eigenen Türme stehen links und rechts vom König wie Schulterklappen und nehmen ihm die Fluchtfelder.

@s 6k1/5pQp/5P2/8/8/8/8/6K1 | | | Matt mit Bauernstütze
@s 5rk1/5pp1/4p3/6NQ/8/8/5PPP/6K1 b - - 0 1 | h7 | | Nach dem Läuferopfer droht Dh7#.

- *Matt mit Bauernstütze*: Ein Bauer auf f6 deckt die Dame auf g7. Wer einen Bauern auf f6 oder f3 vor dem gegnerischen König hat, sollte immer an dieses Bild denken.
- *Das klassische Läuferopfer*: Weiß schlägt mit dem Läufer auf h7 (Lxh7+ Kxh7), springt mit Schach nach g5 und bringt die Dame nach h5. Es heißt auch *griechisches Geschenk* und funktioniert nur, wenn der Springer f6 fehlt, kein Verteidiger g5 sicher beherrscht und die Dame schnell nach h5 kommt.

## Das Opfer {Opfer; Kombination; Opernpartie}

@ e2e4 e7e5 g1f3 d7d6 d2d4 c8g4 d4e5 g4f3 d1f3 d6e5 f1c4 g8f6 f3b3 d8e7 b1c3 c7c6 c1g5 b7b5 c3b5 c6b5 c4b5 b8d7 e1c1 a8d8 d1d7 d8d7 h1d1 e7e6 b5d7 f6d7 b3b8 d7b8 d1d8 | | | Die Opernpartie endete mit 16.Db8+ Sxb8 17.Td8#.

Eine *Kombination* verbindet mehrere Motive, oft mit einem *Opfer*: Man gibt Material bewusst her, um mehr zurückzubekommen oder mattzusetzen. Das berühmteste Beispiel spielte Paul Morphy 1858 in einer Loge der Pariser Oper gegen den Herzog Karl von Braunschweig und den Grafen Isouard: Nach einem Damenopfer setzte er mit seinem letzten Turm matt.

Man unterscheidet zwei Arten von Opfern. Ein *berechenbares* Opfer führt in einer überschaubaren Zugfolge zu Matt oder Materialgewinn; es ist eigentlich ein Tausch mit Verzögerung. Ein *echtes* Opfer dagegen gibt Material für Vorteile, die sich nicht bis zum Ende berechnen lassen: Entwicklungsvorsprung, einen offenen König, die Initiative. Der österreichische Angriffsspieler Rudolf Spielmann, der ein ganzes Buch über das Opfer schrieb, soll gesagt haben, er sehe die Kombinationen eines Aljechin genauso gut; nur bekomme er die Stellungen nicht, in denen sie möglich seien.

## Rettung in letzter Not {Dauerschach; Pattfalle}

@ 7k/5Q2/8/8/3q4/7p/r6P/7K w - - 0 1 | | f7g8 | Weiß am Zug rettet sich: 1.Dg8+! Kxg8, und Weiß ist patt.

Auch wer schlecht steht, hat taktische Mittel. Das wichtigste ist das *Dauerschach*: Kann der gegnerische König den Schachs nicht entkommen, endet die Partie remis. Ebenso rettend ist eine *Pattfalle*. Kann man nur noch mit einer einzigen Figur ziehen, opfert man genau diese Figur so, dass der Gegner sie schlagen muss. Danach hat man keinen Zug mehr und ist patt.

Im Diagramm steht Schwarz mit einem Turm mehr auf Gewinn. Doch der weiße König kann nicht ziehen, und der Bauer h2 ist blockiert. Nach 1.Dg8+! muss Schwarz die Dame schlagen, und Weiß ist patt. Wer im Vorteil ist, prüft deshalb vor jedem Zug, ob er dem Gegner ein Patt oder ein Dauerschach erlaubt. Hier spielst du Weiß.

! play

## Rechnen {Berechnung; Kandidatenzüge}

Wer eine Kombination spielen will, muss sie im Kopf durchrechnen, ohne die Steine zu berühren. Der sowjetische Großmeister Alexander Kotow hat dafür eine Methode beschrieben, die bis heute gelehrt wird:

- Suche zuerst alle *Kandidatenzüge*, also die Züge, die überhaupt in Frage kommen, und schreibe sie dir im Kopf auf.
- Rechne dann jeden Ast einmal und gründlich durch, statt zwischen den Varianten hin und her zu springen.
- Beurteile am Ende jeder Variante die Stellung, die entsteht, und vergleiche die Ergebnisse.
- Rechne erzwingende Züge tiefer als ruhige: Nach einem Schach hat der Gegner wenig Auswahl, nach einem ruhigen Zug sehr viel.

Die Stellung am Ende einer Variante muss man sich vorstellen können, als stünde sie auf dem Brett. Diese Fähigkeit wächst mit der Übung: mit Aufgaben, mit dem Nachspielen von Partien im Kopf und mit dem Lösen von Studien. Eine gute Gewohnheit ist es auch, nach einem gefundenen Gewinnzug noch einmal nach einem besseren zu suchen. Ein Spruch, der Emanuel Lasker zugeschrieben wird, sagt: Wenn du einen guten Zug siehst, suche einen besseren.

## Kleines Quiz

Acht Stellungen, in denen ein Motiv dieses Kapitels entscheidet. Welches, verrät die Aufgabe nicht.

? r2q3k/pp4pp/8/6N1/8/8/PP3PPP/R5K1 w - - 0 1 | g5f7 | Weiß gewinnt Material.
? r5k1/pp4pp/8/3q4/8/1P6/P3BPPP/R5K1 w - - 0 1 | e2c4 | Weiß gewinnt Material.

? 4q3/8/8/4k3/8/8/5PPP/R5K1 w - - 0 1 | a1e1 | Weiß gewinnt Material.
? r6k/pp4pp/7N/3Q4/8/8/5PPP/6K1 w - - 0 1 | d5g8 | Weiß setzt in zwei Zügen matt.

? 2rq2k1/5ppp/8/8/8/8/2Q2PPP/2R3K1 w - - 0 1 | c2c8 | Weiß gewinnt Material.
? r6k/6pp/8/4N3/2Q5/8/6PP/7K w - - 0 1 | e5f7 | Weiß setzt in vier Zügen matt.

? r1bBkb1r/pppn1ppp/8/3n4/3P4/8/PP2PPPP/R2QKBNR b KQkq - 0 7 | f8b4 | Schwarz am Zug gewinnt eine Figur.
? 2r1r1k1/1p3ppp/3p1b2/pq1P4/6Q1/5N2/PP2RPPP/4R1K1 w - - 2 19 | g4c4 | Weiß zieht. Die schwarze Dame hat zu viel zu tun.

# Strategie {Strategie}

Strategie heißt: einen Plan haben. Ein Bonmot, das Savielly Tartakower zugeschrieben wird, sagt es so: Taktik bedeutet zu wissen, was zu tun ist, wenn es etwas zu tun gibt; Strategie bedeutet zu wissen, was zu tun ist, wenn es nichts zu tun gibt.

## Die Elemente der Stellung {Stellungsbewertung; Steinitz}

Wilhelm Steinitz, der erste Weltmeister, zerlegte eine Stellung als Erster planmäßig in ihre Elemente. Wer am Zug ist und keine Taktik sieht, prüft sie der Reihe nach:

- **Material**: Wer hat mehr, und wie viel ist es in dieser Stellung wert?
- **Königssicherheit**: Wessen König steht offener, wer kann angreifen?
- **Bauernstruktur**: Wo sind Schwächen, Freibauern, offene Linien?
- **Aktivität der Figuren**: Welche Figuren stehen gut, welche schlecht, wer beherrscht die wichtigen Felder?
- **Raum und Zentrum**: Wer hat mehr Bewegungsfreiheit?
- **Entwicklung**: Wer hat mehr Figuren im Spiel, wer hat noch nicht rochiert?

Aus diesen Elementen leitete Steinitz Gesetze ab, die bis heute gelten. Ein Vorteil entsteht meist aus vielen kleinen Vorteilen, die man nach und nach anhäuft. Nur wer einen Vorteil hat, darf angreifen, und er muss es sogar, sonst verliert er ihn. Wer im Nachteil ist, verteidigt sich und wartet auf seine Gelegenheit. Das *Ungleichgewicht* einer Stellung, etwa Läufer gegen Springer oder Raum gegen eine feste Struktur, gibt beiden Seiten ihren Plan vor.

## Das Zentrum {Zentrum; Raumvorteil; Hypermoderne}

Wer das Zentrum beherrscht, hat mehr Raum und bringt seine Figuren schneller auf beide Flügel. Figuren in der Mitte sind beweglicher: Ein Springer auf e5 erreicht acht Felder, einer auf a1 nur zwei. Mehr Raum heißt auch, dass der Gegner seine Figuren schlechter umgruppieren kann.

Die klassische Schule um Siegbert Tarrasch verlangte, das Zentrum mit Bauern zu besetzen. Die *Hypermodernen* der 1920er-Jahre, allen voran Aron Nimzowitsch und Richard Réti, zeigten, dass man es auch aus der Ferne beherrschen kann, mit fianchettierten Läufern und Springern, um ein großes Bauernzentrum später anzugreifen. Beide Sichtweisen gehören heute zum Rüstzeug jedes Meisters.

Nach der Bauernstellung im Zentrum unterscheidet man:

- Das *offene Zentrum*: Die Zentrumsbauern sind getauscht. Es zählen Entwicklung und Figurenspiel; Läufer und Türme werden stark.
- Das *geschlossene Zentrum*: Die Bauern sind ineinander verkeilt. Das Spiel verlagert sich auf die Flügel, Springer werden wertvoller, und Pläne reifen langsam.
- Das *bewegliche Zentrum*: Eine Seite kann mit ihren Zentrumsbauern vorrücken und den Gegner zurückdrängen; die andere muss sie angreifen, bevor sie rollen.
- Das *Spannungszentrum*: Die Bauern stehen sich gegenüber, ohne zu tauschen. Wer die Spannung zur rechten Zeit löst, gewinnt oft die Initiative.

@ d2d4 g8f6 c2c4 g7g6 b1c3 f8g7 e2e4 d7d6 g1f3 e8g8 f1e2 e7e5 e1g1 b8c6 d4d5 c6e7 | | c4c5 f7f5 | Ein geschlossenes Zentrum aus der Königsindischen Verteidigung: Weiß greift am Damenflügel an, Schwarz am Königsflügel.

## Raum und Entwicklung {Entwicklung; Initiative; Tempo}

Ein *Tempo* ist ein Zug. Wer in der Eröffnung Tempi verschenkt, etwa durch mehrfaches Ziehen derselben Figur, gerät in Entwicklungsrückstand, und der rächt sich vor allem in offenen Stellungen. Ein Entwicklungsvorsprung ist allerdings ein vergänglicher Vorteil: Er muss genutzt werden, bevor der Gegner aufholt, meist indem man die Stellung öffnet.

Wer die *Initiative* hat, stellt Drohungen auf, auf die der Gegner reagieren muss; er bestimmt das Geschehen. Die Initiative ist oft wertvoller als ein Bauer. Raumvorteil wiederum gibt den eigenen Figuren Platz und beengt die gegnerischen. Wer wenig Raum hat, sollte Figuren tauschen, denn jede getauschte Figur macht die übrigen beweglicher. Wer viel Raum hat, vermeidet den Tausch.

## Königssicherheit {Königssicherheit; Bauernsturm}

In Eröffnung und Mittelspiel ist ein König in der Brettmitte gefährdet. Nach der Rochade schützen ihn seine Bauern. Ziehe sie nicht ohne Grund vor, denn jeder Bauernzug schafft Löcher, in die feindliche Figuren eindringen können. Erst im Endspiel, wenn die Damen getauscht sind, wird der König zu einer starken, aktiven Figur.

Haben beide Seiten nach verschiedenen Seiten rochiert, entscheidet oft das Tempo: Wer seine Bauern zuerst gegen den gegnerischen König vorwirft, öffnet Linien für Türme und Dame. Ein solcher *Bauernsturm* kostet den Angreifer nichts, denn die stürmenden Bauern schützen nicht seinen eigenen König. Haben beide Seiten auf derselben Seite rochiert, ist ein Bauernsturm dagegen riskant, weil er den eigenen König entblößt.

Eine alte Regel sagt: Greife auf dem Flügel an, auf den deine Bauernkette zeigt. Steht eine weiße Kette d4 und e5, zeigt sie zum Königsflügel, und dort liegen die Chancen von Weiß. Der Gegner sucht sein Gegenspiel auf der anderen Seite.

## Entgegengesetzte Rochaden {entgegengesetzte Rochaden}

Haben die Könige nach verschiedenen Seiten rochiert, der eine kurz und der andere lang, wird die Partie meist scharf. Jede Seite kann ihre Bauern gegen den gegnerischen König vorschieben, ohne den eigenen zu entblößen. Es beginnt ein Wettlauf: Wer zuerst Linien gegen den feindlichen König öffnet, gewinnt oft die Partie.

In solchen Stellungen zählt jedes Tempo mehr als ein Bauer. Man opfert ohne Zögern Material, um eine Linie zu öffnen, und verteidigt sich nur so viel wie nötig, denn jeder Verteidigungszug bremst den eigenen Angriff. Ein bekanntes Beispiel ist der Jugoslawische Angriff gegen die Drachenvariante aus dem *Eröffnungslexikon*: Weiß rochiert lang und stürmt mit den Bauern h und g, Schwarz greift auf dem Damenflügel an.

## Offene und geschlossene Stellungen {offene Stellung; geschlossene Stellung}

Wie eine Stellung zu behandeln ist, hängt vor allem von den Zentrumsbauern ab. Sind sie getauscht, ist die Stellung *offen*: Die Linien sind frei, Läufer und Türme kommen zur Geltung, und ein Entwicklungsvorsprung zählt doppelt, weil sich der gegnerische König schnell angreifen lässt. Hier zählt jedes Tempo, und die Taktik entscheidet.

Sind die Zentrumsbauern ineinander verkeilt, ist die Stellung *geschlossen*. Dann sind Springer oft besser als Läufer, das Spiel ist langsamer, und beide Seiten manövrieren hinter ihren Bauern. Den Plan zeigen die Bauernketten: Man spielt auf dem Flügel, in dessen Richtung die eigenen Bauern zeigen, so wie Weiß mit Bauern auf d4 und e5 am Königsflügel, und bereitet einen Bauernhebel vor, der dort Linien öffnet, wo die eigenen Figuren besser stehen.

Dazwischen liegen Stellungen mit *halboffenen* Linien, auf denen nur noch der Gegner einen Bauern hat, wie die c-Linie für Schwarz in der Sizilianischen Verteidigung.

## Die Bauernstruktur {Bauernstruktur; Doppelbauer; isolierter Bauer; rückständiger Bauer; Freibauer; hängende Bauern; Bauernkette}

@ 8/5ppp/3p4/P7/4P3/2P5/2P3PP/8 | a5 c2 c3 e4 | | Weiß hat einen Freibauern auf a5, Doppelbauern auf c2 und c3 und einen isolierten Bauern auf e4.

»Die Bauern sind die Seele des Schachspiels«, schrieb François-André Danican Philidor 1749. Weil Bauern nicht zurückziehen können, bleibt jede Bauernstruktur lange bestehen und bestimmt die Pläne beider Seiten.

- *Doppelbauern* stehen auf derselben Linie hintereinander und können sich nicht gegenseitig decken. Dafür öffnen sie oft eine Linie für einen Turm.
- Ein *isolierter Bauer* hat keine eigenen Bauern auf den Nachbarlinien; er muss von Figuren geschützt werden, und das Feld vor ihm wird zum Stützpunkt des Gegners.
- Ein *rückständiger Bauer* ist hinter seinen Nachbarn zurückgeblieben und kann nicht gefahrlos vorrücken; das Feld vor ihm wird oft zum Vorposten des Gegners.
- *Hängende Bauern* sind zwei Bauern nebeneinander, etwa auf c4 und d4, ohne Nachbarn. Sie sind beweglich und beherrschen viele Felder, doch wenn einer vorrückt, entstehen Löcher.
- Ein *Freibauer* hat keine gegnerischen Bauern mehr vor sich, weder auf seiner Linie noch auf den Nachbarlinien. Freibauern müssen laufen!

## Der isolierte Damenbauer {Isolani; Blockade}

@ e2e4 c7c6 d2d4 d7d5 e4d5 c6d5 c2c4 g8f6 b1c3 e7e6 g1f3 f8e7 c4d5 f6d5 f1d3 b8c6 e1g1 e8g8 | d4 d5 e5 | | Weiß hat einen isolierten Damenbauern. Er greift an, Schwarz blockiert das Feld d5.

Eine der wichtigsten Strukturen der Schachstrategie entsteht aus vielen Eröffnungen, etwa dem Damengambit, der Caro-Kann-Verteidigung oder der Französischen. Der weiße Bauer d4 hat keine Nachbarn. Das hat zwei Seiten.

Für Weiß spricht: Der Bauer beherrscht die Felder e5 und c5, auf denen sich seine Springer festsetzen. Die halboffenen Linien c und e gehören seinen Türmen. Weiß hat mehr Raum und meist Angriffschancen am Königsflügel. Oft löst er die Spannung mit dem Durchbruch d4-d5, der die Stellung im richtigen Moment öffnet.

Für Schwarz spricht: Das Feld d5 vor dem Bauern kann kein weißer Bauer mehr angreifen. Dort stellt Schwarz eine Figur auf, am besten einen Springer, der den Bauern *blockiert*. Mit jedem Figurentausch schwindet die weiße Angriffskraft, und im Endspiel ist der isolierte Bauer nur noch eine Schwäche. Nimzowitsch prägte dafür den Satz: Erst hemmen, dann blockieren, dann vernichten.

## Bauernketten und Minoritätsangriff {Bauernkette; Minoritätsangriff; Bauernmehrheit}

@s e2e4 e7e6 d2d4 d7d5 e4e5 c7c5 c2c3 b8c6 g1f3 d8b6 | d4 | | Französisch: Schwarz greift die Basis d4 der weißen Kette an.
@s d2d4 d7d5 c2c4 e7e6 b1c3 g8f6 c1g5 f8e7 e2e3 e8g8 g1f3 b8d7 c4d5 e6d5 f1d3 c7c6 d1c2 f8e8 e1g1 d7f8 a1b1 | b2 b4 b5 | | Die Karlsbader Struktur: Weiß plant b4 und b5.

Eine *Bauernkette* sind schräg hintereinander stehende Bauern, die sich decken, etwa d4 und e5. Nimzowitsch lehrte, eine Kette an ihrer *Basis* anzugreifen, dem hintersten Bauern, denn fällt die Basis, verliert die ganze Kette ihren Halt. In der Französischen Verteidigung greift Schwarz deshalb mit …c5 den Bauern d4 an, nicht den Bauern e5.

Eine *Bauernmehrheit* besteht, wenn eine Seite auf einem Flügel mehr Bauern hat als die andere. Eine gesunde Mehrheit kann einen Freibauern erzwingen, und eine Mehrheit am Damenflügel ist im Endspiel besonders wertvoll, weil ihr Freibauer weit vom König entfernt entsteht.

Überraschenderweise greift man manchmal mit der *Minderheit* an. Im *Minoritätsangriff* der Karlsbader Struktur schiebt Weiß seine zwei Bauern a und b gegen die drei schwarzen Bauern a, b und c vor. Nach b4-b5 und dem Tausch auf c6 bleibt Schwarz ein schwacher Bauer auf c6 oder d5, den die weißen Figuren dann belagern.

## Freibauern {Freibauer; Blockade; entfernter Freibauer}

Ein Freibauer ist umso stärker, je weiter er vorgerückt ist. Ein *gedeckter* Freibauer wird von einem eigenen Bauern geschützt, *verbundene* Freibauern decken sich gegenseitig und sind gemeinsam kaum aufzuhalten. Ein *entfernter* Freibauer steht weit weg vom Geschehen und lenkt den gegnerischen König ab, während der eigene König auf dem anderen Flügel aufräumt.

Gegen einen Freibauern hilft die *Blockade*: Eine Figur stellt sich vor ihn und hält ihn auf. Der beste Blockeur ist der Springer, denn er verliert vor dem Bauern nichts von seiner Kraft und springt von dort aus weiter. Eine Dame oder ein Turm als Blockeur dagegen ist eine Verschwendung.

## Schwache Felder {schwaches Feld; Loch; Farbkomplex}

Ein *schwaches Feld* ist ein Feld, das von keinem eigenen Bauern mehr gedeckt werden kann. Steht es in der eigenen Hälfte, nennt man es auch ein *Loch*: Dort kann sich eine gegnerische Figur dauerhaft festsetzen. Löcher entstehen durch Bauernzüge, und weil Bauern nicht zurückziehen, bleiben sie für immer.

Fehlt ein Läufer, werden oft alle Felder seiner Farbe schwach: Man spricht von einem schwachen *Farbkomplex*. Wer etwa nach …g6 seinen schwarzfeldrigen Läufer tauscht, muss mit Löchern auf f6 und h6 leben, in die eine gegnerische Dame oder ein Springer eindringen.

## Gute und schlechte Läufer {schlechter Läufer; Läuferpaar; ungleichfarbige Läufer}

Ein Läufer, dessen eigene Bauern auf seiner Feldfarbe festgelegt sind, ist *schlecht*: Er beißt auf Granit. Stelle deine Bauern deshalb eher auf die Farbe, die dein Läufer nicht beherrscht. Beide Läufer zusammen, das *Läuferpaar*, sind in offenen Stellungen oft stärker als Läufer und Springer, weil sie gemeinsam Felder beider Farben beherrschen.

*Ungleichfarbige Läufer* haben zwei Gesichter. Im Mittelspiel begünstigen sie den Angreifer, denn sein Läufer greift Felder an, die der gegnerische Läufer nie verteidigen kann. Im Endspiel dagegen führen sie oft zum Remis, selbst mit zwei Bauern weniger, weil der Verteidiger die Felder einer Farbe zur Festung macht.

## Läufer gegen Springer {Läufer gegen Springer}

Ob ein Läufer oder ein Springer stärker ist, entscheidet die Stellung. Der Läufer liebt offene Stellungen mit Bauern auf beiden Flügeln, denn er überquert das Brett mit einem Zug. Der Springer liebt geschlossene Stellungen und feste Stützpunkte; er kann Felder beider Farben angreifen und springt über Bauernketten hinweg.

Ein guter Springer auf einem Vorposten gegen einen schlechten Läufer, der hinter den eigenen Bauern steht, ist das klassische Bild eines strategischen Vorteils. Umgekehrt ist ein Läufer gegen einen Springer im Endspiel mit Bauern auf beiden Flügeln oft entscheidend überlegen.

## Springer und Vorposten {Vorposten}

@ r4rk1/pp3ppp/3p4/3N4/4P3/8/PPP2PPP/R4RK1 | d5 | | Der Springer auf d5 steht auf einem Vorposten: Der Bauer e4 deckt ihn, und kein schwarzer Bauer kann ihn vertreiben.

Springer brauchen feste Stützpunkte. Ein *Vorposten* ist ein Feld in der gegnerischen Hälfte, das ein eigener Bauer deckt und das kein gegnerischer Bauer mehr angreifen kann. Für einen Springer ist das der ideale Platz. Oft lohnt es sich, viele Züge zu investieren, um einen Springer dorthin zu bringen, und eine Figur des Gegners, die dasselbe Feld beherrschen könnte, vorher abzutauschen.

@ e2e4 c7c5 g1f3 b8c6 d2d4 c5d4 f3d4 g8f6 b1c3 e7e5 d4b5 d7d6 c1g5 a7a6 b5a3 b7b5 g5f6 g7f6 c3d5 | d5 | | Aus der Sweschnikow-Variante: Der Springer auf d5 und der rückständige Bauer d6 bestimmen das Spiel.

## Türme und offene Linien {offene Linie; halboffene Linie; siebte Reihe}

Türme brauchen offene Linien, also Linien ohne Bauern. Eine *halboffene* Linie hat nur gegnerische Bauern; dort greift der Turm einen Bauern an. Von einer offenen Linie dringen Türme oft auf die siebte Reihe ein, wo sie Bauern angreifen und den gegnerischen König auf der Grundreihe einsperren. Zwei Türme auf der siebten Reihe, die *Schweine*, wie man im Schachjargon sagt, entscheiden die Partie häufig.

Gibt es keine offene Linie, schafft man eine, meist mit einem Bauernhebel. Und gehört eine offene Linie beiden Seiten, gewinnt sie, wer seine Türme dort zuerst verdoppelt oder wer die Eindringfelder beherrscht.

## Prophylaxe {Prophylaxe}

Nimzowitsch nannte es *Prophylaxe*: Man verhindert die Pläne des Gegners, bevor er sie ausführen kann. Der Weltmeister Tigran Petrosjan machte daraus einen ganzen Stil, und auch Anatoli Karpow war ein Meister darin. Die Grundfrage lautet: Was will mein Gegner, wenn er jetzt am Zug wäre? Oft ist der beste Zug einer, der diesen Plan vereitelt, statt einen eigenen zu verfolgen.

Ein kleines Beispiel ist das Luftloch h3, das ein Grundreihenmatt verhindert und zugleich das Feld g4 für die gegnerischen Figuren sperrt. Ein großes Beispiel ist ein Springer, der lange Wege geht, um ein Feld zu besetzen, über das der Gegner sonst einbrechen würde.

## Die schlechteste Figur {schlechteste Figur}

Wenn weder Angriff noch Kombination in Sicht sind, hilft eine einfache Frage: Welche meiner Figuren steht am schlechtesten? Ein Läufer hinter den eigenen Bauern, ein Springer am Rand, ein Turm, der noch nicht mitspielt. Diese Figur bringt man auf ein besseres Feld, und oft ergibt sich daraus schon der Plan für die nächsten Züge.

Dieselbe Frage stellt man für den Gegner: Welche seiner Figuren ist schwach, und wie verhindere ich, dass sie besser wird? Viele Großmeister gewinnen ihre Partien nicht mit spektakulären Opfern, sondern indem sie Zug um Zug ihre Figuren verbessern, bis der Gegner keine guten Züge mehr hat.

## Tausch und Plan {Abtausch; Plan; Prinzip der zwei Schwächen}

Wer mehr Material hat, sollte Figuren tauschen, aber keine Bauern: Je leerer das Brett, desto deutlicher zählt der Vorteil. Wer im Nachteil ist, vermeidet den Tausch und sucht Verwicklungen. Tausche deine schlechten Figuren gegen gute des Gegners, und tausche die Figuren, die seine Schwächen verteidigen. Behalte dagegen die Figuren, die angreifen.

Jeder Zug sollte einem Plan dienen: eine Schwäche schaffen und angreifen, eine Linie öffnen, die eigenen Figuren verbessern. Die Frage »Welche ist meine schlechteste Figur?« führt oft zum besten Zug. Ein Plan entsteht aus der Stellung: Wo sind die Schwächen? Welche Felder brauche ich? Wohin gehören meine Figuren?

Eine Schwäche allein lässt sich oft verteidigen. Das *Prinzip der zwei Schwächen* besagt: Wer eine zweite Schwäche auf dem anderen Flügel schafft, überlastet die Verteidigung, denn die gegnerischen Figuren können nicht an zwei Orten zugleich sein. Damit verbunden ist ein Grundsatz, den der Trainer Michail Schereschewski in seinem Buch über Endspielstrategie berühmt gemacht hat: Nicht hetzen! Wer im Vorteil ist, verbessert in Ruhe seine Stellung, bevor er den entscheidenden Schlag führt, und lässt dem Gegner keine Gegenchancen.

> Ein Satz, der Nimzowitsch zugeschrieben wird, lautet: Die Drohung ist stärker als ihre Ausführung. Eine Drohung bindet den Gegner, eine ausgeführte befreit ihn.

## Das Qualitätsopfer {Qualitätsopfer}

Einen Turm für einen Läufer oder Springer herzugeben, heißt ein *Qualitätsopfer*. Taktisch bringt man es, um einen Angriff zu öffnen oder den König zu entblößen. Es gibt aber auch das positionelle Qualitätsopfer: Man gibt die Qualität, weil die Leichtfigur danach stärker ist als der Turm, etwa ein Springer auf einem unangreifbaren Vorposten, oder weil die gegnerische Bauernstellung zerstört wird.

Ein Meister dieser Kunst war Tigran Petrosjan. Im Kandidatenturnier von Zürich 1953 bot er gegen Samuel Reshevsky mit 25…Te6 die Qualität an, um seinen Springer nach d5 zu bringen und die weißen Zentrumsbauern zu blockieren. Seitdem gilt dieser Zug als Musterbeispiel für ein Opfer, das keinen Angriff bringt, sondern eine bessere Stellung.

## Vom Mittelspiel ins Endspiel {Abwicklung}

Viele Partien werden beim Übergang ins Endspiel entschieden. Bevor du tauschst, stelle dir das entstehende Endspiel vor: Ist der König aktiv? Gibt es einen entfernten Freibauern? Ist der Läufer gut oder schlecht? Ein Bauer mehr gewinnt in einem Bauernendspiel fast immer, in einem Turmendspiel oft nicht, und mit ungleichfarbigen Läufern selten.

Wer einen Vorteil hat, wickelt in ein Endspiel ab, das er sicher kennt. Deshalb lohnt sich das Studium der Endspiele auch für Spieler, die lieber angreifen: Wer weiß, welche Endspiele gewonnen sind, weiß auch, welche Tauschaktionen er im Mittelspiel anstreben muss. Mehr dazu steht in der *Endspiel-Fibel*.
`,
    },
    endgame: {
      title: 'Endspiel-Fibel',
      subtitle: 'Grundmatts · Bauern · Türme',
      short: 'Endspiel',
      preface: `
# Vorwort

Im Endspiel zeigt sich, was ein Vorteil wert ist. Diese Fibel erklärt die Stellungen und Regeln, die jeder Schachspieler kennen sollte: wie man mit Dame oder Turm mattsetzt, wann ein Bauer allein durchläuft, was es mit der Opposition auf sich hat und wie man Turmendspiele gewinnt oder hält. Dazu kommen die Endspiele der Leichtfiguren, Dame gegen Turm, Festungen, in denen sich die schwächere Seite rettet, und berühmte Studien, die Kunstwerke des Endspiels.

Unter manchen Diagrammen steht *Gegen den Computer ausspielen*. Damit kommt die Stellung auf das Brett, und du spielst sie gegen den stärksten Computergegner aus, der sich zäh verteidigt und genau angreift. Solche Übungspartien zählen nicht für deine Statistik.
`,
      text: `
# Der König im Endspiel {Endspiel}

Sind die Damen und die meisten Figuren getauscht, beginnt das Endspiel. Nun gelten andere Gesetze als im Mittelspiel:

- Der König wird zur Kampffigur. Führe ihn ins Zentrum und zu den Bauern.
- Freibauern müssen laufen: Ein Bauer, den kein gegnerischer Bauer mehr aufhalten kann, ist oft so viel wert wie eine Figur.
- Wer Material mehr hat, tauscht Figuren, aber keine Bauern; wer weniger hat, tauscht Bauern.
- Das Patt ist die letzte Rettung des Unterlegenen. Wer gewinnt, behält die Fluchtfelder des gegnerischen Königs im Auge.
- Nicht hetzen: Im Endspiel läuft selten etwas weg. Wer im Vorteil ist, verbessert erst König und Figuren, bevor er die Entscheidung sucht.

Ein Begriff kehrt im Endspiel ständig wieder: der *Zugzwang*. So nennt man eine Stellung, in der die Seite am Zug jeden Zug lieber unterlassen würde, weil jeder ihre Stellung verschlechtert. Im Mittelspiel ist Zugzwang selten, im Endspiel mit wenigen Steinen entscheidet er ganze Partien.

# Die Grundmatts {Grundmatt}

König und Dame oder König und Turm setzen einen einzelnen König immer matt, aber nur am Rand des Brettes. Die Kunst besteht darin, ihn dorthin zu drängen.

## Matt mit der Dame {Damenmatt}

@ 8/8/8/4k3/8/8/8/3QK3 w - - 0 1 | | | Weiß am Zug setzt in höchstens zehn Zügen matt.

Die Dame engt den König ein: Sie steht einen Springerzug von ihm entfernt und folgt ihm, sodass sein Käfig mit jedem Zug kleiner wird. Steht er am Rand, kommt der eigene König heran, bis die Dame mattsetzen kann, gedeckt vom König oder auf der Randreihe.

! play

@s 4k3/4Q3/4K3/8/8/8/8/8 | | | Matt am Rand.
@s k7/8/1Q6/8/8/8/8/K7 | | | Vorsicht: Schwarz am Zug ist patt.

Hat der König nur noch ein oder zwei Felder, droht das Patt. Lass ihm immer einen Zug, bis dein eigener König zur Stelle ist.

## Matt mit dem Turm {Turmmatt}

@ 8/8/8/4k3/8/8/8/R3K3 w - - 0 1 | | | Weiß am Zug: Der Turm schneidet ab, der König drängt.

Der Turm allein kann den König nur abschneiden, nicht zurückdrängen; das besorgt der eigene König. Er stellt sich dem gegnerischen mit einem Feld Abstand gegenüber, und der Turm gibt Schach: Der König muss eine Reihe zurück. Hat er gerade keinen Zug, macht der Turm einen Wartezug. Am Rand angekommen, setzt das Schach auf der Randreihe matt. Mit genauem Spiel dauert das höchstens 16 Züge.

! play

@ R3k3/8/4K3/8/8/8/8/8 | | | Turmmatt: Der Turm beherrscht die achte Reihe, der König die Fluchtfelder.

## Zwei Läufer {Läuferpaar; zwei Springer}

@ 7k/8/4BBK1/8/8/8/8/8 | | | Matt mit zwei Läufern.

Auch zwei Läufer setzen gemeinsam mit dem König matt: Nebeneinander bilden sie eine Mauer, die der gegnerische König nicht überschreiten kann, und mit jedem Zug schieben sie diese Mauer ein Stück weiter. Das Matt gelingt nur in einer Ecke und dauert mit genauem Spiel höchstens 19 Züge.

Zwei Springer allein können dagegen kein Matt erzwingen: Der verteidigende König entkommt immer, oder er wird patt. Merkwürdigerweise ändert sich das, wenn der Verteidiger noch einen Bauern hat, denn dann hat er Züge und kann nicht mehr patt werden. Der russische Studienkomponist Alexei Troizki hat Anfang des 20. Jahrhunderts untersucht, wie weit dieser Bauer vorgerückt sein darf; seine Grenze heißt die *Troizki-Linie*.

## Läufer und Springer {Läufer und Springer; W-Manöver}

@ 8/8/8/4k3/8/8/8/2B1KN2 w - - 0 1 | | | Weiß am Zug gewinnt, aber nur in einer weißfeldrigen Ecke. Das kostet bis zu 33 Züge.

Das schwierigste Grundmatt: König, Läufer und Springer setzen nur in einer Ecke matt, deren Farbe der Läufer beherrscht. Zuerst treibt man den König an den Rand. Flüchtet er in die falsche Ecke, muss man ihn an der Kante entlang in die richtige treiben. Dafür gibt es eine Zugfolge, bei der der Springer ein W auf das Brett zeichnet: das *W-Manöver*.

Wer dieses Endspiel einmal gegen einen guten Verteidiger gewonnen hat, versteht, wie König, Läufer und Springer zusammenarbeiten müssen. In der Turnierpraxis kommt es selten vor, und doch haben selbst Großmeister es schon verdorben. Die 50-Züge-Regel ist dabei ein echter Gegner.

! play

# Bauernendspiele {Bauernendspiel}

Stehen nur noch Könige und Bauern auf dem Brett, entscheidet oft ein einziges Tempo. Bauernendspiele lassen sich genauer berechnen als jede andere Phase der Partie, und wer sie beherrscht, weiß in jeder Abwicklung, ob sie gewinnt. Ein Bauer mehr reicht hier fast immer zum Sieg.

## Die Quadratregel {Quadratregel; Freibauer}

@ 8/8/8/5k2/P7/8/8/7K w - - 0 1 | a4 e4 e8 a8 | a4a8 | Weiß am Zug: Der König steht außerhalb des Quadrats, der Bauer läuft durch.

Kann ein König einen Freibauern noch einholen? Man denkt sich ein Quadrat, dessen eine Seite vom Bauern bis zu seinem Umwandlungsfeld reicht. Kann der König mit seinem Zug in dieses Quadrat treten, holt er den Bauern ein, sonst läuft der Bauer durch. Ist die Seite mit dem Bauern am Zug, muss der König schon darin stehen. Ein Bauer auf seiner Grundreihe zählt wegen des Doppelschritts, als stünde er ein Feld weiter.

Im Diagramm reicht das Quadrat von a4 bis e8. Mit Schwarz am Zug träte der König mit Ke5 hinein; mit Weiß am Zug ist es dafür zu spät.

! play

## Die Opposition {Opposition; Schlüsselfeld; entfernte Opposition}

@ 4k3/8/4K3/4P3/8/8/8/8 w - - 0 1 | d6 f6 | | Weiß am Zug gewinnt mit Kd6 oder Kf6.

Stehen sich die Könige auf einer Linie mit einem Feld Abstand gegenüber, hat derjenige die *Opposition*, der nicht am Zug ist: Der andere muss zur Seite ausweichen und den Weg freigeben.

Mit König und Bauer gegen König gewinnt, wessen König vor den Bauern kommt. Die entscheidenden Felder, die *Schlüsselfelder*, liegen zwei Reihen vor dem Bauern; steht der Bauer schon auf der fünften oder sechsten Reihe, gehören auch die Felder direkt vor ihm dazu. Erreicht der König eines davon, ist die Partie gewonnen. Im Diagramm steht er schon darauf: Nach 1.Kd6 Kd8 2.e6 Ke8 3.e7 Kf7 4.Kd7 wird der Bauer zur Dame.

! play

Stehen die Könige mit drei oder fünf Feldern Abstand auf einer Linie, spricht man von *entfernter Opposition*. Auch sie gehört dem, der nicht am Zug ist, und wer sie hält, kann sie mit jedem Schritt in eine nahe Opposition verwandeln. Opposition gibt es auch schräg, auf einer Diagonalen. Allen Formen gemeinsam ist: Der Abstand ist ungerade, und die andere Seite muss ziehen.

## Zugzwang und Dreiecksmanöver {Zugzwang; Dreiecksmanöver; gegenseitiger Zugzwang}

In manchen Stellungen verliert, wer am Zug ist, ganz gleich auf welcher Seite: ein *gegenseitiger Zugzwang*. Wer dann die Wahl hat, versucht, dem Gegner den Zug zuzuschieben. Ein Bauer, der noch ein Feld vorrücken kann, ist dafür ein wertvolles *Reservetempo*.

Hat man keine Bauernzüge mehr, hilft oft das *Dreiecksmanöver*: Der eigene König geht in drei Zügen ein Dreieck ab und steht wieder auf demselben Feld, während der gegnerische König, dessen Felder enger begrenzt sind, für die gleiche Rückkehr nur zwei Züge braucht oder gar nicht ausweichen kann. Nach dem Dreieck ist dieselbe Stellung entstanden, aber mit dem Gegner am Zug.

## Der entfernte Freibauer {entfernter Freibauer}

@ 8/6pp/8/4k3/P7/4K3/6PP/8 w - - 0 1 | a4 | | Weiß hat einen entfernten Freibauern und gewinnt.

Ein Freibauer weit weg von den übrigen Bauern ist im Bauernendspiel meist entscheidend. Der gegnerische König muss ihn aufhalten und entfernt sich dabei von seinen eigenen Bauern. Inzwischen marschiert der König der stärkeren Seite auf den anderen Flügel und räumt dort ab. Oft opfert man den entfernten Freibauern sogar, nur um den gegnerischen König wegzulocken.

Im Diagramm rückt Weiß mit dem a-Bauern vor. Der schwarze König holt ihn ein, steht dann aber in der Ecke, während der weiße König die Bauern g7 und h7 schlägt und selbst einen Bauern zur Dame führt.

! play

## Der Durchbruch {Durchbruch}

@ 7k/ppp5/8/PPP5/8/8/8/7K w - - 0 1 | | b5b6 | Weiß am Zug bricht durch: 1.b6!

Drei Bauern gegen drei auf benachbarten Linien, und beide Könige weit weg: Die Seite, deren Bauern bereits die fünfte Reihe erreicht haben, gewinnt mit einem *Durchbruch*. Nach 1.b6! nimmt Schwarz mit einem der beiden Bauern. Auf 1…axb6 folgt 2.c6! bxc6 3.a6, auf 1…cxb6 folgt 2.a6! bxa6 3.c6, und in beiden Fällen erreicht ein weißer Bauer das Umwandlungsfeld, bevor der schwarze König zur Stelle ist.

! play

## Der Randbauer {Randbauer}

@ k7/8/K7/P7/8/8/8/8 | | | Remis: Der schwarze König verlässt die Ecke nicht.

Mit einem Bauern auf der a- oder h-Linie helfen diese Regeln nicht weiter: Erreicht der verteidigende König die Ecke vor dem Bauern, ist er nicht mehr zu vertreiben, ohne dass er patt wird. Das Endspiel ist remis. Es genügt sogar, dass der verteidigende König die Felder vor dem Bauern beherrscht, etwa auf c7 oder c8 gegen einen Bauern auf a5.

## Der geschützte Freibauer {geschützter Freibauer}

Ein Freibauer, den ein eigener Bauer deckt, heißt *geschützter Freibauer*. Im Bauernendspiel ist er Gold wert: Der gegnerische König kann ihn nicht schlagen, denn das Feld ist gedeckt, und doch darf er sich nie weit von ihm entfernen, weil der Bauer sonst losläuft. Er ist an ihn gebunden wie an eine Kette.

Der eigene König hat dagegen freie Hand. Er geht auf den anderen Flügel und schlägt dort die Bauern, während der gegnerische König nur zusehen kann. Darum ist ein geschützter Freibauer oft mehr wert als ein Bauer mehr an anderer Stelle. Wer ihn gegen sich hat, muss den deckenden Bauern angreifen oder selbst einen Freibauern schaffen, bevor der gegnerische König bei den eigenen Bauern ankommt.

## Abdrängen {Abdrängen}

Im Wettlauf können sich die Könige gegenseitig den Weg versperren. Ein König, der sich dem gegnerischen in den Weg stellt, sodass dieser einen Umweg gehen muss, *drängt ihn ab*. Weil ein Umweg Züge kostet, entscheidet das Abdrängen oft Bauernendspiele: Der verteidigende König kommt einen Zug zu spät.

Dieselbe Idee wirkt in Turmendspielen, wo der Turm den gegnerischen König mit einem Schach auf die falsche Seite drängt, und im Wettlauf zweier Freibauern. Der Weg eines Königs über das Brett ist dabei oft überraschend beweglich: Die Réti-Studie, die nun folgt, zeigt, wie ein König auf einer Diagonale zwei Ziele zugleich verfolgen kann, ohne Zeit zu verlieren.

## Die Réti-Studie {Réti-Studie; Studie}

@ 7K/8/k1P5/7p/8/8/8/8 w - - 0 1 | | h8g7 | Weiß am Zug hält remis, obwohl er den schwarzen Bauern nicht einholen kann.

Richard Réti veröffentlichte 1921 eine Studie, die wie ein Zauberkunststück wirkt. Der weiße König steht weit außerhalb des Quadrats des Bauern h5, und der schwarze König bewacht den weißen Bauern. Doch der König zieht diagonal, und auf der Diagonalen verfolgt er zwei Ziele zugleich: 1.Kg7! h4 2.Kf6 Kb6 3.Ke5! Nun holt er entweder den Bauern h ein, oder er unterstützt den eigenen Bauern: 3…h3 4.Kd6 h2 5.c7 h1D 6.c8D mit Remis, und auf 3…Kxc6 folgt 4.Kf4, und der König steht im Quadrat.

Die Lehre der Studie: Ein König auf der Diagonalen kommt genauso schnell voran wie auf der Geraden, und unterwegs kann er Drohungen in zwei Richtungen aufstellen. Hier spielst du Weiß und musst das Remis finden.

! play

## Kleines Quiz

Vier Bauernendspiele, in denen genau ein Zug zum Ziel führt.

? 8/8/8/4k3/8/3K4/4P3/8 w - - 0 1 | d3e3 | Weiß zieht und gewinnt.
? 8/8/8/7k/8/1P6/8/7K w - - 0 1 | b3b4 | Weiß zieht und gewinnt.

? 7k/ppp5/8/PPP5/8/8/8/7K w - - 0 1 | b5b6 | Weiß zieht und gewinnt.
? 7K/8/k1P5/7p/8/8/8/8 w - - 0 1 | h8g7 | Weiß zieht und hält remis.

# Leichtfigurenendspiele {Leichtfigurenendspiel}

In Endspielen mit Läufern und Springern kommt es auf die Bauernstellung an: Sie entscheidet, welche Figur stark und welche schwach ist. Der König ist hier noch wichtiger als in Turmendspielen, denn die Leichtfiguren allein können einen aktiven König kaum aufhalten.

## Läufer gegen Springer {Läufer gegen Springer}

Mit Bauern auf beiden Flügeln ist der Läufer dem Springer meist überlegen: Er wechselt mit einem Zug von einem Flügel zum anderen, während der Springer dafür drei oder vier Züge braucht. Ein Freibauer am Rand ist für den Springer besonders unangenehm, denn dort hat er nur wenige Felder, um ihn aufzuhalten.

Stehen alle Bauern auf einem Flügel oder ist die Stellung geschlossen, wird der Springer gleichwertig oder sogar stärker, vor allem gegen einen schlechten Läufer, dessen eigene Bauern auf seiner Farbe feststehen. Wer den Läufer hat, stellt seine Bauern deshalb auf die andere Farbe, und wer den Springer hat, versucht, die gegnerischen Bauern auf der Farbe des Läufers festzulegen.

## Ungleichfarbige Läufer {ungleichfarbige Läufer}

Hat jede Seite nur einen Läufer, und laufen sie auf verschiedenen Farben, ist das Endspiel oft selbst mit zwei Bauern weniger remis. Der Verteidiger stellt König und Läufer auf die Felder vor den Bauern, die sein Läufer beherrscht, und dort kommt kein gegnerischer Stein vorbei. Gewinnchancen hat die stärkere Seite vor allem mit zwei Freibauern, die weit voneinander entfernt sind: Dann kann ein Läufer nicht beide aufhalten und der König nicht überall zugleich sein.

## Gleichfarbige Läufer {gleichfarbige Läufer}

Laufen beide Läufer auf derselben Farbe, kämpfen sie um dieselben Felder, und ein Bauer mehr gewinnt viel öfter als mit ungleichfarbigen Läufern. Ein Läufer greift die gegnerischen Bauern an, die auf seiner Farbe stehen; deshalb stellt man die eigenen Bauern auf die andere Farbe, wo der gegnerische Läufer sie nicht erreicht.

Mit Läufer und einem Bauern gegen Läufer hält der Verteidiger meist remis, wenn sein König vor dem Bauern auf einem Feld steht, das der gegnerische Läufer nicht angreifen kann: Von dort lässt er sich nicht vertreiben. Steht der König nicht vor dem Bauern, versucht der Angreifer, den gegnerischen Läufer von der Diagonale zu verdrängen, auf der er den Bauern aufhält, oft indem er ihm den eigenen Läufer in den Weg stellt.

## Springerendspiele {Springerendspiel}

Michail Botwinnik sagte, Springerendspiele seien eigentlich Bauernendspiele. Gemeint ist: Wie im Bauernendspiel entscheiden Königsstellung, Tempo und Freibauern, und ein Bauer mehr gewinnt meist. Ein Springer braucht viele Züge, um die Seite zu wechseln, und gegen einen weit vorgerückten Freibauern ist er oft machtlos. Dafür lassen sich mit Springern überraschende Gabeln finden, die man in keiner anderen Figurenkombination hat.

## Springer gegen Bauern {Springer gegen Bauer}

Ein Springer hält einen einzelnen Freibauern auf, wenn er rechtzeitig ein Feld vor ihm erreicht; steht er erst einmal vor dem Bauern, ist er schwer zu vertreiben. Am schwersten tut er sich mit einem Randbauern: Am Rand hat er nur wenige Felder, und ein Bauer auf der siebten Reihe, gestützt von seinem König, ist oft nicht mehr zu halten.

Gegen zwei verbundene Freibauern ist ein Springer allein meist machtlos, gegen zwei weit getrennte erst recht. Hier muss der König helfen. Umgekehrt gilt: Wer gegen einen Springer spielt, schafft Freibauern auf beiden Flügeln oder am Rand, wo der Springer am langsamsten ist. Für den Weg von einem Flügel zum anderen braucht er viele Züge, und gerade diese Züge fehlen ihm im Endspiel.

# Turmendspiele {Turmendspiel}

Turmendspiele sind die häufigsten Endspiele überhaupt; etwa jede zweite Partie, die ein Endspiel erreicht, landet in einem. Ein Bonmot, das Savielly Tartakower zugeschrieben wird, sagt, alle Turmendspiele seien remis. Ganz so ist es nicht, aber ein Bauer mehr reicht hier oft nicht zum Sieg. Zwei Stellungen muss man kennen: die eine zum Gewinnen, die andere zum Halten.

## Die Lucena-Stellung {Lucena-Stellung; Brückenbau}

@ 1K1k4/1P6/8/8/8/8/r7/2R5 w - - 0 1 | | | Weiß am Zug gewinnt mit dem Brückenbau.

Der weiße König steht vor seinem Bauern auf der siebten Reihe, sein Turm schneidet den schwarzen König ab, und der schwarze Turm hält den weißen König mit Schachs fest. Weiß gewinnt, indem er eine *Brücke* baut: 1.Td1+ Ke7 2.Td4! Der Turm geht auf die vierte Reihe. Nun tritt der König heraus, und gegen die Schachs von der Seite stellt sich der Turm dazwischen: 2…Ta1 3.Kc7 Tc1+ 4.Kb6 Tb1+ 5.Kc6 Tc1+ 6.Kb5 Tb1+ 7.Tb4.

! play

## Die Philidor-Stellung {Philidor-Stellung}

@ 3k4/8/r7/3PK3/8/8/8/7R b - - 0 1 | | | Schwarz am Zug hält remis.

Der verteidigende König steht vor dem Bauern, sein Turm auf der dritten Reihe von ihm aus gesehen. Dort hält er den weißen König auf: Solange der Bauer nicht vorrückt, wartet der Turm auf dieser Reihe. Zieht der Bauer auf die sechste Reihe, geht der Turm sofort ganz nach hinten und gibt Schach um Schach, denn jetzt findet der weiße König vor ihm keinen Schutz mehr. Hier spielst du Schwarz.

! play

## Der abgeschnittene König {abgeschnittener König}

Lässt sich der verteidigende König nicht vor den Bauern stellen, hängt alles davon ab, wie weit er abgeschnitten ist. Steht der gegnerische Turm zwischen ihm und dem Bauern auf einer Linie, ist ein König, der um eine Linie abgeschnitten ist, meist noch rechtzeitig zur Stelle. Ist er um zwei Linien oder mehr abgeschnitten, gewinnt ein Bauer, der schon auf der vierten Reihe steht, in aller Regel: Der weiße König führt ihn nach vorn, und am Ende entsteht die Lucena-Stellung.

Ebenso wichtig ist das Abschneiden auf einer Reihe. Steht der verteidigende König auf der fünften Reihe und der Bauer noch auf der zweiten, kann ein Turm auf der vierten Reihe den König lange vom Bauern fernhalten.

## Die kurze und die lange Seite {kurze Seite; lange Seite}

Ein Bauer teilt das Brett in eine kurze und eine lange Seite. Ein Bauer auf der e-Linie etwa hat zur h-Linie hin drei Linien Platz, zur a-Linie hin vier. Der verteidigende König gehört auf die kurze Seite, der verteidigende Turm auf die lange: Nur aus großer Entfernung kann er von der Seite Schach geben, ohne dass der feindliche König ihn angreift. Als Faustregel gilt, dass zwischen Turm und Bauer mindestens drei Linien liegen sollten.

## Türme gehören hinter Freibauern {Tarrasch-Regel}

Ein Turm hinter einem Freibauern wird mit jedem Schritt des Bauern stärker, ein Turm vor ihm immer schwächer. Das gilt für die eigenen Freibauern wie für die gegnerischen; nach dem Lehrmeister Siegbert Tarrasch heißt es die *Tarrasch-Regel*. Außerdem gilt: Ein aktiver Turm, der angreift und Schach gibt, ist im Endspiel oft einen Bauern wert. Ein passiver Turm, der nur noch einen Bauern deckt, verliert dagegen häufig die ganze Partie.

## Der Turm auf der siebten Reihe {siebte Reihe}

Ein Turm, der auf die siebte Reihe eindringt, ist im Endspiel eine der stärksten Waffen. Dort stehen die gegnerischen Bauern, die noch nicht gezogen haben, und er greift sie von der Seite an, wo sie sich nur gegenseitig decken können. Zugleich sperrt er den gegnerischen König auf der Grundreihe ein. Zwei Türme auf der siebten Reihe sind oft entscheidend: Sie schlagen die Bauern der Reihe nach, erzwingen ein Dauerschach oder setzen den eingesperrten König matt.

Deshalb lohnt es sich oft, einen Bauern zu geben, wenn der Turm dafür auf die siebte Reihe kommt. Der Verteidiger versucht umgekehrt, die siebte Reihe mit seinem Turm oder seinem König zu sichern, bevor der Gegner dort ankommt.

## Turm gegen Bauer {Turm gegen Bauer}

Ein Turm schlägt einen einzelnen Bauern fast immer, wenn der eigene König rechtzeitig kommt. Problematisch wird es, wenn der Bauer schon weit vorgerückt ist und sein König ihn begleitet, während der eigene König weit weg steht. Dann zählt jedes Tempo. Ein nützlicher Kniff ist das Abdrängen: Der Turm gibt Schach und zwingt den gegnerischen König, zur Seite auszuweichen, weg von dem Feld, auf das der eigene König zusteuert.

## Mit einem Bauern mehr {Mehrbauer}

Mit vier Bauern gegen drei auf demselben Flügel ist ein Turmendspiel meist remis, wenn der Verteidiger genau spielt. Auch drei gegen zwei auf einem Flügel hält man oft. Viel besser stehen die Chancen, wenn der Mehrbauer ein Freibauer auf dem anderen Flügel ist. Dann bindet er den gegnerischen Turm, und der eigene König dringt in die Stellung ein.

Steht der Freibauer am Rand und der eigene Turm vor ihm, etwa der Bauer auf a6 und der Turm auf a8, verteidigt sich der Gegner mit seinem Turm von der Seite, auf der sechsten Reihe hinter dem Bauern. Diese Verteidigung ist nach dem tschechischen Studienkomponisten Josef Vančura benannt, der sie 1924 beschrieb.

## Zwei verbundene Freibauern gegen einen Turm {verbundene Freibauern}

Zwei verbundene Freibauern nehmen es mit einem Turm auf, wenn sie weit genug vorgerückt sind und der gegnerische König fern ist. Eine Faustregel: Zwei verbundene Freibauern auf der sechsten Reihe schlagen einen Turm allein, denn sobald einer von ihnen die siebte Reihe betritt, kann der Turm ihn nur noch aufhalten, indem er sich selbst hergibt.

Weiter hinten gewinnt meist der Turm: Er greift die Bauern von hinten oder von der Seite an und zwingt sie, einzeln vorzurücken, bis sein König zu Hilfe kommt. Steht der König vor den Bauern, hält der Verteidiger oft sogar gegen Bauern auf der fünften Reihe. Wie so oft im Endspiel entscheidet die Stellung der Könige.

# Dame und Turm gegen weniger {Dame gegen Bauer; Dame gegen Turm}

Manche Endspiele mit großem Materialvorteil sind schwieriger, als sie aussehen.

## Dame gegen Bauer {Dame gegen Bauer}

@s 6Q1/6K1/8/8/8/8/3pk3/8 w - - 0 1 | | | Gegen den d-Bauern gewinnt die Dame.
@s 6Q1/6K1/8/8/8/8/1kp5/8 w - - 0 1 | | | Gegen den c-Bauern auf der siebten Reihe reicht es nur zum Remis.

Steht ein Bauer, begleitet von seinem König, auf der vorletzten Reihe, gewinnt die Dame gegen einen Zentrums- oder Springerbauern: Mit Schachs und Fesselungen zwingt sie den König vor den Bauern, und jedes Mal gewinnt der eigene König einen Zug, um näherzukommen. Gegen einen Läufer- oder Randbauern klappt das nicht, weil der verteidigende König in die Ecke geht, wo das Schlagen des Bauern ihn patt setzt. Ist der eigene König nahe genug, gewinnt man auch dort.

## Dame gegen Turm {Dame gegen Turm}

Die Dame gewinnt gegen den Turm, aber es ist eine der schwierigsten Aufgaben des Endspiels. Der Turm hält sich in der Nähe seines Königs, und die Dame muss beide mit Schachs und Doppelangriffen auseinandertreiben. Philidor zeigte schon 1777 die Stellung, auf die alles hinausläuft: Der verteidigende König am Rand, der Turm davor, und die Dame zwingt den Turm mit einem Wartezug, sich von seinem König zu trennen.

## Turm gegen Leichtfigur {Turm gegen Läufer; Turm gegen Springer}

Ein Turm gegen einen Läufer oder Springer allein ist meist remis. Gegen den Läufer flieht der König in die Ecke, deren Farbe der Läufer nicht beherrscht: In der anderen Ecke droht Matt. Gegen den Springer bleibt der König möglichst im Zentrum, und der Springer hält sich nahe bei ihm; am Rand oder in der Ecke wird der Springer leicht gefangen.

# Damenendspiele {Damenendspiel}

Bleiben nur die Damen und einige Bauern übrig, geht es vor allem um zwei Dinge: Freibauern und die Sicherheit der Könige. Die Dame ist so beweglich, dass sie fast überall eingreifen kann; schon ein einziger weit vorgerückter Freibauer bindet die gegnerische Dame. Wichtiger als ein Bauer mehr ist oft, wessen Freibauer weiter vorn steht und wessen König besser geschützt ist.

## Dauerschach {Dauerschach}

Die stärkste Waffe des Verteidigers im Damenendspiel ist das *Dauerschach*: Die Dame gibt Schach um Schach, und der gegnerische König findet keinen Unterschlupf. Kann er den Schachs nicht entkommen, endet die Partie remis, denn früher oder später wiederholt sich die Stellung. Wer im Vorteil ist, kümmert sich deshalb zuerst um seinen König. Ein paar eigene Bauern, hinter denen er Schutz findet, sind im Damenendspiel mehr wert als ein Bauer mehr auf dem Brett.

## Dame und Bauer gegen Dame {Kreuzschach}

Mit Dame und Bauer gegen Dame entscheidet die Stellung des verteidigenden Königs. Steht er vor dem Bauern, ist die Partie meist remis. Ist er weit entfernt, hat die stärkere Seite gute Gewinnchancen, doch der Weg ist lang: Bei jedem Schritt des Bauern muss der König den Schachs entkommen. Dabei hilft das *Kreuzschach*: Ein Schach wird abgewehrt, indem die eigene Dame dazwischenzieht und dabei selbst Schach gibt. Dann muss die gegnerische Dame tauschen oder das Schachgeben aufgeben.

Überraschend ist, wo der König Schutz sucht: oft nicht beim eigenen Bauern, sondern in der Nähe des gegnerischen Königs. Dort kann die gegnerische Dame kaum noch Schach geben, ohne ein Kreuzschach zu erlauben.

# Kleine Festungen {Festung}

Manchmal hält die schwächere Seite trotz weniger Material remis, weil der Gegner nicht mehr in ihre Stellung eindringen kann. Man spricht dann von einer *Festung*.

## Der falsche Läufer {falscher Läufer}

@ 7k/8/8/7P/2B5/8/8/6K1 | h8 | | Der Läufer beherrscht das Umwandlungsfeld h8 nicht: remis.

Mit Läufer und Randbauer gewinnt man nur, wenn der Läufer das Umwandlungsfeld beherrscht. Hat es die andere Farbe, verschanzt sich der gegnerische König in der Ecke, und es ist remis, selbst mit mehreren Bauern auf derselben Randlinie.

## Zu wenig zum Mattsetzen {ungenügendes Material}

König und Springer oder König und Läufer können nicht mattsetzen, und auch zwei Springer erzwingen kein Matt. Wer in ein solches Endspiel abtauscht, rettet sich ins Remis. Kann keine Seite mehr mattsetzen, beendet Marble Chess die Partie von selbst.

# Studien {Studie}

Eine *Studie* ist eine erfundene Stellung, in der eine Seite mit einem überraschenden, einzigen Weg gewinnt oder remis hält. Studien sind die Kunstform des Endspiels: Sie zeigen Ideen in reiner Form, und wer sie löst, schult sein Rechnen besser als mit jeder anderen Übung.

## Die Saavedra-Stellung {Saavedra-Stellung; Unterverwandlung}

@ 8/8/1KP5/3r4/8/8/8/k7 w - - 0 1 | | c6c7 | Weiß am Zug gewinnt.

Die berühmteste Studie der Schachgeschichte entstand 1895 in Glasgow. Georges Barbier hatte die Stellung als Remis veröffentlicht, doch der spanische Priester Fernando Saavedra fand den Gewinn: 1.c7 Td6+ 2.Kb5 Td5+ 3.Kb4 Td4+ 4.Kb3 Td3+ 5.Kc2. Jetzt scheint der Bauer durchzulaufen, aber 5…Td4! stellt eine Falle: Nach 6.c8D? Tc4+! 7.Dxc4 ist Schwarz patt.

Weiß verwandelt deshalb in einen Turm: 6.c8T!! Nun droht 7.Ta8 matt, Schwarz muss 6…Ta4 spielen, und nach 7.Kb3! droht sowohl Matt auf c1 als auch das Schlagen des Turms. Eine solche *Unterverwandlung* in eine schwächere Figur kommt in Partien selten vor, in Studien ist sie ein beliebtes Motiv.

! play
`,
    },
    openings: {
      title: 'Eröffnungslexikon',
      subtitle: 'Von A00 bis E99',
      short: 'Eröffnungen',
      preface: `
# Vorwort

Dieses Lexikon stellt die wichtigsten Eröffnungen vor, von den offenen Spielen bis zu den Flankeneröffnungen, mit ihren Grundideen und typischen Zugfolgen. Im Anhang stehen alle Eröffnungsfamilien, die Marble Chess erkennt, mit ihren Codes aus der *Encyclopaedia of Chess Openings*.
`,
      text: `
# Eröffnungen {Eröffnung}

Die Eröffnung ist die Phase, in der beide Seiten ihre Figuren ins Spiel bringen. Wichtiger als auswendig gelernte Zugfolgen sind ihre Grundsätze und Pläne; wer sie versteht, findet sich auch in unbekannten Stellungen zurecht.

## Grundsätze {Entwicklung; Zentrum}

- Besetze oder kontrolliere das Zentrum, die Felder e4, d4, e5 und d5.
- Entwickle zuerst Springer und Läufer, und ziehe jede Figur möglichst nur einmal.
- Bringe deinen König mit der Rochade in Sicherheit.
- Hole die Dame nicht zu früh heraus.
- Verbinde die Türme und stelle sie auf offene Linien.
- Schlage keinen Bauern um jeden Preis, wenn der Gegner dafür an Entwicklung gewinnt.

Jede Eröffnung hat einen Code der *Encyclopaedia of Chess Openings* (ECO), etwa C60 für die Spanische Partie. Die folgenden Kapitel stellen die wichtigsten Eröffnungen mit ihren Hauptvarianten und Plänen vor; im Anhang stehen alle Eröffnungen mit Diagramm und Zügen.

## Wie man eine Eröffnung lernt {Repertoire; Eröffnungstrainer}

Ein *Repertoire* ist die Auswahl an Eröffnungen, die man selbst spielt: als Weiß ein erster Zug mit seinen Fortsetzungen, als Schwarz je eine Antwort auf 1.e4 und auf 1.d4. Lerne zu jeder Eröffnung zuerst die Ideen: Wohin gehören die Figuren, welcher Bauernhebel befreit das Spiel, wo greift man an? Spiele dann Meisterpartien in deiner Eröffnung nach und schaue nach jeder eigenen Partie nach, wo du die Theorie verlassen hast. Wer Pläne versteht, muss viel weniger auswendig lernen.

Dabei hilft der *Eröffnungstrainer*. Unter jeder Linie in diesem Buch steht *Spielen mit*: Das beginnt eine Partie gegen den Computer mit genau diesen Zügen. *Üben mit* startet den Trainer. Er zeigt dir auf dem Brett die Züge deiner Seite, du spielst sie nach, und gleich danach fragt er sie ohne Hilfe ab; die Antworten des Gegners zieht das Buch. Die Linie kommt in dein Repertoire, ein Häkchen markiert sie hier im Buch, und im Training kehrt sie wieder: fehlerfrei gespielt nach einem Tag, dann nach drei Tagen, einer Woche und immer später, nach einem Fehler schon am nächsten Tag. Was fällig ist, zeigt das Training unter *Eröffnungstrainer*.

# Offene Spiele {Offene Spiele}

Nach 1.e4 e5 entstehen *offene Spiele*. Beide Seiten haben einen Zentrumsbauern vorgerückt, die Diagonalen der Läufer sind frei, und oft öffnet sich die Stellung früh. Der Kampf dreht sich um den Bauern e5, den Weiß meist mit 2.Sf3 angreift, und um den Punkt f7.

## Italienische Partie {Italienische Partie; Giuoco Piano; Evans-Gambit; Zweispringerspiel}

**Italienische Partie** (C50): 1.e4 e5 2.Sf3 Sc6 3.Lc4. Der Läufer zielt auf f7, den schwächsten Punkt im schwarzen Lager. Sie zählt zu den ältesten Eröffnungen; schon Greco spielte sie im 17. Jahrhundert.

**Giuoco Piano** (C53): 1.e4 e5 2.Sf3 Sc6 3.Lc4 Lc5 4.c3. Weiß bereitet d4 vor und will ein großes Bauernzentrum bauen. Heute spielen Meister lieber das ruhige *Giuoco Pianissimo* mit 4.d3: Weiß verzichtet auf sofortigen Kampf, manövriert mit Sbd2-f1-g3 und greift später am Königsflügel oder mit d4 an.

**Evans-Gambit** (C51): 1.e4 e5 2.Sf3 Sc6 3.Lc4 Lc5 4.b4. Weiß opfert einen Bauern, um mit c3 und d4 Zeit für das Zentrum zu gewinnen. Anderssens Immergrüne Partie begann so, und Kasparow holte das Gambit 1995 noch einmal hervor.

@s e2e4 e7e5 g1f3 b8c6 f1c4 f8c5 c2c3 | | | Giuoco Piano
@s e2e4 e7e5 g1f3 b8c6 f1c4 g8f6 | | | Zweispringerspiel

**Zweispringerspiel** (C55): 1.e4 e5 2.Sf3 Sc6 3.Lc4 Sf6. Schwarz entwickelt sich und greift e4 an. Nach 4.Sg5 d5 5.exd5 folgt am besten 5…Sa5 (C58): Schwarz opfert einen Bauern für schnelle Entwicklung. Wer stattdessen 5…Sxd5? spielt, riskiert nach 6.Sxf7 Kxf7 den *Fegatello* oder Fried-Liver-Angriff (C57), bei dem der schwarze König ins Freie gejagt wird.

## Spanische Partie {Spanische Partie; Berliner Verteidigung; Marshall-Angriff}

**Spanische Partie** (C60): 1.e4 e5 2.Sf3 Sc6 3.Lb5. Weiß greift den Verteidiger des Bauern e5 an, droht aber noch nicht, ihn zu gewinnen, denn nach Lxc6 und Sxe5 holt Schwarz den Bauern mit …Dd4 zurück. Der Druck auf das Zentrum bleibt jedoch die ganze Partie lang bestehen. Die Spanische ist seit über hundert Jahren die wichtigste Eröffnung der Weltspitze.

**Geschlossene Spanische** (C92): 1.e4 e5 2.Sf3 Sc6 3.Lb5 a6 4.La4 Sf6 5.0-0 Le7 6.Te1 b5 7.Lb3 d6 8.c3 0-0 9.h3. Weiß hält mit c3, d4 und h3 sein Zentrum, führt den Springer über d2 und f1 nach g3 und greift am Königsflügel an; Schwarz spielt am Damenflügel mit …Sa5, …c5 und …Dc7 wie in der Tschigorin-Verteidigung (C96). Die Partien sind lang und manövrierend.

@s e2e4 e7e5 g1f3 b8c6 f1b5 | | | Spanische Partie
@s e2e4 e7e5 g1f3 b8c6 f1b5 a7a6 b5a4 g8f6 e1g1 f8e7 f1e1 b7b5 a4b3 d7d6 c2c3 e8g8 h2h3 | | | Geschlossene Spanische

**Berliner Verteidigung** (C65): 1.e4 e5 2.Sf3 Sc6 3.Lb5 Sf6. Nach 4.0-0 Sxe4 5.d4 Sd6 6.Lxc6 dxc6 7.dxe5 Sf5 8.Dxd8+ Kxd8 entsteht die *Berliner Mauer* (C67): Die Damen sind getauscht, Schwarz hat das Läuferpaar, aber Doppelbauern und einen König in der Mitte. Kramnik stellte sie im Weltmeisterschaftskampf 2000 Kasparow entgegen, der sie nicht knacken konnte; seitdem gilt sie als eine der zuverlässigsten Antworten auf 1.e4.

**Marshall-Angriff** (C89): 1.e4 e5 2.Sf3 Sc6 3.Lb5 a6 4.La4 Sf6 5.0-0 Le7 6.Te1 b5 7.Lb3 0-0 8.c3 d5. Schwarz opfert einen Bauern für einen gefährlichen Angriff auf den weißen König. Frank Marshall soll ihn jahrelang für Capablanca aufgespart haben, der ihn 1918 dennoch widerlegte; heute gilt das Opfer als korrekt.

**Abtauschvariante** (C68): 1.e4 e5 2.Sf3 Sc6 3.Lb5 a6 4.Lxc6 dxc6. Weiß gibt das Läuferpaar her, um die schwarze Bauernstruktur zu schädigen: Im Endspiel kann seine Mehrheit am Königsflügel einen Freibauern bilden, die schwarze am Damenflügel nicht. Fischer spielte sie mit großem Erfolg.

**Offene Spanische** (C80): 1.e4 e5 2.Sf3 Sc6 3.Lb5 a6 4.La4 Sf6 5.0-0 Sxe4. Schwarz nimmt den Bauern e4 und gibt ihn später zurück, um seine Figuren rasch zu entwickeln.

## Weitere offene Spiele {Schottische Partie; Russische Verteidigung; Königsgambit; Wiener Partie; Vierspringerspiel}

**Schottische Partie** (C45): 1.e4 e5 2.Sf3 Sc6 3.d4 exd4 4.Sxd4. Weiß öffnet sofort das Zentrum und bekommt freies Figurenspiel; Kasparow machte sie in den 1990er-Jahren wieder modern. Mit 4.Lc4 statt 4.Sxd4 wird daraus das *Schottische Gambit* (C44).

**Russische Verteidigung** (C42): 1.e4 e5 2.Sf3 Sf6. Schwarz greift zurück an statt zu verteidigen. Nach 3.Sxe5 muss er zuerst 3…d6 spielen: Das sofortige 3…Sxe4? scheitert an 4.De2, und nach 4…Sf6?? gewinnt 5.Sc6+ durch Abzugsschach die Dame. Die Russische gilt als besonders solide und remisträchtig.

**Königsgambit** (C30): 1.e4 e5 2.f4. Weiß opfert einen Bauern, um die f-Linie zu öffnen und mit d4 das Zentrum zu besetzen. Nach 2…exf4 (C33) entstehen wilde Stellungen; Schwarz kann auch mit 2…d5 (C31), dem *Falkbeer-Gegengambit*, oder ruhig mit 2…Lc5 ablehnen. Im 19. Jahrhundert war das Königsgambit die Eröffnung schlechthin.

@s e2e4 e7e5 g1f3 b8c6 d2d4 e5d4 f3d4 | | | Schottische Partie
@s e2e4 e7e5 f2f4 | | | Königsgambit

**Wiener Partie** (C25): 1.e4 e5 2.Sc3. Weiß deckt e4 und bereitet f4 vor, ein Königsgambit mit mehr Vorbereitung.

**Vierspringerspiel** (C47): 1.e4 e5 2.Sf3 Sc6 3.Sc3 Sf6. Beide Seiten entwickeln die Springer symmetrisch; ruhig, aber voller Fallen für den Unvorsichtigen.

**Philidor-Verteidigung** (C41): 1.e4 e5 2.Sf3 d6. Schwarz deckt e5 mit einem Bauern, steht aber etwas beengt.

# Halboffene Spiele {Halboffene Spiele}

Antwortet Schwarz auf 1.e4 nicht mit 1…e5, spricht man von *halboffenen Spielen*. Meist entsteht ein unsymmetrisches Zentrum, und Schwarz sucht Gegenspiel an einer anderen Stelle als Weiß.

## Sizilianische Verteidigung {Sizilianische Verteidigung; Najdorf-Variante; Drachenvariante; Scheveninger Variante; Sweschnikow-Variante}

**Sizilianische Verteidigung** (B20): 1.e4 c5. Die beliebteste Antwort auf 1.e4. Schwarz kämpft mit einem Flügelbauern um d4; nach 2.Sf3 und 3.d4 tauscht er seinen c-Bauern gegen den weißen d-Bauern und hat danach zwei Zentrumsbauern gegen einen. Weiß bekommt Entwicklungsvorsprung und Raum, Schwarz die halboffene c-Linie und Gegenspiel am Damenflügel. Oft rochieren beide Seiten nach verschiedenen Seiten, und wer zuerst angreift, gewinnt.

**Najdorf-Variante** (B90): 1.e4 c5 2.Sf3 d6 3.d4 cxd4 4.Sxd4 Sf6 5.Sc3 a6. Der kleine Bauernzug hält die weißen Figuren von b5 fern und bereitet …e5 oder …e6 und …b5 vor. Fischer und Kasparow spielten sie ihr Leben lang; sie gilt als die am tiefsten erforschte Eröffnung überhaupt. Gegen 6.Le3 antwortet Schwarz oft mit 6…e5, gegen 6.Lg5 mit 6…e6 und dem Vergifteten Bauern …Db6.

**Drachenvariante** (B70): 1.e4 c5 2.Sf3 d6 3.d4 cxd4 4.Sxd4 Sf6 5.Sc3 g6. Der Läufer auf g7 wirkt auf der langen Diagonale wie ein Feuer speiender Drache. Im *Jugoslawischen Angriff* mit Le3, f3, Dd2 und Lc4 (B77) rochiert Weiß lang und stürmt mit den Bauern auf h4 und h5; Schwarz antwortet mit Angriff über die c-Linie, oft mit dem Qualitätsopfer …Txc3.

@s e2e4 c7c5 g1f3 d7d6 d2d4 c5d4 f3d4 g8f6 b1c3 a7a6 | | | Najdorf-Variante
@s e2e4 c7c5 g1f3 d7d6 d2d4 c5d4 f3d4 g8f6 b1c3 g7g6 | | | Drachenvariante

**Scheveninger Variante** (B80): 1.e4 c5 2.Sf3 d6 3.d4 cxd4 4.Sxd4 Sf6 5.Sc3 e6. Ein kleines, aber zähes Zentrum mit den Bauern d6 und e6; Weiß greift oft mit g4 und g5 an, dem *Keres-Angriff*.

**Sweschnikow-Variante** (B33): 1.e4 c5 2.Sf3 Sc6 3.d4 cxd4 4.Sxd4 Sf6 5.Sc3 e5. Schwarz nimmt ein Loch auf d5 und einen rückständigen Bauern d6 in Kauf und bekommt dafür aktive Figuren und Tempo. Nach 6.Sdb5 d6 7.Lg5 a6 8.Sa3 b5 entstehen Stellungen, in denen Dynamik gegen Struktur kämpft.

**Taimanow-Variante** (B44): 1.e4 c5 2.Sf3 e6 3.d4 cxd4 4.Sxd4 Sc6. Flexibel; der Läufer f8 und der Bauer d7 warten, bis klar ist, wohin sie gehören.

Wer das offene Sizilianisch meiden will, spielt die *Alapin-Variante* (B22) mit 1.e4 c5 2.c3, um mit d4 ein Bauernzentrum zu bauen, das *geschlossene Sizilianisch* (B23) mit 2.Sc3, die *Rossolimo-Variante* (B30) mit 2.Sf3 Sc6 3.Lb5 oder das *Morra-Gambit* (B21) mit 2.d4 cxd4 3.c3.

## Französische Verteidigung {Französische Verteidigung; Winawer-Variante; Vorstoßvariante; Tarrasch-Variante}

**Französische Verteidigung** (C00): 1.e4 e6 2.d4 d5. Schwarz greift e4 an und bekommt eine feste Bauernkette. Ihr Nachteil ist der Läufer c8, der hinter dem Bauern e6 oft lange eingesperrt bleibt; ihr Vorteil sind die klaren Pläne mit …c5 und …f6 gegen die weiße Kette.

**Vorstoßvariante** (C02): 1.e4 e6 2.d4 d5 3.e5. Weiß gewinnt Raum. Schwarz greift die Basis der Kette mit …c5 an, bringt die Dame nach b6 und den Springer nach c6, um d4 zu belagern.

**Winawer-Variante** (C15): 1.e4 e6 2.d4 d5 3.Sc3 Lb4. Nach 4.e5 c5 5.a3 Lxc3+ 6.bxc3 hat Weiß das Läuferpaar und Raum, aber Doppelbauern; Schwarz greift am Damenflügel an, Weiß am Königsflügel, etwa mit Dg4 gegen den Bauern g7.

@s e2e4 e7e6 d2d4 d7d5 e4e5 | | | Vorstoßvariante
@s e2e4 e7e6 d2d4 d7d5 b1c3 f8b4 | | | Winawer-Variante

**Klassische Variante** (C11): 1.e4 e6 2.d4 d5 3.Sc3 Sf6. Schwarz entwickelt sich und hält den Druck auf e4.

**Tarrasch-Variante** (C03): 1.e4 e6 2.d4 d5 3.Sd2. Weiß vermeidet die Fesselung …Lb4 und hält sich die Möglichkeit c3 offen; nach …c5 entsteht oft ein isolierter Damenbauer.

**Rubinstein-Variante** (C10): 1.e4 e6 2.d4 d5 3.Sc3 dxe4. Schwarz gibt das Zentrum auf, um ruhig und sicher zu stehen.

## Caro-Kann und andere Verteidigungen {Caro-Kann-Verteidigung; Skandinavische Verteidigung; Aljechin-Verteidigung; Pirc-Verteidigung; Moderne Verteidigung}

**Caro-Kann-Verteidigung** (B12): 1.e4 c6 2.d4 d5. Ähnlich fest wie die Französische, doch der Läufer c8 kommt vor …e6 ins Spiel. In der *klassischen Variante* (B18) mit 3.Sc3 dxe4 4.Sxe4 Lf5 tauscht Schwarz einen Zentrumsbauern und stellt den Läufer aktiv auf. Karpow bevorzugte 4…Sd7 (B17).

**Vorstoßvariante** (B12): 1.e4 c6 2.d4 d5 3.e5. Schwarz entwickelt den Läufer nach f5, bevor er die Kette mit …e6 schließt.

**Panow-Angriff** (B13): 1.e4 c6 2.d4 d5 3.exd5 cxd5 4.c4. Weiß spielt gegen einen isolierten Damenbauern oder behält selbst einen, mit aktivem Figurenspiel.

@s e2e4 c7c6 d2d4 d7d5 b1c3 d5e4 c3e4 c8f5 | | | Klassische Caro-Kann
@s e2e4 d7d5 e4d5 d8d5 b1c3 d5a5 | | | Skandinavische Verteidigung

**Skandinavische Verteidigung** (B01): 1.e4 d5 2.exd5 Dxd5 3.Sc3 Da5. Schwarz verliert Zeit mit der Dame, bekommt aber eine klare, solide Stellung. Moderner ist 3…Dd6.

**Aljechin-Verteidigung** (B04): 1.e4 Sf6 2.e5 Sd5 3.d4 d6 4.Sf3. Schwarz lockt die weißen Bauern nach vorn, um sie später anzugreifen. Im *Vierbauernangriff* (B03) mit 4.c4 Sb6 5.f4 nimmt Weiß die Herausforderung an.

**Pirc-Verteidigung** (B07): 1.e4 d6 2.d4 Sf6 3.Sc3 g6. Schwarz überlässt Weiß zunächst das Zentrum, stellt den Läufer nach g7 und greift später mit …c5 oder …e5 an. Am schärfsten ist der *Österreichische Angriff* (B09) mit 4.f4. Die *Moderne Verteidigung* (B06) mit 1.e4 g6 ist noch flexibler.

# Geschlossene Spiele {Geschlossene Spiele}

Nach 1.d4 d5 spricht man von *geschlossenen Spielen*: Die Bauernstruktur ist fester, der Kampf langsamer und strategischer. Weiß versucht fast immer, mit c4 das schwarze Zentrum zu untergraben.

## Damengambit {Damengambit; Orthodoxe Verteidigung; Tarrasch-Verteidigung}

**Damengambit** (D06): 1.d4 d5 2.c4. Weiß bietet einen Bauern an, um den Bauern d5 vom Zentrum abzulenken. Es ist kein echtes Gambit, denn Weiß gewinnt den Bauern fast immer zurück.

**Angenommenes Damengambit** (D20): 1.d4 d5 2.c4 dxc4. Schwarz gibt das Zentrum für einen Moment auf und spielt später …c5 und …e6; Weiß holt den Bauern mit e3 und Lxc4 zurück.

**Abgelehntes Damengambit** (D30): 1.d4 d5 2.c4 e6. Schwarz hält d5 mit einem Bauern. Die *Orthodoxe Verteidigung* (D60) mit 3.Sc3 Sf6 4.Lg5 Le7 5.e3 0-0 6.Sf3 Sbd7 war in den Weltmeisterschaften von Capablanca und Aljechin die Eröffnung schlechthin; Schwarz befreit sich mit …c5 oder …e5. In der *Tartakower-Verteidigung* (D58) stellt er den Läufer mit …h6 und …b6 nach b7.

**Abtauschvariante** (D35): 1.d4 d5 2.c4 e6 3.Sc3 Sf6 4.cxd5 exd5. Es entsteht die *Karlsbader Struktur*, in der Weiß oft mit dem Minoritätsangriff b4–b5 die schwarzen Damenflügelbauern schwächt.

@s d2d4 d7d5 c2c4 e7e6 b1c3 g8f6 c1g5 f8e7 e2e3 e8g8 g1f3 b8d7 | | | Orthodoxe Verteidigung
@s d2d4 d7d5 c2c4 c7c6 g1f3 g8f6 b1c3 e7e6 | | | Halbslawische Verteidigung

**Tarrasch-Verteidigung** (D32): 1.d4 d5 2.c4 e6 3.Sc3 c5. Schwarz nimmt einen isolierten Damenbauern in Kauf und bekommt dafür freies Figurenspiel.

## Slawisch und Halbslawisch {Slawische Verteidigung; Halbslawische Verteidigung; Meraner Variante}

**Slawische Verteidigung** (D10): 1.d4 d5 2.c4 c6. Schwarz hält d5 mit dem c-Bauern und lässt dem Läufer c8 den Weg frei. In der Hauptvariante (D17) mit 3.Sf3 Sf6 4.Sc3 dxc4 5.a4 Lf5 entwickelt Schwarz den Läufer aktiv, bevor er …e6 spielt.

**Halbslawische Verteidigung** (D43): 1.d4 d5 2.c4 c6 3.Sf3 Sf6 4.Sc3 e6. Schwarz verbindet slawische und orthodoxe Ideen. In der *Meraner Variante* (D47) mit 5.e3 Sbd7 6.Ld3 dxc4 7.Lxc4 b5 gewinnt er Zeit gegen den Läufer und bereitet …c5 vor; das *Botwinnik-System* (D44) mit 5.Lg5 dxc4 führt zu den schärfsten Stellungen dieser Eröffnung.

## Systeme und Gegengambits {Londoner System; Colle-System; Katalanische Eröffnung; Albins Gegengambit}

**Londoner System** (D02): 1.d4 d5 2.Sf3 Sf6 3.Lf4. Weiß stellt die Figuren nach festem Muster auf, mit Lf4, e3, c3, Ld3 und Sbd2, fast unabhängig davon, was Schwarz spielt. Der Aufbau ist leicht zu lernen und bei Spielern aller Stärken beliebt.

**Colle-System** (D05): 1.d4 d5 2.Sf3 Sf6 3.e3 e6 4.Ld3. Weiß bereitet den Vorstoß e4 vor und greift dann den König an.

**Katalanische Eröffnung** (E01): 1.d4 Sf6 2.c4 e6 3.g3 d5 4.Lg2. Der fianchettierte Läufer drückt auf den Damenflügel; Weiß opfert oft vorübergehend den Bauern c4 für langfristigen Druck. Kramnik und Carlsen gewannen damit viele Partien.

**Albins Gegengambit** (D08): 1.d4 d5 2.c4 e5. Schwarz opfert einen Bauern für einen Keil auf d4; berüchtigt ist die Falle mit …Lb4+ und …dxe3, die mit einer Unterverwandlung in einen Springer endet.

# Indische Verteidigungen {Indische Verteidigungen}

Auf 1.d4 antwortet Schwarz heute oft mit 1…Sf6. Statt das Zentrum mit Bauern zu besetzen, kontrolliert er es zunächst mit Figuren und entscheidet sich erst später für eine Bauernstruktur. Diese Ideen der Hypermodernen prägen die Eröffnungen von 1.d4 bis heute.

## Königsindische Verteidigung {Königsindische Verteidigung; Klassisches System; Sämisch-Variante; Vierbauernangriff}

**Königsindische Verteidigung** (E61): 1.d4 Sf6 2.c4 g6 3.Sc3 Lg7. Schwarz lässt Weiß ein großes Zentrum mit c4, d4 und e4 bauen und greift es später mit …e5 oder …c5 an.

**Klassisches System** (E92): 1.d4 Sf6 2.c4 g6 3.Sc3 Lg7 4.e4 d6 5.Sf3 0-0 6.Le2 e5. Nach 7.0-0 Sc6 8.d5 Se7 schließt Weiß das Zentrum, und es beginnt ein Wettlauf: Weiß greift mit c5 am Damenflügel an, Schwarz mit …f5, …f4 und …g5 am Königsflügel. Fischer und Kasparow gewannen auf diese Weise berühmte Angriffspartien.

**Sämisch-Variante** (E80): 1.d4 Sf6 2.c4 g6 3.Sc3 Lg7 4.e4 d6 5.f3. Weiß stützt e4 und bereitet Le3, Dd2 und oft die lange Rochade mit Bauernsturm vor.

**Vierbauernangriff** (E76): 1.d4 Sf6 2.c4 g6 3.Sc3 Lg7 4.e4 d6 5.f4. Das größte mögliche Zentrum, aber auch das verwundbarste.

@s d2d4 g8f6 c2c4 g7g6 b1c3 f8g7 e2e4 d7d6 g1f3 e8g8 f1e2 e7e5 | | | Klassisches System
@s d2d4 g8f6 c2c4 e7e6 b1c3 f8b4 | | | Nimzowitsch-Indische Verteidigung

## Nimzowitsch-Indisch und Damenindisch {Nimzowitsch-Indische Verteidigung; Damenindische Verteidigung; Bogoljubow-Indische Verteidigung}

**Nimzowitsch-Indische Verteidigung** (E20): 1.d4 Sf6 2.c4 e6 3.Sc3 Lb4. Schwarz fesselt den Springer und kämpft um das Feld e4; oft gibt er den Läufer gegen den Springer und beschädigt die weiße Bauernstruktur. Die wichtigsten Antworten sind die *Rubinstein-Variante* (E40) mit 4.e3, die *klassische Variante* (E32) mit 4.Dc2, die das Läuferpaar ohne Doppelbauern behalten will, und die *Sämisch-Variante* (E24) mit 4.a3, in der Weiß die Doppelbauern sofort hinnimmt.

**Damenindische Verteidigung** (E12): 1.d4 Sf6 2.c4 e6 3.Sf3 b6. Der Läufer kommt nach b7 und kontrolliert e4 von der Seite. Gegen das Fianchetto mit 4.g3 (E15) entstehen ruhige, feine Stellungen.

**Bogoljubow-Indische Verteidigung** (E11): 1.d4 Sf6 2.c4 e6 3.Sf3 Lb4+. Ein Verwandter des Nimzowitsch-Inders, wenn Weiß Sc3 vermeidet.

## Grünfeld, Benoni und Holländisch {Grünfeld-Indische Verteidigung; Benoni-Verteidigung; Benko-Gambit; Holländische Verteidigung}

**Grünfeld-Indische Verteidigung** (D80): 1.d4 Sf6 2.c4 g6 3.Sc3 d5. Schwarz lässt Weiß ein großes Bauernzentrum bauen und greift es sofort mit Figuren und Bauern an. In der *Abtauschvariante* (D85) mit 4.cxd5 Sxd5 5.e4 Sxc3 6.bxc3 Lg7 drücken der Läufer g7 und der Bauernhebel …c5 auf d4. Kasparow spielte sie in vielen seiner wichtigsten Partien.

**Moderne Benoni** (A70): 1.d4 Sf6 2.c4 c5 3.d5 e6 4.Sc3 exd5 5.cxd5 d6 6.e4 g6 7.Sf3 Lg7. Unsymmetrische Bauernmehrheiten: Weiß hat sie im Zentrum und schiebt mit e5, Schwarz am Damenflügel mit …b5. Ein Kampf auf Biegen und Brechen.

**Benko-Gambit** (A57): 1.d4 Sf6 2.c4 c5 3.d5 b5. Schwarz opfert einen Bauern für langfristigen Druck auf den Linien a und b; oft reicht dieser Druck bis ins Endspiel.

@s d2d4 g8f6 c2c4 g7g6 b1c3 d7d5 | | | Grünfeld-Indische Verteidigung
@s d2d4 f7f5 | | | Holländische Verteidigung

**Holländische Verteidigung** (A80): 1.d4 f5. Schwarz kämpft mit dem f-Bauern um e4 und bereitet einen Angriff am Königsflügel vor, schwächt aber seinen König. Man unterscheidet das *Leningrader System* mit …g6 und …Lg7 und den *Stonewall* mit den Bauern f5, e6, d5 und c6.

# Flankeneröffnungen {Flankeneröffnungen}

Nicht jede Eröffnung beginnt mit einem Zentrumsbauern. Bei den *Flankeneröffnungen* kontrolliert Weiß das Zentrum zunächst von der Seite und bleibt flexibel; oft geht die Partie später in ein Damengambit oder eine indische Stellung mit vertauschten Farben über.

## Englisch, Réti und Königsindischer Angriff {Englische Eröffnung; Réti-Eröffnung; Königsindischer Angriff}

**Englische Eröffnung** (A10): 1.c4. Weiß kontrolliert d5 von der Seite. Nach 1…e5 (A20) entsteht ein Sizilianisch mit vertauschten Farben und einem Tempo mehr für Weiß, nach 1…c5 (A30) die *symmetrische Variante*. Botwinnik und Kasparow machten die Englische zur Waffe der Weltspitze.

**Réti-Eröffnung** (A09): 1.Sf3 d5 2.c4. Weiß greift das schwarze Zentrum vom Flügel aus an, ganz im Sinne der Hypermodernen um Richard Réti.

**Königsindischer Angriff** (A07): 1.Sf3 d5 2.g3. Weiß spielt Lg2, 0-0, d3, Sbd2 und e4, einen Aufbau, der gegen fast alles funktioniert und oft zu einem Angriff am Königsflügel führt. Fischer spielte ihn auch gegen die Französische mit 1.e4 e6 2.d3.

**Bird-Eröffnung** (A02): 1.f4 und **Nimzowitsch-Larsen-Angriff** (A01): 1.b3 sind seltener, aber nicht schlechter, als ihr Ruf.

@s c2c4 e7e5 | | | Englische Eröffnung
@s g1f3 d7d5 c2c4 | | | Réti-Eröffnung

## Gambits {Gambit}

Ein *Gambit* ist eine Eröffnung, in der man Material opfert, meist einen Bauern, um schneller zu entwickeln oder anzugreifen. Berühmt sind das Königsgambit, das Evans-Gambit und das Schottische Gambit; das *Dänische Gambit* (C21) mit 1.e4 e5 2.d4 exd4 3.c3 opfert sogar zwei Bauern. Das Damengambit ist dagegen kein echtes Opfer, weil Weiß den Bauern fast immer zurückgewinnt. Gegen ein Gambit gilt: Nimm das Material nur, wenn du es auch behalten kannst, und gib es im richtigen Moment zurück, um deine Entwicklung aufzuholen.
`,
      ecoTitle: 'Alle Eröffnungen',
      ecoIntro: `
Die *Encyclopaedia of Chess Openings* ordnet alle Eröffnungen in fünf Bände mit Codes von A00 bis E99:

| Band | Inhalt |
| A | Flankeneröffnungen, seltene Antworten auf 1.d4, Benoni und Holländisch |
| B | Halboffene Spiele außer der Französischen |
| C | Offene Spiele und die Französische Verteidigung |
| D | Geschlossene Spiele und Grünfeld-Indisch |
| E | Indische Verteidigungen |

Auf den folgenden Seiten stehen alle {n} Eröffnungsfamilien, die Marble Chess erkennt: jede mit einem Diagramm ihrer Grundform, ihren Codes, ihrer Zugfolge und der Zahl ihrer benannten Varianten, darunter die Varianten selbst mit ihren Zügen. Diese setzen dort ein, wo die Grundform endet. Die Namen folgen, wie international üblich, dem Englischen.
`,
    },
    classics: {
      title: 'Unsterbliche Partien',
      subtitle: 'Meisterwerke zum Nachspielen',
      short: 'Partien',
      preface: `
# Vorwort

Dreiundzwanzig Partien, die Schachgeschichte geschrieben haben, von der *Unsterblichen Partie* 1851 bis zu Kasparows Partie gegen die ganze Welt 1999. Jede steht hier mit allen Zügen und kurzen Anmerkungen; Diagramme zeigen die entscheidenden Augenblicke.

*Auf dem Brett nachspielen* stellt die Partie auf das Brett. Dort gehst du sie Zug um Zug durch, siehst die Bewertung des Computers und probierst eigene Züge aus. Schließt du die Partie, liegt das Buch wieder aufgeschlagen auf dem Tisch.
`,
      text: `
# Das romantische Zeitalter {Romantik}

Im 19. Jahrhundert galt Schach als Kampf mit offenem Visier. Man spielte Gambits, opferte Material für den Angriff und nahm jedes Opfer an. Die schönsten Partien dieser Zeit werden bis heute nachgespielt.

## Die Unsterbliche Partie {Unsterbliche Partie; Anderssen; Kieseritzky; Königsgambit}

*Adolf Anderssen – Lionel Kieseritzky, London 1851*

Gespielt wurde diese Partie zum Zeitvertreib, während des ersten internationalen Turniers der Geschichte. Kieseritzky selbst gab die Züge an seinen Pariser Schachclub weiter; den Namen gab ihr später der Wiener Meister Ernst Falkbeer.

= immortal 0-34

Nach dem Königsgambit hat Schwarz Material gewonnen, Weiß aber einen gewaltigen Vorsprung in der Entwicklung. Jetzt gibt Anderssen beide Türme her.

@ immortal 34 | | f4d6 | Nach 17…Dxb2 droht Schwarz, beide Türme zu schlagen. Anderssen antwortet mit 18.Ld6!! und lässt es geschehen.

= immortal 34-45

Mit 22.Df6+ opfert Weiß zuletzt auch die Dame. Mit den drei Leichtfiguren, die ihm geblieben sind, setzt er matt.

@ immortal 45 | | | Die Schlussstellung nach 23.Le7#.

! replay immortal

## Die Immergrüne Partie {Immergrüne Partie; Dufresne; Evansgambit}

*Adolf Anderssen – Jean Dufresne, Berlin 1852*

Ein Jahr später gelang Anderssen eine Partie, die Wilhelm Steinitz den immergrünen Zweig in Anderssens Lorbeerkranz nannte.

= evergreen 0-36

Beide Könige stehen in Gefahr, und Schwarz droht auf der g-Linie. Anderssen kümmert sich nicht darum.

@ evergreen 36 | | a1d1 | Mit 19.Tad1!! lässt Weiß den Springer f3 hängen und stellt den Turm auf die d-Linie.

= evergreen 36-47

Das Damenopfer 21.Dxd7+!! öffnet die d-Linie, das Doppelschach 22.Lf5+ treibt den König zurück, und der Läufer setzt matt.

! replay evergreen

## Die Opernpartie {Opernpartie; Morphy}

*Paul Morphy – Herzog Karl von Braunschweig und Graf Isouard, Paris 1858*

Morphy spielte diese Partie in der Loge des Herzogs, während auf der Bühne Bellinis *Norma* gegeben wurde. Seine beiden Gegner berieten sich gemeinsam, gegen den Amerikaner hatten sie dennoch keine Chance.

= opera 0-18

Weiß ist in der Entwicklung weit voraus, Schwarz hat seine Figuren kaum bewegt. Morphy öffnet das Spiel mit Opfern.

= opera 18-33

@ opera 33 | | | Nach 17.Td8# hat Weiß nur noch Turm und Läufer, aber sie genügen.

Die Partie gilt als Lehrstück: Schnelle Entwicklung, offene Linien und Figuren, die zusammenarbeiten, schlagen Material.

! replay opera

# Die großen Meister {Meister}

Um die Wende zum 20. Jahrhundert wurde aus dem Spiel eine Wissenschaft. Steinitz lehrte die Grundsätze der Stellung, Lasker den Kampf. Kombinationen gab es weiterhin, aber sie wuchsen aus der Stellung heraus.

## Das doppelte Läuferopfer {Läuferopfer; Emanuel Lasker; Johann Hermann Bauer}

*Emanuel Lasker – Johann Hermann Bauer, Amsterdam 1889*

Der spätere Weltmeister Emanuel Lasker war damals zwanzig Jahre alt. In dieser Partie gelang ihm ein Opfer, das seitdem seinen Namen trägt.

= lasker 0-28

@ lasker 28 | | d3h7 | Nach 14…Sxh5 opfert Weiß beide Läufer: 15.Lxh7+ und 17.Lxg7.

= lasker 28-43

Die Läufer haben die Königsstellung zertrümmert. Mit 22.Dd7 greift die Dame beide schwarzen Läufer an und gewinnt einen davon zurück; der Rest ist Technik.

= lasker 43-75

! replay lasker

## Steinitz' Meisterstück {Steinitz; Bardeleben}

*Wilhelm Steinitz – Curt von Bardeleben, Hastings 1895*

Der frühere Weltmeister Steinitz war fast sechzig, als er in Hastings diese Partie spielte. Sie erhielt den Schönheitspreis des Turniers.

= hastings 0-42

@ hastings 42 | | e1e7 | Nach 21…Ke8 opfert Weiß den Turm: 22.Txe7+!

Schwarz kann den Turm nicht nehmen, ohne dass seine Stellung zusammenbricht. Der Turm gibt Schach um Schach auf der siebten Reihe, und dabei stehen die weiße Dame und der Turm c1 die ganze Zeit angegriffen.

= hastings 42-49

Nach 25.Txh7+ verließ Bardeleben wortlos den Saal und kam nicht zurück; er verlor durch Zeitüberschreitung. Steinitz zeigte den Zuschauern danach das Matt in zehn Zügen, das ihn erwartet hätte.

! replay hastings

## Rubinsteins Unsterbliche {Rubinstein; Rotlewi}

*Georg Rotlewi – Akiba Rubinstein, Łódź 1907*

Akiba Rubinstein gehörte um 1910 zu den stärksten Spielern der Welt und gilt bis heute als einer der größten Endspielkünstler. Diese Partie zeigt, dass er ebenso glänzend angreifen konnte; man nennt sie oft »Rubinsteins Unsterbliche«.

= rubinstein 0-43

Die schwarzen Läufer auf b6 und b7 zielen wie Kanonenrohre auf den weißen König, und die Dame droht Matt auf h2. Weiß greift sie mit 22.g3 an, doch Rubinstein lässt sie stehen.

@ rubinstein 43 | | c8c3 | Nach 22.g3 gibt Schwarz die Dame her: 22…Txc3!!

= rubinstein 43-50

Nach 23.gxh4 stellt Rubinstein mit 23…Td2!! auch noch einen Turm hin. Weiß nimmt ihn, 24…Lxe4+ zwingt die Dame nach g2, und dort steht sie gefesselt. Zuletzt zieht 25…Th3!! den zweiten Turm heran: Die Dame darf ihn wegen der Fesselung nicht schlagen, und gegen 26…Txh2# gibt es keine Verteidigung mehr. Weiß kann das Matt nur um wenige Züge hinauszögern. Rotlewi gab auf.

@ rubinstein 50 | | h3h2 | Die Schlussstellung nach 25…Th3!!

! replay rubinstein

## Matt in elf Zügen {Réti; Tartakower; Caro-Kann-Verteidigung}

*Richard Réti – Savielly Tartakower, Wien 1910*

Eine der kürzesten Meisterpartien: Tartakower schlägt einen Springer zu viel, und Réti setzt nach einem Damenopfer matt.

= reti 0-16

@ reti 16 | | d3d8 | Nach 8…Sxe4 folgt 9.Dd8+!! Kxd8.

= reti 16-21

Nach dem Doppelschach 10.Lg5+ kann der König nicht nach e8 zurück, sonst folgt 11.Td8#.

! replay reti

## Die Königsjagd {Königsjagd; Edward Lasker; George Alan Thomas}

*Edward Lasker – George Alan Thomas, London 1912*

= kinghunt 0-20

@ kinghunt 20 | | h5h7 | Nach 10…De7 opfert Weiß die Dame: 11.Dxh7+!!

= kinghunt 20-35

Nach dem Damenopfer jagen die weißen Figuren den schwarzen König von h8 quer über das Brett bis nach g1. Dort setzt ihn ein bescheidener Königszug matt; die lange Rochade hätte es ebenso getan.

@ kinghunt 35 | | | Nach 18.Kd2# steht der schwarze König auf g1, mitten im weißen Lager.

! replay kinghunt

## Die Goldmünzen-Partie {Marshall; Lewizki; Goldmünzen-Partie}

*Stepan Lewizki – Frank Marshall, Breslau 1912*

Der Amerikaner Frank Marshall war für seine verwegenen Angriffe und Fallen berühmt. Gegen Stepan Lewizki gelang ihm ein Zug, der zu den schönsten der Schachgeschichte gezählt wird.

= marshall 0-45

@ marshall 45 | | c3g3 | Nach 23.Tc5 stellt Marshall die Dame auf ein Feld, auf dem sie dreimal geschlagen werden kann: 23…Dg3!!

= marshall 45-46

Jedes Schlagen verliert: Nach 24.hxg3 setzt 24…Se2# matt, nach 24.fxg3 folgt 24…Se2+ 25.Kh1 Txf1#, und nach 24.Dxg3 Se2+ 25.Kh1 Sxg3+ 26.Kg1 Sxf1 behält Schwarz eine ganze Figur mehr. Lewizki gab sofort auf. Der Legende nach, die Marshall selbst gern erzählte, warfen die begeisterten Zuschauer Goldmünzen auf das Brett.

! replay marshall

## Die Unsterbliche Zugzwangpartie {Zugzwang; Nimzowitsch; Sämisch}

*Friedrich Sämisch – Aron Nimzowitsch, Kopenhagen 1923*

Aron Nimzowitsch war der große Lehrer der Hypermodernen; sein Buch *Mein System* wird bis heute gelesen. In dieser Partie bindet er die weißen Figuren so sehr, dass Weiß am Ende keinen vernünftigen Zug mehr hat.

= zugzwang 0-41

@ zugzwang 41 | | f8f2 | Nach 21.Dxh5 hat Schwarz seinen Springer geopfert und dringt mit 21…Txf2 in die zweite Reihe ein.

= zugzwang 41-50

Für den Springer hat Schwarz zwei Bauern und einen Turm auf der zweiten Reihe. Mit 25…h6!! macht er einen Wartezug, und Weiß steht im Zugzwang: Jeder Zug verliert Material oder lässt die schwarzen Türme vollends eindringen. Sämisch gab auf. Die Partie ist ein Musterbeispiel für Zugzwang mitten im Mittelspiel, wo man ihn am wenigsten erwartet.

@ zugzwang 50 | | | Die Schlussstellung nach 25…h6: Weiß ist am Zug und hat keinen guten Zug mehr.

! replay zugzwang

## Die Peruanische Unsterbliche {Peruanische Unsterbliche; Esteban Canal; Turmopfer; Bodens Matt}

*Esteban Canal – NN, Budapest 1934*

Der peruanische Meister Esteban Canal spielte diese Partie in Budapest bei einer Simultanvorstellung; der Name seines Gegners, eines Amateurs, ist nicht sicher überliefert. In nur vierzehn Zügen gab Canal beide Türme und die Dame her.

= peruvian 0-20

Mit 10…O-O-O?? bringt Schwarz seinen König nach c8, wo ihm die weißen Läufer und die Dame bald zum Verhängnis werden.

@ peruvian 20 | | a3b4 | Nach 10…O-O-O?? schlägt Weiß den Läufer: 11.axb4!!, obwohl die schwarze Dame dann den Turm a1 nimmt.

= peruvian 20-27

@ peruvian 27 | | | Die Schlussstellung nach 14.La6#.

Schwarz hat Dame, zwei Türme und zwei Springer, Weiß nur noch zwei Läufer und einen Springer, und doch ist der schwarze König matt: Der Läufer a6 gibt Schach und deckt b7, der Läufer f4 deckt b8 und c7, und auf d7 und d8 stehen die eigenen Figuren. Dieses Mattbild mit zwei Läufern heißt *Bodens Matt*.

! replay peruvian

## Botwinniks Meisterstück {Botwinnik; Capablanca; AVRO-Turnier}

*Michail Botwinnik – José Raúl Capablanca, Rotterdam 1938*

Das AVRO-Turnier 1938 in den Niederlanden vereinte acht der besten Spieler der Welt, darunter drei Weltmeister: Capablanca, Aljechin und Euwe. Der 27-jährige Botwinnik, später selbst Weltmeister, besiegte darin den Kubaner mit einer berühmten Kombination.

= avro 0-58

Der weiße Bauer e6 ist weit vorgerückt, doch die schwarze Dame hält ihn auf. Botwinnik lenkt sie mit einem Läuferopfer ab.

@ avro 58 | | b2a3 | Nach 29…De7 folgt 30.La3!! Dxa3 31.Sh5+!! gxh5 32.Dg5+.

= avro 58-81

Nach den Opfern läuft der e-Bauer zur Dame. Schwarz bleiben nur Schachs, doch der weiße König wandert bis nach h5, wo sie aufhören. Capablanca gab auf.

! replay avro

# Das 20. Jahrhundert und danach {Moderne}

## Die Partie des Jahrhunderts {Partie des Jahrhunderts; Bobby Fischer; Donald Byrne}

*Donald Byrne – Robert James Fischer, New York 1956*

Bobby Fischer war dreizehn Jahre alt, als er diese Partie spielte. Der Schachjournalist Hans Kmoch nannte sie die Partie des Jahrhunderts.

= century 0-33

@ century 33 | | g4e6 | Nach 17.Kf1 opfert Fischer die Dame: 17…Le6!!

= century 33-82

Für die Dame bekommt Schwarz einen Turm, zwei Läufer und einen Bauern. Seine Figuren arbeiten zusammen, die weißen nicht, und am Ende treiben sie den weißen König mit Schachs ins Matt.

! replay century

## Nesmetdinows Damenopfer {Nesmetdinow; Polugajewski}

*Lew Polugajewski – Raschid Nesmetdinow, Sotschi 1958*

Raschid Nesmetdinow wurde mehrfach Meister Russlands, aber nie Großmeister; seine Angriffspartien bewunderten selbst Weltmeister. Hier besiegt er mit einem Damenopfer Lew Polugajewski, der später zu den besten Spielern der Welt gehörte.

= nezh 0-47

Die schwarze Dame hat den weißen König aus der Rochadestellung bis nach e3 getrieben. Nun lässt Nesmetdinow sie auf h2 stehen.

@ nezh 47 | | f7f4 | Nach 24.Th1 gibt Schwarz die Dame her: 24…Txf4!!

= nezh 47-66

Nach 25.Txh2 Tf3+ 26.Kd4 Lg7! steht der weiße König schutzlos in der Brettmitte. Mit Schachs treiben ihn die schwarzen Figuren an den Rand: Nach 33…Sc6+ folgt 34.Ka6 Tb6#. Polugajewski gab auf.

! replay nezh

## Tal, der Zauberer aus Riga {Tal; Smyslow}

*Michail Tal – Wassili Smyslow, Bled 1959*

Michail Tal aus Riga war für seine kühnen, oft schwer durchschaubaren Opfer berühmt. 1959 gewann er das Kandidatenturnier, und 1960 wurde er mit 23 Jahren Weltmeister. In dieser Partie gegen den früheren Weltmeister Smyslow gibt er einen Läufer her, um den König anzugreifen.

= tal 0-26

@ tal 26 | | d4h4 | Nach 13…Ld8 lässt Tal den Läufer c4 stehen und spielt 14.Dh4!?

= tal 26-51

Nach 14…bxc4 15.Dg5 dringen die weißen Figuren zum König vor. Das Damenopfer 19.Dxf7!! entscheidet: Weiß bekommt die Dame sofort zurück und behält eine Qualität und einen Bauern mehr. Nach 26.Ld4 gab Smyslow auf.

! replay tal

## Fischers Glanzpartie {Bobby Fischer; Robert Byrne}

*Robert Byrne – Robert James Fischer, New York 1963*

Bei der US-Meisterschaft 1963/64 gewann Fischer alle elf Partien, ein Ergebnis, das dort niemand wiederholt hat. Die schönste davon spielte er gegen den Großmeister Robert Byrne, den Bruder seines Gegners aus der »Partie des Jahrhunderts«.

= brilliancy 0-29

@ brilliancy 29 | | d3f2 | Nach 15.Dc2 beginnt Fischer mit 15…Sxf2!! den Angriff.

= brilliancy 29-42

Nach 21…Dd7 gab Byrne auf. Die Großmeister, die die Partie im Pressezentrum kommentierten, hielten die weiße Stellung da noch für gewonnen; Byrne selbst hatte erkannt, was ihn erwartete, etwa 22.Df2 Dh3+ 23.Kg1 Te1+!! 24.Txe1 Lxd4 25.Dxd4 Dg2#.

! replay brilliancy

## Das Turmopfer von Belgrad {Turmopfer; Bent Larsen; Boris Spasski; UdSSR gegen den Rest der Welt}

*Bent Larsen – Boris Spasski, Belgrad 1970*

Im Frühjahr 1970 trat in Belgrad die Mannschaft der Sowjetunion gegen eine Auswahl aus dem Rest der Welt an. Am ersten Brett saßen Weltmeister Boris Spasski und der Däne Bent Larsen, den die Weltauswahl sogar vor Bobby Fischer gesetzt hatte. Ihre zweite Partie dauerte nur siebzehn Züge.

= belgrade 0-27

@ belgrade 27 | | h8h1 | Nach 14.Tg1 opfert Spasski den Turm: 14…Th1!!

= belgrade 27-34

Schlägt Weiß den Turm mit 15.Txh1, rückt der Bauer nach g2 vor und droht, auf h1 zu schlagen und dabei Dame zu werden. Nach 16.Tf1 Dh4+ 17.Kd1 schlägt er den Turm auf f1 und wird mit Schach zur Dame: 17…gxf1=D+. Hier gab Larsen auf, denn nach 18.Lxf1 Lxg4+ 19.Kc1 De1+ 20.Dd1 Dxd1# ist er matt.

! replay belgrade

## Der Wettkampf des Jahrhunderts {Bobby Fischer; Boris Spasski; Wettkampf des Jahrhunderts}

*Robert James Fischer – Boris Spasski, Reykjavík 1972*

Im Sommer 1972 verfolgte die ganze Welt den Weltmeisterschaftskampf zwischen dem Amerikaner Fischer und dem Sowjetbürger Spasski. In der sechsten Partie eröffnete Fischer, der fast immer 1.e4 spielte, überraschend mit 1.c4 und überspielte Spasski in einem Damengambit so klar wie in einem Lehrbuch.

= reykjavik 0-50

@ reykjavik 50 | | f4f5 | Nach 25…a5 öffnet 26.f5 die f-Linie für die weißen Türme.

= reykjavik 50-81

Mit dem Bauern auf e6, den Türmen auf der f-Linie und dem Läufer auf der Diagonale nach g8 erdrückt Weiß die schwarze Stellung. Nach 41.Df4 gab Spasski auf und applaudierte zusammen mit dem Publikum. Fischer führte damit zum ersten Mal im Wettkampf, und wenige Wochen später war er Weltmeister.

! replay reykjavik

## Der Krake auf d3 {Karpow; Kasparow}

*Anatoli Karpow – Garri Kasparow, Moskau 1985*

1985 forderte der 22-jährige Garri Kasparow den Weltmeister Anatoli Karpow heraus. In der 16. Partie opferte er mit 8…d5 einen Bauern und setzte einen Springer nach d3, der die weißen Figuren lähmte.

= octopus 0-32

@ octopus 32 | d3 | | Nach 16…Sd3 steht der Springer mitten im weißen Lager und hält die weißen Figuren fest wie ein Krake.

= octopus 32-80

Der Springer blieb fast zwanzig Züge auf d3 stehen, und die weißen Springer auf a4 und b1 fanden keine guten Felder. Nach 40…Te1+ gab Karpow auf, denn das Matt ist nicht mehr aufzuhalten. Kasparow gewann den Wettkampf und wurde der jüngste Weltmeister der Geschichte, ein Rekord, den erst 2024 Gukesh Dommaraju brach.

! replay octopus

## Der Marsch des Königs {Königsmarsch; Short; Timman}

*Nigel Short – Jan Timman, Tilburg 1991*

Im Mittelspiel, solange Damen und Türme auf dem Brett stehen, versteckt sich der König gewöhnlich hinter seinen Bauern. Nigel Short tat in dieser Partie das Gegenteil.

= kingwalk 0-60

Die weiße Dame auf f6 und der Turm auf d7 umklammern den schwarzen König, doch allein können sie nicht mattsetzen. Es fehlt nur eine Figur, die das Feld g7 deckt, und Short nimmt dafür den König.

= kingwalk 60-67

Mit 31.Kh2, 32.Kg3, 33.Kf4 und 34.Kg5 marschiert der weiße König quer über das Brett bis vor die schwarze Königsstellung. Er droht 35.Kh6 nebst 36.Dg7#, und Schwarz kann nichts dagegen tun. Timman gab auf.

@ kingwalk 67 | h6 g7 | | Die Schlussstellung nach 34.Kg5: Weiß droht 35.Kh6 und 36.Dg7#.

! replay kingwalk

## Die Maschine siegt {Deep Blue; Kasparow; Computerschach}

*Deep Blue – Garri Kasparow, New York 1997*

Die sechste und letzte Partie des Rückkampfs gegen den Schachcomputer von IBM. Kasparow wählte die Caro-Kann-Verteidigung und spielte mit 7…h6 einen Zug, der als schwach bekannt war.

= deepblue 0-14

@ deepblue 15 | | | Nach 8.Sxe6: Weiß opfert einen Springer, um den schwarzen König in der Mitte festzuhalten.

= deepblue 14-37

Kasparow gab nach dem 19. Zug auf. Deep Blue gewann den Wettkampf mit 3½ zu 2½; zum ersten Mal hatte ein Computer einen amtierenden Weltmeister in einem Wettkampf besiegt.

! replay deepblue

## Kasparows Unsterbliche {Kasparow; Topalow}

*Garri Kasparow – Wesselin Topalow, Wijk aan Zee 1999*

= topalov 0-46

@ topalov 46 | | d1d4 | Nach 23…Dd6 opfert Kasparow den Turm: 24.Txd4!!

= topalov 46-87

Nach dem Turmopfer wandert der schwarze König, gejagt von Dame und Turm, von a7 bis nach e1. Kasparow musste das Opfer viele Züge tief berechnen; es gilt als eine der schönsten Kombinationen der Schachgeschichte.

! replay topalov

## Kasparow gegen die Welt {Kasparow gegen die Welt; Kasparow; Irina Krush; Levy Rozman; Turmopfer}

*Garri Kasparow – die Welt, Internet 1999*

Im Sommer 1999 spielte der Weltmeister im Internet gegen alle, die mitmachen wollten. Über jeden Zug der Welt wurde abgestimmt; mehr als 50.000 Menschen aus über 75 Ländern nahmen teil. Junge Meister berieten sie, allen voran die 15-jährige Irina Krush. Die Partie zog sich vier Monate hin.

= world 0-19

@ world 19 | | d7e6 | Nach 10.Sde2 findet die Welt eine Neuerung: 10…De6.

= world 19-123

Die Welt hielt lange mit. Erst im Damenendspiel unterlief ihr mit 54…b4? der erste Fehler, und Kasparow gewann. Später sagte er, keine andere Partie habe er so lange analysiert, und nannte sie die größte Partie in der Geschichte des Schachs.

@ world 123 | | | Nach 62.g7 ist der Bauer nicht mehr aufzuhalten, und die Welt gibt auf.

Gut 26 Jahre später, im Herbst 2025, trat der amerikanische Internationale Meister Levy Rozman auf dieselbe Weise gegen die Welt an, diesmal auf Chess.com und mit mehr als 225.000 Mitspielern. Als *GothamChess* ist er einer der bekanntesten Schach-YouTuber, und mit seinen Kurzvideos hat er das Turmopfer zum Internet-Meme gemacht: „The rooook!“ Im 21. Zug ließ er tatsächlich einen angegriffenen Turm stehen, und die Welt schlug ihn mit 22.gxh5. Gewonnen hat Rozman trotzdem: Am 30. November 2025 setzte er die Welt matt.

! replay world
`,
    },
    history: {
      title: 'Kleine Geschichte des Schachs',
      subtitle: 'Von Indien bis heute',
      short: 'Geschichte',
      preface: `
# Vorwort

Von Indien über Persien und die arabische Welt nach Europa, aus den Kaffeehäusern in die Weltmeisterschaften und schließlich in den Computer: ein kurzer Gang durch anderthalb Jahrtausende Schach.
`,
      text: `
# Die Anfänge {Geschichte des Schachs}

Schach ist eines der ältesten Spiele, die heute noch gespielt werden. Auf seinem Weg um die Welt hat es seine Regeln mehrmals geändert, doch die Idee blieb dieselbe: zwei Heere, ein König, und wer ihn fängt, gewinnt.

## Ursprünge {Chaturanga; Schatrandsch}

Die ältesten sicheren Spuren des Schachspiels führen ins Indien des 6. Jahrhunderts. Das *Chaturanga* bildete die vier Truppenteile eines Heeres nach: Fußsoldaten, Reiterei, Elefanten und Streitwagen. In Persien hieß das Spiel *Schatrandsch*, und nach der arabischen Eroberung Persiens verbreitete es sich in der ganzen islamischen Welt. Aus dem persischen *Schah*, dem König, wurde unser Wort Schach, aus *Schah mat*, »der König ist hilflos«, das Schachmatt.

Wo genau das Spiel entstand, ist nicht völlig sicher. Verwandte Spiele wie das chinesische *Xiangqi* und das japanische *Shōgi* gehen wohl auf denselben Vorfahren zurück. Zu den ältesten erhaltenen Schachfiguren gehören kleine Elfenbeinfiguren aus Afrasiab bei Samarkand, die aus der Zeit um 700 stammen.

Eine bekannte Legende erzählt vom Erfinder des Spiels, der sich vom König als Lohn Weizenkörner wünschte: eines auf das erste Feld des Brettes, zwei auf das zweite, vier auf das dritte und so fort, auf jedes Feld doppelt so viele wie auf das vorige. Was bescheiden klang, war unerfüllbar: Allein auf das 64. Feld kämen mehr als neun Trillionen Körner, so viel Weizen wie in mehreren hundert Jahresernten der ganzen Welt.

## Verwandte des Schachs in Asien {Xiangqi; Shogi; Makruk}

Das Schach hat in ganz Asien Verwandte, die wohl meist auf dieselben indischen Wurzeln zurückgehen, und viele Millionen Menschen spielen sie bis heute. Im chinesischen Schach, dem *Xiangqi*, stehen die Steine nicht auf den Feldern, sondern auf den Schnittpunkten der Linien; ein Fluss teilt das Brett, und der General darf seinen Palast aus neun Punkten nicht verlassen. Es gibt eine Kanone, die schlägt, indem sie über genau einen Stein springt. Xiangqi gehört zu den meistgespielten Brettspielen der Welt.

Das japanische *Shogi* wird auf neun mal neun Feldern gespielt. Geschlagene Steine wechseln die Seite und dürfen wieder eingesetzt werden, darum dünnt sich der Kampf nie aus; die meisten Steine können befördert werden, sobald sie die letzten drei Reihen erreichen. In Thailand spielt man *Makruk*, das dem alten Chaturanga näher steht als unser Schach: Die Dame zieht noch immer nur ein Feld schräg, und die Bauern beginnen auf der dritten Reihe. Korea hat mit dem *Janggi* eine eigene Form des Xiangqi.

## Das Schach der Araber {arabisches Schach; Mansube}

In Bagdad blühte das Schach unter den Kalifen des 9. und 10. Jahrhunderts. Meister wie al-Adli und as-Suli schrieben die ersten Bücher über das Spiel, teilten die Spieler in Stärkeklassen ein und sammelten *Mansuben*: kunstvolle Stellungen mit überraschender Lösung, die Vorläufer der heutigen Schachaufgaben. As-Suli besiegte um 900 vor dem Kalifen den bisherigen Hofmeister, und noch Jahrhunderte später sagte man von einem glänzenden Spieler, er spiele wie as-Suli.

Die Figuren des Schatrandsch waren schwächer als unsere. Der *Firzan*, der Ratgeber des Königs, zog nur ein Feld schräg, der *Fil*, der Elefant, sprang genau zwei Felder diagonal. Gewinnen konnte man auch, indem man dem Gegner alle Figuren außer dem König nahm; ein Patt galt teils als Sieg.

## Das Mittelalter {Mittelalter; Lewis-Schachfiguren}

Um das Jahr 1000 war das Spiel über das maurische Spanien und über Italien nach Europa gelangt; bald spielte man es an Fürstenhöfen und in Klöstern. Die Figuren waren noch schwach: Der Vorgänger der Dame, der Wesir, zog nur ein Feld schräg, und der Läufer, damals ein Elefant, sprang genau zwei Felder diagonal. Eine Partie konnte sich deshalb über Stunden hinziehen.

Schach gehörte zu den Fertigkeiten, die ein Ritter beherrschen sollte. König Alfons X. von Kastilien ließ 1283 das *Buch der Spiele* anfertigen, eine prächtig bebilderte Handschrift mit über hundert Schachaufgaben. Die berühmtesten Figuren jener Zeit sind die *Lewis-Schachfiguren* aus Walrosselfenbein, im 12. Jahrhundert vermutlich in Norwegen geschnitzt und 1831 auf der schottischen Insel Lewis gefunden; einige von ihnen beißen grimmig in ihre Schilde.

Um 1300 deutete der Dominikaner Jacobus de Cessolis in einem viel gelesenen Buch die Schachfiguren als Stände der Gesellschaft: der König, die Ritter, die Bauern. Die englische Übersetzung druckte William Caxton 1474 als eines der ersten Bücher in englischer Sprache.

# Das moderne Schach entsteht

## Die neue Dame {Luis Ramírez de Lucena; Ruy López de Segura}

Gegen Ende des 15. Jahrhunderts änderten sich in Spanien und Italien die Regeln: Dame und Läufer erhielten ihre heutige weite Gangart. Das Spiel wurde schneller und angriffslustiger; in Italien sprach man vom Schach *alla rabiosa*, mit der »rasenden« Dame. 1497 erschien in Salamanca das Lehrbuch von Luis Ramírez de Lucena, 1561 das des Priesters Ruy López de Segura, nach dem die Spanische Partie benannt ist. Ruy López soll auch geraten haben, sich so zu setzen, dass dem Gegner die Sonne ins Gesicht scheint.

Im 17. Jahrhundert schrieb der Italiener Gioachino Greco Partien auf, die er wohl zum größten Teil selbst erfand, um seine Leser zu belehren; seine kurzen, eleganten Angriffe werden bis heute nachgespielt. Rochade und Schlagen im Vorbeigehen setzten sich erst in den folgenden Jahrhunderten überall durch.

## Kaffeehäuser und Meister {Philidor; Café de la Régence}

Im 18. Jahrhundert wurde das Café de la Régence in Paris zum Mittelpunkt der Schachwelt. Dort spielte François-André Danican Philidor, Opernkomponist und stärkster Spieler seiner Zeit. Sein Buch *L'Analyze des échecs* von 1749 erkannte als erstes die strategische Bedeutung der Bauern; von ihm stammt der Satz, die Bauern seien die Seele des Schachspiels. Philidor spielte auch blind gegen mehrere Gegner zugleich, was seine Zeitgenossen für ein Wunder hielten.

## Der Schachtürke {Schachtürke; Kempelen}

1770 stellte Wolfgang von Kempelen am Wiener Hof der Kaiserin Maria Theresia einen Automaten vor: eine Figur in türkischer Kleidung, die hinter einem großen Kasten saß und Schach spielte, und zwar gut. Jahrzehntelang reiste der *Schachtürke* durch Europa und Amerika; er soll gegen Napoleon und Benjamin Franklin gespielt haben. Sein Geheimnis: Im Kasten verbarg sich ein starker Spieler, der die Figur von innen lenkte. 1854 verbrannte der Automat in einem Museum in Philadelphia.

## Das romantische Zeitalter {Anderssen; Morphy; Staunton-Figuren}

1851 fand in London das erste internationale Turnier statt; es gewann Adolf Anderssen aus Breslau. Im selben Jahr spielte er die »Unsterbliche Partie« gegen Lionel Kieseritzky, in der er einen Läufer, beide Türme und die Dame opferte. 1858 reiste der junge Amerikaner Paul Morphy nach Europa und besiegte die führenden Meister; nur der Engländer Howard Staunton ging einem Wettkampf mit ihm aus dem Weg. Bald darauf zog sich Morphy mit kaum mehr als zwanzig Jahren vom Schach zurück. Seit 1849 werden Schachfiguren nach dem Muster gefertigt, das Nathaniel Cooke entwarf und Staunton bekannt machte; diese *Staunton-Figuren* sind bis heute der Standard.

## Klubs, Zeitschriften und Schachspalten {Schachklub; Schachzeitschrift}

Im 19. Jahrhundert verließ das Schach die Salons und Kaffeehäuser und wurde ein organisiertes Spiel. Überall entstanden Klubs; die 1809 gegründete Schachgesellschaft Zürich gehört zu den ältesten, die es noch gibt. 1836 gründete der Franzose Louis-Charles de La Bourdonnais *Le Palamède*, die erste Zeitschrift, die allein dem Schach gewidmet war, und 1846 erschien in Berlin die *Schachzeitung*, die spätere *Deutsche Schachzeitung*, die bis 1988 herauskam.

Zeitungen druckten Schachspalten mit Partien, Aufgaben und Neuigkeiten; die erste erschien 1813 im *Liverpool Mercury*. Howard Staunton schrieb seine Spalte in den *Illustrated London News* fast dreißig Jahre lang. Bald folgten nationale Verbände: Der Deutsche Schachbund wurde 1877 in Leipzig gegründet.

## Wie die Eröffnungen zu ihren Namen kamen {Eröffnungsnamen}

Viele Eröffnungen tragen die Namen von Menschen. Die Spanische Partie heißt im Englischen nach dem spanischen Priester Ruy López de Segura, der sie 1561 untersuchte. Die Russische Verteidigung, auch Petrow-Verteidigung genannt, erinnert an Alexander Petrow, den stärksten russischen Spieler seiner Zeit, und die Caro-Kann-Verteidigung an Horatio Caro und Marcus Kann, die sie 1886 untersuchten.

Andere Namen erinnern an Orte und Wettkämpfe. Die Französische Verteidigung verdankt ihren Namen einem Fernwettkampf zwischen London und Paris im Jahr 1834, in dem die Pariser sie spielten, die Schottische Partie einem Fernwettkampf zwischen Edinburgh und London, der 1824 begann. Die Englische Eröffnung ist nach Howard Staunton benannt, der 1843 in seinem Wettkampf gegen Saint-Amant 1.c4 spielte. Die Holländische Verteidigung geht auf Elias Stein zurück, einen in den Niederlanden lebenden Schachmeister, der 1789 den Zug 1…f5 empfahl, und die indischen Verteidigungen auf den indischen Spieler Moheschunder Bannerjee, der in den 1850er Jahren seine Läufer gern auf den Flügeln entwickelte. Warum die Sizilianische Verteidigung sizilianisch heißt, weiß man nicht genau; italienische Autoren beschrieben sie um 1600.

# Die Weltmeister

## Die ersten Weltmeister {Weltmeister; Steinitz; Emanuel Lasker}

1886 gewann Wilhelm Steinitz gegen Johannes Zukertort den ersten offiziellen Wettkampf um die Weltmeisterschaft. Steinitz begründete das positionelle Denken: Ein Angriff muss auf Vorteilen in der Stellung beruhen. Sein Nachfolger Emanuel Lasker, ein promovierter Mathematiker, hielt den Titel 27 Jahre lang, länger als jeder andere. Er verstand Schach vor allem als Kampf.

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

## Zwischen den Weltkriegen {FIDE; Schacholympiade; Hypermoderne; Capablanca; Aljechin}

1921 nahm der Kubaner José Raúl Capablanca Lasker den Titel ab. Sein Spiel wirkte so mühelos und fehlerfrei, dass man ihn die menschliche Schachmaschine nannte. 1927 verlor er überraschend gegen Alexander Aljechin, einen Angriffsspieler von ungeheurer Energie und gründlicher Vorbereitung. Aljechin blieb Weltmeister bis zu seinem Tod 1946, unterbrochen nur von 1935 bis 1937 durch den Niederländer Max Euwe, einen Mathematiklehrer.

1924 wurde in Paris der Weltschachbund FIDE gegründet, und 1927 fand in London die erste offizielle Schacholympiade statt. Die »Hypermodernen« um Aron Nimzowitsch und Richard Réti zeigten, dass man das Zentrum auch aus der Ferne beherrschen kann, und stellten viele Lehrsätze der klassischen Schule infrage.

## Die sowjetische Schule {sowjetische Schachschule; Botwinnik; Petrosjan}

Nach Aljechins Tod veranstaltete die FIDE 1948 ein Turnier um den Titel; es gewann Michail Botwinnik, der Begründer der sowjetischen Schachschule. In der Sowjetunion förderte der Staat das Schach mit Schulen, Trainern und Vereinen, und über Jahrzehnte kamen fast alle Weltmeister von dort: Botwinnik, Smyslow, Tal, Petrosjan und Spasski. Botwinnik verlor den Titel zweimal und holte ihn beide Male im Rückkampf zurück. Er arbeitete wie ein Wissenschaftler, bereitete seine Eröffnungen gründlich vor und analysierte seine Partien schonungslos; das wurde zum Vorbild für Generationen.

Seine Nachfolger hätten verschiedener kaum sein können: Smyslow mit seinem klaren, harmonischen Stil, der kühne Opferspieler Tal, Tigran Petrosjan, der Meister der Vorbeugung, dem man kaum je eine Partie abgewann, und der vielseitige Boris Spasski.

## Fischer und der Kalte Krieg {Bobby Fischer; Elo-Zahl}

1972 forderte der Amerikaner Bobby Fischer in Reykjavík den Weltmeister Boris Spasski heraus. Mitten im Kalten Krieg wurde der Wettkampf zum Duell der Systeme, das die ganze Welt verfolgte. Fischer verlor die erste Partie, trat zur zweiten nicht an und gewann dann doch überlegen mit 12½ zu 8½. Drei Jahre später verzichtete er auf die Verteidigung des Titels, weil die FIDE nicht alle seine Bedingungen erfüllte, und Anatoli Karpow wurde kampflos Weltmeister.

Seit 1970 misst die FIDE die Spielstärke mit der *Elo-Zahl*, benannt nach dem Physiker Arpad Elo. Wer gewinnt, gewinnt Punkte, wer verliert, gibt welche ab, und zwar umso mehr, je größer die Überraschung war. Fischer erreichte 1972 eine Elo-Zahl von 2785, damals ein Rekord.

## Karpow und Kasparow {Karpow; Kasparow; Kramnik}

Karpow bewies in den folgenden Jahren, dass er den Titel verdiente; kaum ein Spieler hat so viele Turniere gewonnen wie er. Von 1984 bis 1990 spielte er fünf Wettkämpfe gegen Garri Kasparow, zusammen 144 Partien. Der erste wurde 1985 nach 48 Partien ohne Sieger abgebrochen; im zweiten wurde Kasparow mit 22 Jahren Weltmeister. Er blieb über zwanzig Jahre die Nummer eins der Weltrangliste.

1993 trennte sich Kasparow von der FIDE, und bis 2006 gab es zwei Weltmeister. Wladimir Kramnik besiegte Kasparow im Jahr 2000 in London, ohne eine einzige Partie zu verlieren, und vereinigte die beiden Titel 2006 in einem Wettkampf gegen Wesselin Topalow.

## Die Weltmeister des 21. Jahrhunderts {Anand; Magnus Carlsen; Ding Liren; Gukesh Dommaraju}

2007 gewann der Inder Viswanathan Anand ein Weltmeisterschaftsturnier in Mexiko-Stadt; er verteidigte den Titel mehrmals in Wettkämpfen und löste in seiner Heimat eine Schachbegeisterung aus, die bis heute anhält. 2013 besiegte ihn der Norweger Magnus Carlsen in Chennai. Carlsen verteidigte den Titel viermal und verzichtete 2023 auf eine weitere Verteidigung. Im Wettkampf um seine Nachfolge siegte Ding Liren gegen Jan Nepomnjaschtschi und wurde der erste Weltmeister aus China. 2024 gewann Gukesh Dommaraju in Singapur gegen Ding und wurde mit 18 Jahren der jüngste Weltmeister der Geschichte.

# Schach in unserer Welt

## Frauen im Schach {Weltmeisterin; Vera Menchik; Judit Polgár}

Vera Menchik wurde 1927 die erste Weltmeisterin und behielt den Titel bis zu ihrem Tod 1944; sie spielte auch in Turnieren gegen die besten Männer und besiegte unter anderen den späteren Weltmeister Max Euwe. Nona Gaprindaschwili aus Georgien war von 1962 bis 1978 Weltmeisterin und 1978 die erste Frau, der die FIDE den Großmeistertitel verlieh.

Die Ungarin Judit Polgár wurde 1991 mit 15 Jahren Großmeisterin, jünger als einst Bobby Fischer. Um die Weltmeisterschaft der Frauen spielte sie nie; sie maß sich lieber mit der Weltspitze, besiegte mehrere Weltmeister, darunter Kasparow, und stand 2005 auf Platz acht der Weltrangliste. Ihre Schwester Susan Polgár wurde 1996 Weltmeisterin.

| Jahr | Weltmeisterin |
| 1927 | Vera Menchik |
| 1950 | Ljudmila Rudenko |
| 1953 | Jelisaweta Bykowa |
| 1956 | Olga Rubzowa |
| 1958 | Jelisaweta Bykowa |
| 1962 | Nona Gaprindaschwili |
| 1978 | Maia Tschiburdanidse |
| 1991 | Xie Jun |
| 1996 | Susan Polgár |
| 1999 | Xie Jun |
| 2001 | Zhu Chen |
| 2004 | Antoaneta Stefanowa |
| 2006 | Xu Yuhua |
| 2008 | Alexandra Kostenjuk |
| 2010 | Hou Yifan |
| 2012 | Anna Uschenina |
| 2013 | Hou Yifan |
| 2015 | Marija Mussytschuk |
| 2016 | Hou Yifan |
| 2017 | Tan Zhongyi |
| 2018 | Ju Wenjun |

Auch diese Tabelle nennt das Jahr, in dem der Titel gewonnen wurde.

## Wunderkinder {Wunderkind; jüngster Großmeister}

Kaum ein Spiel bringt so viele Wunderkinder hervor wie Schach. José Raúl Capablanca soll die Regeln mit vier Jahren gelernt haben, als er seinem Vater zusah; 1901, zwei Tage vor seinem 13. Geburtstag, begann er einen Wettkampf gegen den kubanischen Meister Juan Corzo und gewann ihn. Samuel Reshevsky gab schon mit acht Jahren Simultanvorstellungen gegen Erwachsene.

Bobby Fischer wurde 1958 mit 15 Jahren Großmeister, jünger als jeder vor ihm. Seitdem ist die Marke immer weiter gesunken: Sergei Karjakin schaffte es 2002 mit 12 Jahren und 7 Monaten, Abhimanyu Mishra aus den USA 2021 mit 12 Jahren und 4 Monaten. Kinder lernen heute mit Computern und Online-Partien schneller als jede Generation vor ihnen, und einige der besten Spieler der Welt sind kaum zwanzig Jahre alt.

## Mensch und Maschine {Computerschach; Deep Blue; AlphaZero}

Schon 1912 baute der spanische Ingenieur Leonardo Torres Quevedo eine Maschine, die das Endspiel König und Turm gegen König selbstständig gewann. Um 1950 beschrieben Claude Shannon und Alan Turing, wie ein Computer Schach spielen könnte; Turing rechnete sein Programm noch von Hand auf Papier durch. 1996 verlor der IBM-Rechner Deep Blue noch gegen Garri Kasparow, 1997 gewann er den Rückkampf über sechs Partien mit 3½ zu 2½.

Heute spielen Schachprogramme weit stärker als jeder Mensch. Seit AlphaZero (2017) lernen sie mit neuronalen Netzen, und das frei verfügbare Programm Stockfish verbindet seit 2020 die klassische Suche mit einem kleinen neuronalen Netz. Endspiele mit bis zu sieben Steinen sind vollständig durchgerechnet: Für jede dieser Stellungen weiß man, ob sie gewonnen, verloren oder remis ist. Für Spieler aller Stärken sind Programme unentbehrliche Trainingspartner geworden, so wie die Analyse in Marble Chess.

## Blindschach {Blindschach}

Beim *Blindschach* spielt man, ohne das Brett zu sehen: Die Züge werden angesagt, und der Spieler behält die Stellung im Kopf. Schon Philidor verblüffte im 18. Jahrhundert seine Zeitgenossen, als er zwei und drei Partien gleichzeitig blind spielte. Paul Morphy spielte 1858 in Paris acht Partien gleichzeitig blind und verlor keine einzige.

Später wurde daraus eine Jagd nach Rekorden. Miguel Najdorf spielte 1947 in São Paulo 45 Partien gleichzeitig blind und gewann 39 davon. Erst 2011 übertraf ihn Marc Lang mit 46 Partien, und 2016 spielte Timur Gareyev in Las Vegas gegen 48 Gegner zugleich. Auch für das Training ist Blindschach nützlich: Wer Stellungen im Kopf behält, rechnet am Brett tiefer.

## Von P-K4 zu e4 {beschreibende Notation; algebraische Notation}

Lange wurden Züge in Worten beschrieben. Schon 1737 schrieb der in Aleppo geborene Philipp Stamma Partien mit Buchstaben und Zahlen für Linien und Reihen auf, ganz ähnlich wie wir heute, und im 19. Jahrhundert setzte sich diese *algebraische Notation* in Deutschland und vielen anderen Ländern durch.

In der englisch- und spanischsprachigen Welt hielt sich dagegen lange die *beschreibende Notation*: 1.P-K4 bedeutete Bauer auf das vierte Feld der Königslinie, gezählt von der eigenen Seite aus. Dasselbe Feld hatte darum zwei Namen, einen für Weiß und einen für Schwarz. Erst 1981 hörte die FIDE auf, die beschreibende Notation anzuerkennen.

Seit 1966 druckt der *Schach-Informator* aus Belgrad Partien mit kleinen Figurensymbolen statt Buchstaben und mit Zeichen wie ! und ?, damit man ihn in jeder Sprache lesen kann. Heute reisen Partien als Dateien im Format PGN, das Anfang der 1990er Jahre entstand.

## Fernschach und Problemschach {Fernschach; Schachproblem}

Schach lässt sich auch über große Entfernungen spielen. Beim *Fernschach* schickten sich die Spieler früher ihre Züge per Post, heute über das Internet. Eine Partie dauert Monate, Bücher und sogar Computer dürfen zu Rate gezogen werden, und gewonnen wird durch tiefe Planung. Seit 1951 organisiert der Weltfernschachbund ICCF die Wettbewerbe.

Eine eigene Kunst ist das *Problemschach*: Aufgaben wie »Weiß setzt in zwei Zügen matt« werden komponiert, nicht gespielt, und belohnen überraschende, schöne Lösungen. Verwandt damit sind die *Studien*, kunstvolle Endspiele mit nur einer Lösung, wie die Réti-Studie oder die Saavedra-Stellung aus der Endspiel-Fibel.

## Schach in Kunst und Literatur {Schachnovelle}

Schach hat Dichter, Maler und Filmemacher immer wieder angezogen. In Lewis Carrolls »Alice hinter den Spiegeln« (1871) ist die ganze Geschichte eine Schachpartie: Alice beginnt als weißer Bauer und wird auf der letzten Reihe zur Königin. Vladimir Nabokov schrieb mit »Lushins Verteidigung« (1930) den Roman eines Schachgenies, das an seinem Spiel zerbricht.

Die berühmteste Schachgeschichte in deutscher Sprache ist Stefan Zweigs *Schachnovelle*. Zweig schrieb sie im brasilianischen Exil; sie erschien im Dezember 1942, zehn Monate nach seinem Tod. Darin lernt ein Gefangener der Gestapo in der Einzelhaft Schach aus einem gestohlenen Buch und spielt später auf einem Schiff gegen den Weltmeister. In Ingmar Bergmans Film »Das siebente Siegel« (1957) spielt ein Ritter Schach mit dem Tod, und der Maler Marcel Duchamp spielte so gut, dass er bei mehreren Schacholympiaden für Frankreich antrat.

## Schach und Wissenschaft {Schach und Wissenschaft; Chunks}

Schach beschäftigt seit Langem die Wissenschaft. In den 1890er Jahren untersuchte der französische Psychologe Alfred Binet, wie Meister blind spielen, und 1946 zeigte der niederländische Psychologe und Schachmeister Adriaan de Groot, dass Großmeister nicht mehr Züge berechnen als schwächere Spieler: Sie sehen die guten Züge zuerst. In einem seiner Versuche bauten Meister eine Stellung aus einer echten Partie nach wenigen Sekunden Hinsehen fast fehlerfrei wieder auf.

1973 wiederholten die amerikanischen Forscher William Chase und Herbert Simon den Versuch mit zufällig verteilten Steinen: Nun behielten die Meister kaum mehr als Anfänger. Ihr Gedächtnis speichert typische Muster, sogenannte *Chunks*, keine einzelnen Felder; nach Jahren der Übung sind es Schätzungen zufolge viele Zehntausende. Weil sich Schach so gut messen lässt, galt es lange als die Fruchtfliege der Denkforschung und der künstlichen Intelligenz.

## Schach heute {Schach960; Online-Schach}

1996 stellte Bobby Fischer eine Variante mit 960 möglichen Grundstellungen vor, in der auswendig gelernte Eröffnungen nichts nützen: das *Schach960*, das du auch in Marble Chess wählen kannst. Seit 2019 trägt die FIDE darin eine eigene Weltmeisterschaft aus.

Schon in den 1990er-Jahren spielte man im Internet; seit der Pandemie 2020 und der Fernsehserie »Das Damengambit« spielen so viele Menschen Schach wie nie zuvor, die meisten online, oft in schnellen Partien mit wenigen Minuten Bedenkzeit. Magnus Carlsen erreichte 2014 eine Elo-Zahl von 2882, mehr als je ein Spieler vor ihm. Schach wird in vielen Ländern in Schulen unterrichtet, und Spielerinnen und Spieler aus Indien, China, den USA und Europa prägen heute gemeinsam die Weltspitze.
`,
    },
    register: {
      title: 'Gesamtregister',
      subtitle: 'Alle Bücher von A bis Z',
      short: 'Register',
      preface: `
# Vorwort

Dieses Register verzeichnet die Stichwörter aller Bücher der Bibliothek. Hinter jedem Stichwort stehen die Bücher, in denen es vorkommt, und die Seiten dort; ein Klick auf eine Seitenzahl holt das Buch aus dem Regal und schlägt es an dieser Stelle auf.

Verweise führen von einem Wort zu dem Stichwort, unter dem es steht: Gefesselte Figur, *siehe* Fesselung. Wo ein verwandtes Stichwort weiterhilft, steht *siehe auch*.
`,
      text: '',
    },
  },
};
