# Marble Chess

3D-Schach im Hochglanz-Marmor-Look für Windows: gegen den Computer (400 bis 2600 Elo), zu zweit an einem PC oder online gegen Freunde und Fremde, auch als Blindschach und mit Zusatzregeln, mit Schachuhr, Partieformular, Archiv, Analyse durch Stockfish, Taktikaufgaben, Schachschule, Statistik, einer Bibliothek mit acht Schachbüchern, Fotomodus und 10 Sprachen.

## Herunterladen und spielen

1. Rechts auf dieser Seite auf **Releases** klicken (oder oben im Tab „Releases“).
2. Beim obersten Release unter **Assets** die Datei `MarbleChess-…-portable.exe` herunterladen (aktuell `MarbleChess-1.26.0-portable.exe`).
3. Die Datei doppelklicken, eine Installation ist nicht nötig.
4. Falls Windows „Der Computer wurde durch Windows geschützt“ meldet: **Weitere Informationen** → **Trotzdem ausführen**. Die Warnung kommt, weil die Datei nicht kostenpflichtig signiert ist.

Einstellungen und gespeicherte Partien liegen unter `%APPDATA%\Marble Chess`.

## Neu in 1.26

- **Offene Partien:** Unter **Online spielen** gibt es jetzt neben der Partie mit Code die Liste **Offene Partien**. Dort findest du auch ohne Freund einen Gegner: Ein Klick auf eine Partie, und es geht los. Oder du bietest selbst eine an, mit Farbe, Schachuhr, Startstellung und Zusatzregel. Während du wartest, kannst du in ein anderes Fenster wechseln, ein Klang meldet dir den Gegner. Ein Konto braucht niemand, beide Spieler brauchen 1.26.
- **Sicher gegen Fremde:** Offene Partien laufen immer verschlüsselt über den Umweg der Treffpunkte und nie direkt von Computer zu Computer. Dein Gegner erfährt deine IP-Adresse deshalb nicht, und dein Name wird nicht mitgeschickt. Im Chat gibt es zuerst nur Schnellnachrichten. Frei schreiben könnt ihr erst, wenn beide zustimmen, und jeder kann das jederzeit beenden. Vor der ersten offenen Partie erklärt das Spiel die Risiken, und erst wenn du sie bestätigst, geht es weiter. Unter **Sicherheit und Risiken** kannst du sie später nachlesen.
- **Grenzen der offenen Partien:** Niemand prüft, wer mitspielt, und niemand beaufsichtigt Partien oder Chat. Ohne Konten lässt sich auch niemand melden oder sperren. Die Treffpunkte sind öffentliche Nostr-Relays: Sie sehen deine IP-Adresse, wie jede Webseite, die du besuchst, aber nicht, was ihr spielt oder schreibt. Die Liste ist öffentlich, und Störer können falsche Partien hineinstellen.
- **Realistische Stimmen:** Alle 20 Stimmen für Blindschach und Koordinatentraining sind neu, für jede der 10 Sprachen eine weibliche und eine männliche. Sie stammen von VoxCPM2, einem der natürlichsten frei verfügbaren Sprachmodelle, und ersetzen die bisherigen eines viel kleineren Modells. Es sind erfundene Stimmen, kein echter Mensch wurde nachgemacht. Sie sind wieder fest eingebaut und brauchen kein Internet. Welche spricht, wählst du unter **Einstellungen → Raum & Klang**.
- **Online wiederverbinden, passend zur Bedenkzeit:** Reißt die Verbindung ab, suchen sich beide Computer wie bisher von selbst wieder, gleichen die Züge ab und spielen mit den alten Uhrzeiten weiter. Neu ist, wann die Frage nach **Sieg beanspruchen** oder **Verlassen** kommt: in einer Partie von einer Minute nach etwa sieben Sekunden, bei zehn Minuten nach 30, bei langen Partien und ohne Uhr nach einer Minute. Bisher waren es immer zwei Minuten. Die Suche läuft unter der Frage noch fünf Minuten weiter: Kommt dein Gegner doch zurück, verschwindet die Frage, und die Partie geht weiter. Auch das erste Verbinden geht schneller.
- **Varianten als Zusatzregel:** Der Knopf **Variantenschach** ist weg. **König der Hügel** und **Dreimal Schach** wählst du jetzt bei **Gegen Computer**, **Zwei Spieler** und **Online spielen** im Reiter **Regeln** als **Zusatzregel**. So lassen sie sich auch mit Schach960 oder einer eigenen Stellung verbinden.
- **Menübrett:** Nach einem Besuch in der Bibliothek spielt das Brett hinter dem Hauptmenü wieder weiter.

## Neu in 1.25

- **Neues Hauptmenü:** **Neue Partie** öffnet jetzt eine Auswahl mit allem, was man spielen kann: **Gegen Computer**, **Zwei Spieler**, **Online spielen**, **Blindschach** und **Variantenschach**. Unter **Training** liegen **Taktikaufgaben**, **Koordinatentraining**, **Schachschule** und deine Arbeitsblätter mit dem Eröffnungstrainer. **Zurück** steht immer ganz unten. **Fortsetzen** bleibt, **Weiterlesen** ist weg. Hinter dem Menü spielt das Brett leise die unsterblichen Partien nach, unten rechts steht, welche gerade läuft.
- **Analyse mit Stockfish 19:** Deine Partien rechnet jetzt Stockfish durch, eine der stärksten Schachengines der Welt. Fehler und brillante Züge erkennt die Analyse damit sicherer. Im Reiter **Züge** stehen zu jeder Stellung die drei besten Züge mit ihrer Bewertung, auf dem Brett zeigen Pfeile sie an, und ein Klick probiert einen davon aus. Weil Stockfish mehr Fehler findet als die bisherige Analyse, fallen die Genauigkeitswerte niedriger aus, die geschätzte Spielstärke ist deshalb neu geeicht. Ältere Analysen rechnet das Spiel neu, sobald du die Partie wieder öffnest. Der Computergegner und die Tipps nutzen weiter die eigene Engine, deren Stufen auf Elo geeicht sind. Sie wertet auch König der Hügel und Dreimal Schach aus, deren Regeln Stockfish nicht kennt. Zur Lizenz siehe [unten](#lizenz).
- **Taktikaufgaben mit Wertung:** 4.630 Aufgaben aus der freien Sammlung von Lichess. Deine Aufgabenwertung beginnt bei 1200, wächst mit und bestimmt, wie schwer die nächste Aufgabe ist. Im Hauptmenü wartet jeden Tag eine **Aufgabe des Tages**, für alle dieselbe. Löst du sie mehrere Tage hintereinander, zählt das Spiel mit.
- **Schachschule für Einsteiger:** 15 Lektionen mit 69 kleinen Aufgaben auf dem 3D-Brett: Sammle mit dem Turm alle Sterne ein, schlage, was am meisten bringt, gib Schach, setze matt, rochiere, schlage en passant. **Im Buch nachlesen** schlägt zu jeder Lektion die passende Seite auf.
- **Koordinatentraining:** Das Spiel nennt ein Feld, du klickst es an, eine Minute lang. Du wählst, von welcher Seite du aufs Brett schaust und ob Buchstaben und Zahlen am Rand stehen. Dein Bestwert bleibt gespeichert.
- **Blindschach:** Die Figuren sind unsichtbar, und eine Stimme sagt die Züge an. Du ziehst per Klick auf die Felder oder tippst den Zug ein, etwa „Sf3“. **Figuren zeigen** deckt das Brett auf, wenn du den Faden verlierst. Statt der Windows-Sprachausgabe spricht eine KI-Stimme, für jede der 10 Sprachen eine weibliche und eine männliche. Welche, wählst du unter **Einstellungen → Raum & Klang**. Sie ist fest eingebaut und braucht kein Internet.
- **Varianten:** Bei **König der Hügel** gewinnt auch, wer seinen König auf eines der vier mittleren Felder bringt, bei **Dreimal Schach**, wer zum dritten Mal Schach gibt. Dazu Schach960. Das geht gegen den Computer, zu zweit und online, wobei online beide 1.25 brauchen. Partien nach König der Hügel und Dreimal Schach zählen nicht für Wertung, Pokale und Statistik.
- **Räume und Klänge:** Unter **Einstellungen → Raum & Klang** steht der Tisch wahlweise im **Studio** (wie bisher), im **Kaminzimmer**, im **Café** oder im **Garten**. Dazu gibt es auf Wunsch **Regen** oder **Kaminfeuer** im Hintergrund, mit eigener Lautstärke.
- **Fotomodus:** Die Kamera oben rechts öffnet ihn, in der Partie wie in der Analyse. Sechs fertige Perspektiven stehen bereit: **Hochglanz**, **Duell**, **Nahaufnahme**, **Profil**, **Von oben** und **Totale**. Von dort geht es frei weiter: Ziehen dreht, die rechte Maustaste verschiebt, das Mausrad zoomt, ein Klick stellt scharf. **Brennweite** und **Tiefenschärfe** arbeiten wie an einer echten Kamera. **Als PNG speichern** belichtet das Bild sauber nach, auf „Hoch“ in 4K-Breite.
- **Stift für Pfeile und Kreise:** Der Stift oben rechts schaltet das Zeichnen ein und aus, anfangs ist es aus. Ist es an, malt Ziehen auf dem Brett einen Pfeil und ein Rechtsklick einen Kreis, die Ansicht dreht sich dabei nicht mehr mit, und gezogen wird per Klick. Neben dem Stift wählst du die Farbe (Grün, Rot, Blau, Gelb) und die Art (durchgezogen, gestrichelt, gepunktet, pulsierend).
- **Uhren:** Die Zeiger der analogen Schachuhr sind kräftiger und besser zu lesen. Neu ist die Uhr **Skelett** mit offenem Zifferblatt: Darunter laufen Federhaus, Zahnräder und Unruh mit.
- **Tischflächen ohne Nähte:** Schiefer, Leder und schwarzer Marmor sind neu gemacht: Man sieht keine Kanten mehr, an denen sich das Muster wiederholt. Schiefer und Leder haben jetzt auch ein Relief, das im Licht zu sehen ist.
- **Besser lesbar:** Uhrzeit, Material und die Leiste unten heben sich jetzt auch auf hellen Tischen ab.
- **Quellen & Lizenzen:** Ein Link unten in den Einstellungen zeigt, woher Bilder, Klänge, Stimmen, Aufgaben und Programme stammen.

## Neu in 1.24

- **Ungedeckte Figuren:** Eine neue Spielhilfe legt einen orangen Schein unter deine Figuren, die der Gegner mit Gewinn schlagen könnte, weil sie ungedeckt oder nicht genug gedeckt sind. Gegen den Computer gilt sie für deine Figuren, zu zweit für die Seite am Zug. Bauern und König markiert sie nicht, und sie rechnet nur die Schlagfolge auf dem Feld durch: Fesselungen und Mattdrohungen sieht sie nicht. In neuen Partien ist sie an, unter **Neue Partie → Spielhilfen** lässt sie sich abschalten. Online bleibt sie aus, wie Tipps und Analyse.
- **Mehrere Vorauszüge:** Während der Gegner überlegt, kannst du jetzt mehrere Züge hintereinander vorausplanen, auch mit derselben Figur weiter. Jeder steht als gestrichelter roter Pfeil auf dem Brett. Sobald du am Zug bist, wird der erste gespielt, die übrigen folgen in deinen nächsten Zügen. Ist einer nicht erlaubt, wenn er an der Reihe ist, verfallen er und alle danach. Rechtsklick, Esc oder ein Klick daneben nehmen alle zurück. Unter **Einstellungen → Allgemein** lassen sich Vorauszüge ganz abschalten, ein kurzer Text dort erklärt, wie sie gehen. Der Hinweis zur ersten Partie nennt jetzt auch das Malen mit der rechten Maustaste.
- **PGN bequemer:** Zieh eine PGN-Datei einfach ins Fenster: Das Archiv öffnet sich und importiert ihre Partien, eine laufende Partie wartet so lange angehalten (mitten in einer Online-Partie geht das nicht). Im Archiv schreibt **Alle als PGN speichern …** alle Partien in eine PGN-Datei deiner Wahl, **Als PGN speichern …** nur die ausgewählten (Strg oder Umschalt + Klick).

## Neu in 1.23

- **Archiv als eigene Datei, mit Sicherung:** Deine Partien liegen jetzt in einer eigenen Datei (`%APPDATA%\Marble Chess\archive.json`) statt im begrenzten internen Speicher der App. Der konnte bei einem großen Archiv voll werden, und dann löschte das Spiel ohne Hinweis Partien, zuerst importierte, dann die ältesten eigenen. Beim ersten Start von 1.23 zieht das Archiv von selbst um. Bei jedem Start legt das Spiel eine Kopie daneben (`archive.previous.json`), eine Datei, die sich nicht mehr lesen lässt, wird beiseitegelegt statt überschrieben, und klappt das Speichern einmal nicht, etwa bei vollem Laufwerk, sagt das Spiel es sofort. Unter **Einstellungen → Allgemein → Sicherung** schreibt **Speichern …** alles in eine Datei deiner Wahl: Archiv, Einstellungen, Training, Repertoire und Lesefortschritt. **Laden …** holt eine Sicherung zurück, etwa auf einem neuen PC: Ihre Partien kommen zu deinem Archiv dazu, ohne dass eine verloren geht, Einstellungen und Fortschritt kommen aus der Sicherung.
- **Online wiederverbinden:** Reißt die Verbindung mitten in der Partie ab, halten die Uhren an, und beide Computer suchen sich mit dem Code der Partie von selbst wieder, bis zu zwei Minuten lang. Die Leiste zählt die Sekunden herunter. Danach gleichen sie die Züge ab: Ging der letzte Zug unterwegs verloren, wird er nachgeholt, und jede Uhr läuft mit der Zeit weiter, die der Computer ihres Spielers gezählt hat. Erst wenn das nicht klappt, kommt wie bisher die Frage nach **Sieg beanspruchen** oder **Ohne Ergebnis verlassen**. Wer die Partie selbst verlässt, wird nicht gesucht. Beide Spieler brauchen 1.23; trifft 1.23 auf eine ältere Version, meldet das Spiel die andere Version.
- **Pfeile und Kreise malen:** Mit gedrückter rechter Maustaste von einem Feld zum anderen ziehen malt einen Pfeil, ein Rechtsklick auf ein Feld einen Kreis, normal in Grün, mit Umschalt in Rot, mit Strg in Blau. Dasselbe noch einmal nimmt es wieder weg, in einer anderen Farbe färbt es um. Ein Linksklick aufs Brett oder der nächste Zug räumt alles ab. Das geht in der Partie, beim Zurückblättern und in der Analyse.

## Neu in 1.22

- **Vorauszüge (Premoves):** Gegen den Computer und online kannst du schon ziehen, während der Gegner noch überlegt: Figur anklicken und Zielfeld anklicken oder die Figur hinziehen. Rote Punkte zeigen, wohin sie dann ziehen könnte, der Vorauszug selbst steht rot auf dem Brett. Er wird gespielt, sobald der Gegner gezogen hat, ohne Wartezeit. Ist er dann nicht erlaubt, verfällt er einfach. Rechtsklick, Esc oder ein Klick auf ein anderes Feld nehmen ihn zurück. Ein Bauer, der so die letzte Reihe erreicht, wird zur Dame, der König auf den eigenen Turm rochiert. Eine Figur, die du während des gegnerischen Zugs aufnimmst, bleibt danach in der Hand.
- **Die Figur in der Hand:** Wer eine Figur aufnimmt oder zieht, sieht als Mauszeiger eine Hand, die genau diese Figur hält, in ihrer Farbe. Über einer Figur, die du nehmen kannst, öffnet sich die Hand wie bisher. Die Zeigersätze **Schach** und **3D** gibt es nicht mehr, zur Wahl stehen **Normal** und **System** (dort zeigt Windows seine eigene greifende Hand).
- **Online-Menü aufgeräumt:** Die Texte kommen ohne Gedankenstriche aus, in allen 10 Sprachen. Statt des langen Absatzes unten öffnet **Details zur Verbindung einblenden** eine Erklärung: wie der Code funktioniert, wie sich die beiden Computer über die Treffpunkte finden, wie die direkte Verbindung gesichert ist, was beim Umweg über die Treffpunkte passiert und was dein Gegner sieht.

## Neu in 1.21

- **Verbindungsprüfung beim Online-Spiel:** Unter **Online spielen** steht jetzt gleich, wie viele Treffpunkte erreichbar sind und wie schnell sie antworten, etwa „Treffpunkte: 14 von 14 erreichbar · Ping 66 ms“. Ist keiner erreichbar, prüft die App selbst, woran es liegt, und sagt es in einem Satz: kein Netzwerk, eine Firewall, falsches Datum oder falsche Uhrzeit, ein Sicherheitsprogramm oder Proxy, der verschlüsselte Verbindungen aufbricht, gesperrte WebSockets, ein Filter im Router oder Netz (Kindersicherung, Schule, Arbeit) oder ein DNS-Problem, jeweils mit dem, was hilft. **Details** zeigt den ausführlichen Bericht, **Bericht kopieren** legt ihn in die Zwischenablage, **Erneut prüfen** prüft noch einmal. Die Prüfung fragt nur die Treffpunkte und die Update-Adresse ab, die die App ohnehin benutzt.
- **Ping in der Partie:** Während einer Online-Partie zeigt die Leiste die Antwortzeit zum Gegner (grün unter 150 ms, gelb unter 400 ms, sonst rot), bei der Umleitung mit dem Zusatz „über die Treffpunkte“. Beim Warten auf den Gegner steht, mit wie vielen Treffpunkten das Spiel verbunden ist.
- **Mehr Treffpunkte, mehr Geduld:** 14 statt 8 Treffpunkte, alle vorher einzeln mit echten Verbindungen getestet. Wer einem Code beitritt, wartet bis zu 30 Sekunden auf den Gegner, statt früher aufzugeben. Beide Spieler brauchen Version 1.21; mit einer älteren Version meldet das Spiel „Dein Gegner hat eine andere Version“.
- **Dickere Bücher:** 21 neue Abschnitte in allen 10 Sprachen. *Die Schachregeln* erklären die dreifache Stellungswiederholung, die Fünfzig-Züge-Regel, tote Stellungen (mit Tabelle, wann ein Matt überhaupt möglich ist), Inkrement und Verzögerung, Armageddon und den Schiedsrichter, dazu ein neues Kapitel **Andere Arten zu spielen** mit Crazyhouse und Tandem, Dreischach, King of the Hill und Räuberschach. Die *Kleine Geschichte des Schachs* erzählt von den Verwandten des Schachs in Asien, von Klubs, Zeitschriften und Schachspalten, wie die Eröffnungen zu ihren Namen kamen, vom Weg von P-K4 zu e4 und von Schach und Wissenschaft. Die *Grundlagen* zeigen, wie man Angreifer und Verteidiger zählt (mit Diagramm), und sammeln Schachweisheiten. *Taktik und Strategie* hat Abschnitte über gefangene Steine (mit Diagramm) sowie offene und geschlossene Stellungen, die *Endspiel-Fibel* über das Abdrängen und zwei verbundene Freibauern gegen einen Turm. Auf Deutsch sind es 17 Seiten mehr: Regeln 34 statt 25, Geschichte 28 statt 26, Grundlagen 43 statt 41, Taktik 55 statt 52, Endspiel 47 statt 46.

## Neu in 1.20

- **Nahansicht in der Bibliothek:** Der Knopf **Nahansicht** in der Leiste des aufgeschlagenen Buchs ist zurück. Er holt die Seiten groß heran, **Tischansicht** geht zurück, das Mausrad wechselt ebenso. Wer über Inhalt oder Register in ein anderes Buch springt, bleibt in der Nahansicht.
- **Mehr Buchverweise in der Analyse:** Beim Nachspielen und in der Analyse steht neben der Eröffnung, auf welcher Seite des *Eröffnungslexikons* sie vorkommt (sonst die Seite ihrer Familie). Im Endspiel erkennt die Analyse 26 Arten, etwa Lucena- und Philidor-Stellung, Opposition, Quadratregel, ungleichfarbige Läufer oder Damenendspiele, und nennt die passende Seite der *Endspiel-Fibel*. Ein Klick schlägt das Buch dort auf.
- **Dickere Bücher:** 19 neue Abschnitte in allen 10 Sprachen. *Die Schachregeln* haben ein neues Kapitel über Turniere: Turnierformen, Feinwertung (Buchholz, Sonneborn-Berger), Mannschaftskämpfe, Elo-Zahl und Titel. Die *Endspiel-Fibel* hat ein Kapitel über Damenendspiele und Abschnitte zum geschützten Freibauern, zu gleichfarbigen Läufern, Springer gegen Bauern und zum Turm auf der siebten Reihe. *Taktik und Strategie* erklärt den stillen Zug, die Rettung durch Dauerschach oder Patt (mit einer Stellung zum Ausspielen), entgegengesetzte Rochaden, die schlechteste Figur und das Qualitätsopfer. Die *Kleine Geschichte des Schachs* erzählt von Wunderkindern, Blindschach und Schach in Kunst und Literatur, die *Grundlagen des Schachs* von Figuren im Team, vom richtigen Tauschen, von der Zeiteinteilung und den ersten Endspielen. Auf Deutsch sind es 20 Seiten mehr: Regeln 25 statt 19, Geschichte 26 statt 22, Endspiel 46 statt 42, Grundlagen 41 statt 38, Taktik 52 statt 49.

## Neu in 1.19

- **Gesamtregister:** Sein Inhaltsverzeichnis führt von A bis Z direkt zu jedem Buchstaben. Das Register ist deutlich gewachsen (auf Deutsch 19 statt 12 Seiten): Es nennt jeden Begriff auf allen Seiten, auf denen er in einem Buch vorkommt, nicht nur dort, wo er erklärt wird, und es enthält alle Eröffnungsfamilien aus dem Anhang des Lexikons, also die Haupteröffnungen ohne Varianten.
- **Register der Bücher:** Auch die Register der einzelnen Bücher führen einen Begriff jetzt auf allen Seiten auf, auf denen er steht (bis zu zehn); fett ist die Seite, die ihn erklärt. Im Eröffnungslexikon stehen alle 146 Eröffnungsfamilien des Anhangs im Register.
- **Inhaltsverzeichnisse:** Jeder Abschnitt hat eine eigene Zeile mit Seitenzahl, statt dass alle in einem Absatz hintereinanderstehen. Ein Kapitel bleibt mit seinen Abschnitten möglichst auf einer Seite, so stehen in *Taktik und Strategie* die beiden Teile geordnet untereinander.
- **Eröffnungstrainer:** Unter jeder Linie im Lexikon steht jetzt **Üben mit Weiß · Schwarz** statt „Lernen mit“. Ein Klick startet den Trainer sofort: Er zeigt die Züge deiner Seite auf dem Brett (**Spiele den markierten Zug**) und fragt sie danach ohne Hilfe ab (**Welcher Zug kommt jetzt?**); die Züge des Gegners macht das Buch. Die Linie kommt dabei in dein Repertoire (ein Häkchen im Lexikon zeigt es, ein Klick auf das Häkchen nimmt sie wieder heraus) und kehrt im Training wieder: nach einem Tag, nach drei Tagen, nach einer Woche und immer später, nach einem Fehler schon am nächsten Tag. **Zurück zum Buch** führt danach wieder zur selben Seite. Das Kapitel „Wie man eine Eröffnung lernt“ im Lexikon erklärt das ebenfalls. **Spielen mit** beginnt wie bisher eine Partie gegen den Computer mit dieser Eröffnung.
- **Neue unsterbliche Partien:** In der *Peruanischen Unsterblichen* (Canal – NN, Budapest 1934) opfert Weiß beide Türme und die Dame. Beim *Turmopfer von Belgrad* (Larsen – Spasski 1970) entscheidet 14…Th1!!. Bei *Kasparow gegen die Welt* (1999) stimmten über 50.000 Menschen im Internet über die Züge ab. Dort steht auch das Turmopfer-Meme von Levy Rozman (GothamChess): Er opferte im November 2025 auf Chess.com gegen über 225.000 Gegner tatsächlich einen Turm und gewann. Das Buch hat jetzt 23 Partien, alle mit **Auf dem Brett nachspielen**.
- **Behoben:** Nach dem Eröffnungstrainer meldete das Spiel fälschlich „Partie gespeichert“.

## Neu in 1.18

- **Online in jedem Netz:** Kommt keine direkte Verbindung zustande (Mobilfunk, strenge Router, Firmennetze), läuft die Partie nach zehn Sekunden von selbst über die Treffpunkte, also über dieselben öffentlichen Nostr-Relays, über die sich die beiden Computer finden. Jede Nachricht ist mit einem Schlüssel verschlüsselt, den nur diese Partie hat, sie ist nummeriert und wird bestätigt. Was unterwegs verloren geht, wird erneut geschickt. Die Relays sehen nur verschlüsselten Text. Züge brauchen auf diesem Weg etwas länger, und das Spiel sagt Bescheid, wenn es so verbunden ist.
- **Falsche Uhrzeit:** Geht die Uhr des Computers falsch, lehnen manche Treffpunkte seine Nachrichten ab. Das Spiel sagt das jetzt, statt nur „keine Partie gefunden“ zu melden. Abhilfe: in den Windows-Einstellungen Datum und Uhrzeit automatisch stellen. Die Treffpunkte filtern außerdem nicht mehr nach der Uhrzeit, eine leicht falsche Uhr stört also nicht mehr.
- **Chat:** In der Online-Partie öffnet die Sprechblase oben rechts den Chat. Schreib eine Nachricht (bis 200 Zeichen, Enter schickt, Esc schließt) oder klick eine Schnellnachricht wie **Viel Glück!** oder **Gut gespielt!**, die beim Gegner in seiner Sprache erscheint. Ist der Chat zu, zeigt eine rote Zahl neue Nachrichten an. **Stummschalten** blendet die Nachrichten des Gegners aus und bleibt gespeichert. Der Chat kennt nur Text, höchstens sechs Nachrichten in zehn Sekunden.
- **Material:** In jeder Partie steht unter der Uhr das Material auf dem Brett (Bauer 1, Springer und Läufer 3, Turm 5, Dame 9). Die Seite, die mehr hat, ist hervorgehoben.
- **Statistik und Bibliothek:** Im Arbeitszimmer steht die Kamera in der Übersicht näher am Tisch. In der Bibliothek ist der fehlerhafte Knopf **Nahansicht** aus der Leiste des aufgeschlagenen Buchs entfernt.
- **Versionen:** Beide Spieler brauchen 1.18. Trifft 1.18 auf 1.17, meldet das Spiel die andere Version.

## Neu in 1.17

- **Online spielen:** Im Hauptmenü unter **Online spielen** → **Partie erstellen** wählst du Farbe, Schachuhr und Startstellung und bekommst einen Code wie `K7F4-QX9P-M2W8-T3NH`. Den gibst du deinem Gegner weiter (**Code kopieren**), er tippt ihn bei sich unter **Online spielen** ein und klickt **Beitreten**. Ein Konto braucht ihr nicht. Unter **Dein Name** kannst du eintragen, was auf dem Partieformular deines Gegners steht.
- **In der Partie:** **Remis anbieten** und **Zurücknahme erbitten** gehen, nachdem du gezogen hast, und der Gegner muss zustimmen. Zieht er stattdessen, ist das Angebot erledigt. Solange nicht beide gezogen haben, steht **Partie abbrechen** bereit, danach **Aufgeben**. Nach der Partie gibt es eine **Revanche** mit getauschten Farben. Tipps und Live-Analyse sind online aus.
- **Verbindung weg:** Reißt die Verbindung mitten in der Partie ab, halten beide Uhren an, und du wählst **Sieg beanspruchen** oder **Ohne Ergebnis verlassen**. Wer das Fenster schließt oder die Partie über das Menü verlässt, gibt sie auf.
- **Archiv und Analyse:** Die Partie landet bei beiden im Archiv, mit dem Namen des Gegners auf dem Formular. Sie lässt sich danach analysieren, kommt ins Training und zählt in der Statistik zu den Partien gegen Menschen.
- **Sicherheit:** Jeder Code ist zufällig und gilt nur für eine Partie. Die beiden Computer finden sich über öffentliche Nostr-Relays, verschlüsselt mit dem Code: Ohne ihn kann dort niemand die Partie finden, mitlesen oder sich dazwischenschalten. Danach spielen sie direkt und verschlüsselt miteinander, ohne eigenen Server. Jeder Computer prüft jeden Zug selbst nach den Regeln und misst die Zeit selbst. Eine ungültige oder verfälschte Nachricht beendet die Verbindung, und was vom Gegner kommt, wird nur als Text angezeigt. Die App lädt außerdem nur noch ihre eigenen Dateien, verbindet sich nur mit diesen Relays und der Update-Prüfung, öffnet keine Webseiten und bekommt keinen Zugriff auf Kamera, Mikrofon oder Standort.
- **Grenzen:** Wie bei jeder direkten Verbindung sieht dein Gegner deine IP-Adresse. In manchen Firmen- oder Mobilfunknetzen kommt die direkte Verbindung nicht zustande, das Spiel sagt dann Bescheid. Ob jemand nebenher auf einem zweiten Gerät eine Engine fragt, kann kein Programm erkennen. Fragt die Windows-Firewall beim ersten Online-Spiel nach, wähle **Zugriff zulassen**.

## Neu in 1.16

- **Arbeitszimmer ohne Drehen:** Die Ansicht im Arbeitszimmer dreht sich nicht mehr von selbst und lässt sich nicht mehr verziehen. Das passierte, wenn man schnell aus dem Hauptmenü oder der Bibliothek hineinging. Die Nahansicht ist entfernt.
- **Kalender ganz sichtbar:** Ist ein Tag gewählt, tritt die Kamera so weit zurück, dass Kalender und Tagesnotiz ganz zu sehen sind. Bei vielen Partien an einem Tag zeigt die Notiz sechs, die übrigen erreichst du mit dem Mausrad.
- **Trainingsblätter im Archiv:** Neben dem PGN-Kasten steht im Archiv ein grüner Ordner **Training** mit der Zahl der Blätter im Schrank. Er öffnet den Schrank. **Archiv** führt zurück, **Zurück zu den offenen Blättern** zum Ordner.
- **Lampe auf dem Tisch:** Unter **Einstellungen → Brett & Tisch → Anordnung → Einrichten …** lässt sich jetzt eine Lampe aufstellen, dieselbe wie im Arbeitszimmer. Ein Klick auf die Lampe schaltet sie an und aus, in der Partie wie beim Einrichten, ebenso der Schalter **Licht an** in der Leiste. Ziehen verschiebt sie, das Mausrad dreht sie.
- **Neue Mauszeiger:** Zur Wahl stehen **Normal**, **Schach**, **3D** und **System**. **Schach** zeichnet jeden Zeiger um eine Figur, die du in der Liste daneben wählst (König bis Bauer). **3D** nimmt dieselbe Figur aus deinem Figurensatz, in Form und Material. Jeder Satz hat jetzt alle Zeigerarten: Pfeil, Anklicken, Greifen, Ziehen, Lupe, Textfeld, „nicht möglich“ über gesperrten Knöpfen und Warten (eine Schachuhr) beim Laden.
- **Neue Materialien:** Figuren aus **Gold** (gegen Schwarzchrom) und **Jade**, Bretter aus **grünem Marmor** und **Carbon** mit gebürstetem Aluminium, Tische aus **Kirschholz**, **schwarzem Marmor** und **Leder**.
- **Aufgeräumt:** Ungenutzter Code und ein ungenutzter Text sind entfernt.

## Neu in 1.15

- **Arbeitszimmer wieder klickbar:** Kreuztabelle, Monatszeugnis und Wandkalender lassen sich wieder anklicken und ansehen. Das Papier darauf hatte die Klicks geschluckt. Die Urkunde im Rahmen öffnet beim ersten Klick nicht mehr gleich das Buch.
- **Urkunde im Rahmen wählbar:** Nimm den Rahmen an der Wand in die Hand und hänge mit ‹ › oder den Pfeiltasten eine andere deiner Urkunden auf. Die Wahl bleibt gespeichert und hängt auch neben dem Brett.
- **Elf neue Urkunden:** Sieg in höchstens 20 Zügen, ein brillanter Zug (!!), sieben Tage in Folge gespielt, Sieg in Schach960, Wertung 1500 und 1800, 95 % Genauigkeit, zehn Siege in Folge, Sieg gegen 2200 und 2600 sowie 250 Partien. Das Album fasst jetzt 30 Urkunden, vier in einer Reihe.
- **Waage ohne Nahansicht:** Die Waage zeigt sich ganz, eine Nahansicht gibt es für sie nicht mehr.
- **Schrank im Training:** Ein Blatt, dessen sechs Aufgaben du alle allein gelöst hast, kommt von selbst in den Schrank und trägt dort den Stempel „Erledigt“. Mit **Blatt in den Schrank legen** legst du auch ein anderes Blatt weg („Abgelegt“), mit **Wieder herausnehmen** holst du es zurück. Im Schrank lassen sich alle Aufgaben weiter üben. Unten auf dem Blatt springt eine Liste direkt zu jedem Blatt und zeigt, wie viel darauf gelöst ist. Der Knopf **Zurück** heißt jetzt **Hauptmenü**.
- **Partie abbrechen:** Solange du noch nicht gezogen hast, steht statt **Aufgeben** der Knopf **Partie abbrechen**. Bei zwei Spielern gilt das, solange nicht beide gezogen haben. Die Partie wird gelöscht und zählt nicht.
- **Mauszeiger wählbar:** In den Einstellungen unter **Mauszeiger** wählst du **Normal** (der bisherige Pfeil), **Schach** (ein Springer, rot über allem Anklickbaren) oder **System** (der Zeiger von Windows).
- **Kleinere Fehler behoben:** F11 setzt jetzt auch den Haken bei **Vollbild** in den Einstellungen. Der graue Balken unten im Hauptmenü beim Überfahren der Knöpfe ist weg. Eine neue Schach960-Partie aus dem Esc-Menü zeigt ihre Aufstellung wieder auf dem großen Brett. Blätter mit Buch-Quiz zeigen ihre Datumszeile richtig. Das Eröffnungslexikon steht im Regal schmaler.

## Neu in 1.14

- **Alle Bücher in allen Sprachen:** Die Schachregeln, Grundlagen des Schachs, Taktik und Strategie, die Endspiel-Fibel, das Eröffnungslexikon, die Unsterblichen Partien, die Kleine Geschichte des Schachs und das Gesamtregister gibt es jetzt auch auf Französisch, Spanisch, Italienisch, Portugiesisch, Polnisch, Türkisch, Russisch und Niederländisch, nicht mehr nur auf Deutsch und Englisch. Die Züge stehen mit den Figurenbuchstaben der jeweiligen Sprache (auf Russisch etwa Кр für den König, auf Französisch D für die Dame) und lassen sich wie gewohnt aufs Brett stellen und nachspielen. Register, Querverweise und die Buchverweise des Coaches in der Analyse sind mitübersetzt. Die Eröffnungsnamen im Anhang des Lexikons bleiben englisch. Geladen werden nur die Bücher der eingestellten Sprache.
- **Ladebildschirm:** Beim Start zeigt das Spiel einen Ladebildschirm, bis der Tisch bereit ist. Wenn ein Buch gesetzt wird oder die Sprache wechselt, steht unten rechts ein kleiner Hinweis „Lädt …“.

## Neu in 1.13

- **Eröffnungstrainer:** Im Eröffnungslexikon steht unter jeder Eröffnung **Lernen mit Weiß · Schwarz**. So stellst du dein Repertoire zusammen, zum Beispiel Italienisch mit Weiß und Caro-Kann mit Schwarz. Im **Training** fragt der Eröffnungstrainer die Züge ab, das Buch spielt die Gegenseite. Eine neue Linie wird zuerst gezeigt, mit markierten Zügen. Ein falscher Zug geht zurück aufs Feld, und das Spiel zeigt den richtigen. Wie beim Training mit Wiedervorlage kommt eine fehlerfreie Linie immer später wieder dran (nach 1, 3, 7, 14, 30 und 60 Tagen), eine mit Fehler oder Hinweis schon am nächsten Tag.
- **Analyse mit Buchverweis:** Bei Fehlern nennt der Coach das Motiv und die Buchseite, die es erklärt, etwa „Gabel auf f7 übersehen → Taktik und Strategie, S. 6“ oder „Dame auf c3 eingestellt → Grundlagen des Schachs, S. 34“. Erkannt werden übersehene und zugelassene Matts und Gabeln, hängen gelassene Figuren und nicht geschlagene freie Figuren. Ein Klick schlägt das Buch auf dieser Seite auf.
- **Computer mit Charakter:** Unter **Spielstil** gibt es neben **Ausgewogen** den **Angreifer**, der seine Figuren gegen deinen König zieht, den **Verteidiger**, der seinen König dicht hält, und den **Endspieler**, der gern abtauscht und Freibauern schiebt. Dazu kommen zwei Expertenstufen, **2400** und **2600**, die länger nachdenken. Mit Uhr denkt der Computer höchstens ein Dreißigstel seiner Restzeit, so verliert er nicht auf Zeit.
- **Spielerpass:** Das Elo-Diagramm hat jetzt eine Datumsachse und eine Elo-Achse. Über dem Diagramm wählst du den Zeitraum (30 Tage, 3 Monate, 1 Jahr, alles), daneben stehen die Zahl der Partien und die Veränderung in diesem Zeitraum.
- **Arbeitszimmer:** Kreuztabelle, Kalender und Zeugnis lassen sich jetzt auch mit dem Touchpad heranzoomen (Zwei-Finger-Geste). Die verbuggte Nahansicht der Hefte (Spielerpass, Eröffnungsheft, Urkundenmappe) ist weg.

## Neu in 1.12

- **Zurück zum Buch:** Eine Stellung, die du aus einem Buch gegen den Computer ausspielst, und eine Eröffnung, die du aus dem Lexikon spielst, führen jederzeit zurück zur Seite, von der sie kamen: im Pausenmenü während der Partie, nach Sieg, Niederlage oder Remis und nach der Analyse.
- **Jedes Diagramm aufs Brett:** Ein Klick auf ein Diagramm in den Büchern stellt die Stellung auf das 3D-Brett, mit Analyse und den Zügen dorthin. Schließen führt zurück zur Seite.
- **Eröffnungslexikon:** Ein Klick auf eine Variante im Anhang zeigt ihr Diagramm, **Auf dem Brett ansehen** spielt die Züge auf dem Brett nach.
- **Weiterlesen** im Hauptmenü öffnet das zuletzt gelesene Buch am Lesebändchen.
- **Suchen in der Bibliothek:** Unter dem Regal durchsucht **Suchen** alle Bücher. Jeder Treffer zeigt Buch, Kapitel, Seite und die Textstelle. Ein Klick schlägt die Seite auf und markiert das Wort.
- **Zeugnis mit Schachnoten:** statt Schulnoten !! brillant, ! stark, !? gut, ?! wackelig, ? schwach und ?? Patzer. Ein Pfeil zeigt, ob ein Fach besser oder schwächer ist als im Zeugnis davor.
- **Arbeitszimmer:** Kalender, Kreuztabelle, Urkunden und alle anderen Dinge lassen sich mit dem Mausrad oder **Nahansicht** heranholen und mit gedrückter Maustaste verschieben. Esc oder **Ganz zeigen** geht zurück. Der Spielerpass liegt nicht mehr unter der Urkundenmappe, und das Zimmer läuft deutlich flüssiger (ein Drittel der Zeichenaufrufe, Schatten nur noch neu berechnet, wenn sich etwas bewegt).
- **Update-Hinweis:** Beim Start schaut das Spiel nach, ob es auf GitHub eine neuere Version gibt, und zeigt sie im Hauptmenü mit Link zum Download. Abschalten lässt sich das in den Einstellungen unter **Nach Updates suchen**.

## Neu in 1.11

- **Statistik als Arbeitszimmer in 3D**, gegenüber der Bibliothek. In einer Schrankwand aus Nussbaum stehen die Pokale (ein goldener für jede besiegte Stufe, Schach960 auf einem eigenen Brett), die neueste Urkunde im Goldrahmen, der Kalender und die Waage Weiß gegen Schwarz. Auf dem Schreibtisch davor liegen unter einer Bankerlampe Spielerpass, Kreuztabelle, Zeugnis, Eröffnungsheft und Urkundenmappe. Ein Klick nimmt ein Ding vom Tisch und legt es zum Lesen vor den Stuhl, zu den Dingen an der Wand geht die Kamera hin.
- **Taktik und Strategie** ist mehr als doppelt so dick: mehr Mattbilder und Kombinationen, Bauernstrukturen, Figurenspiel und Pläne, neue Quizaufgaben und Beispiele bis auf Meisterniveau.
- **Endspiel-Fibel** stark erweitert, unter anderem um Leichtfigurenendspiele, Dame gegen Turm, Festungen und berühmte Studien.
- **Eröffnungslexikon** mit eigenen Kapiteln für offene, halboffene und geschlossene Spiele, indische Verteidigungen und Flankeneröffnungen: 60 Eröffnungen mit Hauptvariante, Plänen und Diagrammen. Im Anhang zeigt jede der 146 Eröffnungsfamilien ihr Diagramm, darunter stehen alle 2920 Varianten mit sämtlichen Zügen.
- **Unsterbliche Partien:** jetzt zwanzig, neu sind Rotlewi–Rubinstein, Lewizki–Marshall, Sämisch–Nimzowitsch, Botwinnik–Capablanca, Polugajewski–Nesmetdinow, Tal–Smyslow, Byrne–Fischer, Fischer–Spasski 1972, Karpow–Kasparow 1985 und Short–Timman.
- **Kleine Geschichte des Schachs** ausführlicher: vom arabischen Schach über die Kaffeehäuser und den Schachtürken bis zu allen Weltmeistern, dazu Frauen im Schach mit allen Weltmeisterinnen, Mensch gegen Maschine, Fern- und Problemschach.
- **Regelheft** mit allen Remisregeln, Bedenkzeiten mit Inkrement, Turnierregeln und einem Kapitel Schach960. Die **Grundlagen** haben ein neues Kapitel „Gut spielen lernen“.
- Im Regal sind die Bücher so dick wie ihr Inhalt.

## Neu in 1.10

- **Bibliothek** statt Schachbuch: ein Bücherregal in 3D mit acht Büchern, Rücken in verschiedenen Farben und Höhen. Ein Klick zieht ein Buch heraus und legt es aufgeschlagen auf den Lesetisch. Mausrad oder **Nahansicht** holt die Seiten zum Lesen heran, **Zurück ins Regal** stellt es wieder hin. Jedes Buch hat ein Lesebändchen, das sich die Seite merkt. Die Bibliothek öffnet sich aus dem Hauptmenü, dem Pausenmenü und über das Buch auf dem Tisch.
- Die Bücher: Regelheft, Grundlagen, Taktik und Strategie, Endspiel-Fibel, Eröffnungslexikon, Unsterbliche Partien, Kleine Geschichte des Schachs und ein Gesamtregister.
- Endspiel-Fibel: Grundmatts, Opposition, Quadratregel, Lucena und Philidor. Bei sechs Stellungen steht **Gegen den Computer ausspielen**: Die Stellung kommt gegen die stärkste Stufe aufs Brett. Solche Übungspartien zählen nicht für Wertung und Pokale.
- Eröffnungslexikon: Unter jeder Eröffnung mit Zügen stehen deine eigenen Zahlen („Deine Partien: 12 · 58 %“), und **Spielen mit Weiß · Schwarz** startet eine Partie mit diesen Zügen.
- Unsterbliche Partien: zehn kommentierte Klassiker von Anderssen bis Kasparow. **Auf dem Brett nachspielen** öffnet sie mit Analyse, Esc führt zurück zur Buchseite.
- Kleines Quiz am Ende einiger Kapitel: **Lösen** stellt die Aufgabe aufs Brett, und sie wandert ins Training.
- Urkunden fürs Lesen: Wer jede Doppelseite eines Buches aufgeschlagen hat, bekommt eine Urkunde wie „Grundlagen des Schachs“ gelesen. Ein Klick auf sie schlägt das Buch auf.
- Gesamtregister: alle Stichwörter aller Bücher mit Querverweisen („gefesselte Figur, siehe Fesselung“). Ein Klick auf eine Seitenzahl holt das Buch aus dem Regal und schlägt es dort auf. Auch die Register der einzelnen Bücher haben jetzt Verweise.

## Neu in 1.9

- Die Statistik ist jetzt ein Arbeitszimmer. An der Wand hängen das Pokalregal, die neueste Urkunde im Goldrahmen und der Wandkalender. Auf dem Schreibtisch liegen Spielerpass, Kreuztabelle auf dem Klemmbrett, Monatszeugnis und Eröffnungsheft, daneben stehen Waage und Bankerlampe. Ein Klick nimmt etwas in die Hand und zeigt es groß, **Zurücklegen** oder Esc legt es wieder hin.
- Wandkalender: Ein Klick auf einen Tag mit Aufklebern listet die Partien dieses Tages, ein Klick auf eine Partie spielt sie nach.
- Schach960 hat ein eigenes Pokalregal.
- Training: Mit Hilfe gelöste Aufgaben sind nach drei Tagen wieder fällig. Sie tragen ein rotes „nochmal!“ und kommen bei **Nächste offene Aufgabe** wieder dran. Wer sie dann allein löst, bekommt den roten Haken.
- Die neueste Urkunde kann im Goldrahmen auf dem Tisch stehen, wie Buch und Kaffeetasse (Einstellungen → Brett & Tisch → Einrichten …).
- Alle neuen Texte aus 1.8 und 1.9 gibt es jetzt in allen 10 Sprachen.
- Strg + Z im Pausenmenü zieht die Pausenzeit nicht mehr von der Uhr ab.

## Neu in 1.8

- Partieformular aufgeräumt: Der Stift vergleicht mit dem, was wirklich auf dem Papier steht. Züge, Durchstreichungen und die Eröffnung gehen nicht mehr verloren, wenn schnell hintereinander gezogen oder zurückgenommen wird.
- In ein Feld passen nur so viele durchgestrichene Züge, wie Platz ist. Ist ein Feld voll, wird das Blatt zerknüllt und sauber neu geschrieben. Ältere, überfüllte Formulare zeigen nur noch die neuesten Streichungen.
- Der Ergebnisstempel kommt auf die letzte Seite unter den letzten Zug statt über die Züge.
- Zurücknehmen gibt keine Bedenkzeit mehr zurück: Beide Uhren behalten ihre Zeit.
- Beim Zurückblättern in der Partie (← →) markiert das Formular den Zug, der gerade auf dem Brett steht.
- Analyse: Die Karte zum Zug hat eine feste Höhe. Graph und Zugliste springen nicht mehr.
- Training: **Lösung** beendet die Aufgabe, sie zählt als „mit Hilfe gelöst“ (grauer Haken, Stempel „Mit Hilfe“) und es geht mit **Nächste Aufgabe** weiter. Selbst gelöste Aufgaben behalten den roten Haken.
- Neue Statistik als Schreibtisch: Spielerpass mit Wertungskurve auf Millimeterpapier und Stempeln für Bestmarken, Kreuztabelle nach Spielstärke, Pokalregal mit Sternen für beide Farben, Wandkalender mit Aufklebern, Eröffnungsheft mit Strichlisten, Monatszeugnis mit Noten und Bemerkung vom Trainer, Balkenwaage Weiß gegen Schwarz und Urkunden für Meilensteine.

## Neu in 1.7

- Training auf einem eigenen Blatt: Öffnest du eine Aufgabe, liegt auf dem Klemmbrett ein Trainingsblatt mit der Ausgangsstellung. Darunter notiert der Stift jeden Versuch, zurückgenommene Züge werden durchgestrichen (mit dem Bleistift wegradiert). Ist die Aufgabe gelöst, kommt ein Stempel drauf. Ist das Blatt voll, wird es zerknüllt und ein neues kommt.
- Im Arbeitsblatt wird sichtbar geblättert: Pfeile unten auf dem Blatt, und das nächste Blatt schaut rechts hervor und lässt sich anklicken.
- Analyse: Der gespielte Zug trägt sein Bewertungszeichen direkt auf dem Brett. Pfeile zeigen den besseren Zug (grün) und den nächsten Zug (blau), jeweils durchgezogen, gestrichelt, gepunktet, pulsierend oder aus (Einstellungen, Reiter Allgemein, oder per Klick auf das Pfeilsymbol in der Analyse).
- Solange die Engine die Partie durchrechnet, zeigt der Bericht einen Fortschrittsring statt halbfertiger Werte.
- Die Pfeile an der Zugliste gehen genau einen Zug vor oder zurück.
- Wer mehrere Züge vor oder zurück springt oder einen Zug zurücknimmt, sieht alle Züge dazwischen als Animation.
- Zurückgenommene Züge bleiben auf dem Partieformular durchgestrichen stehen (mit dem Bleistift wegradiert).
- Die Eröffnung schreibt der Stift jetzt aufs Partieformular.
- Die geschätzte Spielstärke ist neu geeicht: Genauigkeit und Elo sind an Partien der Computerstufen gegeneinander abgeglichen und fallen deutlich vorsichtiger aus. Bei sehr kurzen Partien gibt es keine Schätzung.
- Archiv: Neben einzelnen Blättern lassen sich ganze Tagesmappen, Monatsschubladen und der Schrank eines Jahres in den Papierkorb ziehen. Im Papierkorb liegen die Partien in ihren Tagesmappen, ohne Monate und Jahre. Eine Suche nach Name, Eröffnung oder Datum filtert die offene Schublade.
- Alle Texte kommen ohne Gedankenstriche aus.

## Neu in 1.6

- Zugbewertung in zehn Stufen, jede mit eigener Farbe und eigenem Zeichen: Brillant (ein Opfer, das aufgeht), Großartig (bestraft einen Fehler sofort), Bester Zug, Exzellent, Gut, Theoriezug, Ungenauigkeit, Verpasst (lässt einen Fehler des Gegners ungestraft), Fehler und Patzer.
- Spielbericht nach der Partie: Genauigkeit und geschätzte Spielstärke (Elo) beider Seiten, wie oft jede Stufe vorkam, und Noten für Eröffnung, Mittelspiel, Endspiel, Taktik und Strategie. Über den Reiter **Züge** geht es durch die Partie.
- Übersichtlichere Analyse während der Partie: Bewertung, Kommentar zum letzten Zug, Graph und Zugliste mit Pfeilen zum vorigen und nächsten Fehler.
- Die Spielstärke des Computers wird als Elo gewählt (400 bis 2200) statt als Stufe 1 bis 10.
- Spielhilfen gehören jetzt zur Partie: Im Dialog **Neue Partie** stehen die Reiter **Partie**, **Schachuhr** und **Spielhilfen**. Dort lassen sich mögliche Züge, letzter Zug, Zurücknehmen, Tipps und die Analyse während der Partie für dieses Spiel ein- und ausschalten. Die Wahl gilt auch für die nächste Partie.
- Training als Arbeitsblatt: sechs Aufgaben pro Blatt als Diagramme, mit Zugrecht (●), Schwierigkeit (Sterne) und der Bewertung nach dem besten Zug (+−, ±, =, ∓, −+). Ein Klick auf ein Diagramm spielt die Aufgabe auf dem Brett. Gelöste Aufgaben bekommen einen roten Haken.
- Glasfiguren wirken einheitlicher: Weiß ist klares Kristallglas, Schwarz Rauchglas.
- Das Brett blendet aus flachem Blickwinkel nicht mehr so stark.
- Das Buch klingt beim Hinlegen wie ein Buch.

## Neu in 1.5

- Das Schachbuch „Vom Spiel der Könige“: Gangarten der Figuren, Notation, Grundregeln, Eröffnungen, Strategie, Taktik und Schachgeschichte von den Anfängen bis heute, mit Diagrammen. Vorne ein Inhaltsverzeichnis zum Anklicken, ein Lesebändchen führt jederzeit dorthin zurück. Im Anhang stehen alle 146 Eröffnungsfamilien und ein Register. Es öffnet sich über **Schachbuch** im Menü oder per Klick auf das Buch, das sich auf den Tisch legen lässt (Einstellungen → Brett & Tisch → **Einrichten …**). Das Buch gibt es auf Deutsch und Englisch. In den anderen Sprachen erscheint die englische Ausgabe.
- Training: Aufgaben aus den eigenen Fehlern und Patzern in analysierten Partien. Gesucht ist ein besserer Zug als der gespielte. Gelöste Aufgaben merkt sich das Spiel.
- Statistik: Siege, Remis und Niederlagen pro Stufe und Farbe, die häufigsten Eröffnungen und die Genauigkeit über die Zeit.
- PGN-Import: Im Archiv auf **PGN importieren** klicken. Fremde Partien liegen in einer eigenen Box, getrennt von den eigenen. Sie lassen sich nachspielen und analysieren.
- Eröffnungsnamen mit ECO-Code auf dem Partieformular, im Archiv und in der Analyse (Namen auf Englisch).
- Einstellungen in drei Reitern: **Allgemein** (Sprache, Lautstärke, Vollbild, Grafik), **Spielhilfen** (mögliche Züge, letzter Zug, Zurücknehmen, Tipps) und **Brett & Tisch** (Figuren, Brett, Tisch, Uhr, Stift).
- Klänge je nach Material: Marmor, Holz, Metall, Glas und Kunststoff klingen verschieden. Der Stift kratzt beim Schreiben, die analoge Uhr tickt. Beides lässt sich abschalten.
- Schachuhr analog oder digital. Zum Schreiben gibt es Bleistift, Kugelschreiber, Füller oder Feder mit Tintenfass. Ohne Stift erscheint der Zug einfach auf dem Formular.
- Glasfiguren: Weiß aus mattiertem, Schwarz aus rauchig durchscheinendem Glas. Neu ist der Figurenstil **Modern**.
- Brett und Tisch sind getrennt wählbar. Den Tisch gibt es aus Nussbaum, Eiche, grünem Filz, Turniertuch oder Schiefer.
- Neue Grafikstufe **Ultra**.
- **Letzten Zug markieren** lässt sich ausschalten. Dann zeigt nur die Bewegung, was gezogen wurde, wie am echten Brett.
- Die Analyse während der Partie bewegt sich jetzt weich statt ruckartig.

## Neu in 1.4

- Schach960: In der Spielauswahl unter **Ausgangsstellung** wählen. Jede Partie bekommt eine neu gemischte Grundreihe, eine bestimmte Stellung (0 bis 959) lässt sich eintippen. Zum Rochieren den König auf sein Zielfeld ziehen. Ist das Feld nicht eindeutig, liegt die Markierung auf dem eigenen Turm.
- Eigene Stellung: Im Stellungseditor Figuren aus der Palette setzen, über Felder streichen, mit Rechtsklick leeren oder eine FEN einfügen. Der Editor sagt, warum eine Stellung nicht spielbar ist. Das 3D-Brett im Hintergrund zeigt die gewählte Ausgangsstellung.
- Klarere Analyse: Die Bewertung steht auch in Worten da („Weiß steht etwas besser“). Eine Karte erklärt jeden Zug, zeigt die Gewinnchancen vorher und nachher und nennt den besseren Zug (grüner Pfeil). Mit **Nochmal versuchen** suchst du den besseren Zug selbst. Eigene Züge auf dem Brett werden zur Variante und gleich bewertet. **Voriger Fehler** und **Nächster Fehler** springen direkt dorthin.
- Analyse während der Partie: Taste **A** oder das Kurvensymbol oben rechts. Den besten Zug zeigt sie nur, wenn **Tipps erlauben** eingeschaltet ist.
- Ein Stift schreibt jeden Zug auf das Partieformular und legt sich danach wieder an die Klammer.
- Tisch einrichten (Einstellungen → Tisch → **Einrichten …**): Uhr und Formular verschieben und mit dem Mausrad drehen, dazu Kaffeetasse und Bücher.
- Schönerer Papierkorb: Weggeworfene Partien fliegen zerknüllt hinein, der Korb füllt sich sichtbar.
- Behoben: Aus manchen Blickwinkeln erschien ein greller Lichtfleck.

## Neu in 1.3

- Partieanalyse wie auf chess.com oder lichess: Nach der Partie oder im Archiv auf **Analysieren** klicken. Die Engine bewertet jede Stellung und zeigt die Genauigkeit beider Seiten, Patzer (??), Fehler (?) und Ungenauigkeiten (?!), einen Bewertungsgraphen zum Anklicken, den besseren Zug und ihren Vorschlag als blauen Pfeil auf dem Brett. Das Ergebnis wird mit der Partie gespeichert.
- Zurückblättern während der Partie: ← und → zeigen frühere Stellungen, Pos1 den Anfang. →, Ende, Esc oder ein Klick aufs Brett führen zurück zur Partie.
- Neues Archiv: ein Aktenschrank pro Jahr mit einer Schublade pro Monat. Die Partien liegen nach Tagen in Mappen auf dem Schreibtisch. Mehrere Partien wählst du mit Strg oder Umschalt, Strg+A oder den Pfeiltasten aus, Bild ↑ und Bild ↓ wechseln den Monat.
- Echter Papierkorb: Partien hineinziehen oder Entf drücken. Aus dem Papierkorb lassen sie sich zurücklegen oder endgültig löschen.
- Designs: Figuren aus Marmor, Holz, Metall, Glas oder Kunststoff, Bretter aus Marmor, Holz, Glas oder im Turnierlook. Tisch und Uhr passen sich an (Einstellungen).
- Neue Klänge: Aufnahmen echter Holzfiguren statt synthetischer Töne.
- Behoben: Das Partieformular lässt sich während der Partie wieder umblättern.

## Neu in 1.2

- Partieformular lesen: Die Kamera fliegt zum Klemmbrett, die Blätter biegen sich beim Umblättern über die Klammer (Klick, Mausrad, Pfeiltasten). Volle Seiten werden während der Partie umgeschlagen.
- Das Archiv ist ein Karteikasten aus Holz: Jede Partie ist eine Mappe mit Reiter, Monate haben Trennkarten. Beim Durchblättern wird das Formular mit dem angeklammerten Stellungsfoto herausgezogen.
- Schachuhr: Bullet, Blitz, Schnell, Klassisch und eigene Bedenkzeit mit Zeitbonus pro Zug.
- Eigene Mauszeiger.
- Esc beendet das Vollbild nicht mehr, F11 schaltet es um. Die App startet so, wie sie beendet wurde.
- Elfenbeinfarbene weiße Figuren, Holztisch, wärmeres Licht und auf „Hoch“ ein leichtes Leuchten.

## Neu in 1.1

- Neues Figurenset und Brett mit echten Marmortexturen, Studiolicht, mehr Kontrast, auch aus der Sicht von Schwarz.
- Partieformular liegt flach neben dem Brett. Ein Klick darauf öffnet es groß, mit Blättern.
- Die Schachuhr steht parallel zum Brett und ist von beiden Seiten lesbar.
- Neue Menüs im Stil eines Druckerzeugnisses.
- Das Archiv ist ein Stapel echter Partieformulare mit Stellungsfoto. Partien lassen sich markieren, filtern, nachspielen und fortsetzen.
- Die Bauernumwandlung zeigt 3D-Figuren über dem Bauern.
- Der mattgesetzte König kippt um und bleibt auf dem Brett.

## Entwicklung

```bash
npm install
npm run dev     # im Browser unter http://localhost:5173
npm test        # Regeln (perft), KI und Analyse testen
npm run app     # als Desktop-App starten
npm run dist    # Windows-exe nach release/ bauen
```

Jeder Push baut über GitHub Actions eine neue exe und veröffentlicht sie als Release.

## Quellen

- Figuren und Brett: „Chess Set“ von Riley Queen, [Poly Haven](https://polyhaven.com/a/chess_set), CC0.
- Licht: „Monochrome Studio 02“, [Poly Haven](https://polyhaven.com/a/monochrome_studio_02), CC0.
- Tischholz: „Wood Table 001“ von Dimitrios Savva und Rico Cilliers, [Poly Haven](https://polyhaven.com/a/wood_table_001), CC0.
- Räume: „Fireplace“ und „Pond“ von Greg Zaal, „Warm Restaurant Night“ von Greg Zaal und Jarod Guest, [Poly Haven](https://polyhaven.com/hdris), CC0, gedreht und abgedunkelt.
- Taktikaufgaben: Auswahl aus der [Lichess-Aufgabendatenbank](https://database.lichess.org/#puzzles), CC0.
- Stimmen: am Computer erzeugt mit [VoxCPM2](https://huggingface.co/openbmb/VoxCPM2) von OpenBMB, Lizenz Apache 2.0. Es sind erfundene Stimmen, keine Aufnahmen von Menschen.
- Analyse: [Stockfish 19](https://github.com/nmrugg/stockfish.js), GPL 3, siehe unten.
- Klänge: Aufnahmen von [freesound.org](https://freesound.org), CC0, gekürzt und normalisiert. Die einzelnen Quellen stehen in `public/CREDITS.txt`.
- Schriften Cormorant Garamond, Jost und Caveat: SIL Open Font License 1.1, siehe `public/CREDITS.txt`.

## Lizenz

Marble Chess: alle Rechte vorbehalten.

Die Analyse erledigt Stockfish, freie Software unter der GNU General Public License, Version 3. Marble Chess liefert es unverändert als eigenes Programm mit (`public/stockfish`) und tauscht mit ihm nur Text im UCI-Protokoll aus, wie andere Schachoberflächen auch. Für diesen Ordner gilt die GPL: Du darfst die Dateien nach ihren Regeln nutzen, ändern und weitergeben. Der Lizenztext liegt in `public/stockfish/Copying.txt`, der Quelltext genau dieser Fassung steht unter [github.com/nmrugg/stockfish.js](https://github.com/nmrugg/stockfish.js/releases/tag/v19.0.2) (Release v19.0.2).
