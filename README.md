# Marble Chess

3D-Schach im Hochglanz-Marmor-Look für Windows: gegen den Computer (10 Stufen) oder zu zweit an einem PC, mit Schachuhr, Partieformular, Archiv und 10 Sprachen.

## Herunterladen und spielen

1. Rechts auf dieser Seite auf **Releases** klicken (oder oben im Tab „Releases“).
2. Beim obersten Release unter **Assets** die Datei `MarbleChess-…-portable.exe` herunterladen (aktuell `MarbleChess-1.2.0-portable.exe`).
3. Die Datei doppelklicken, eine Installation ist nicht nötig.
4. Falls Windows „Der Computer wurde durch Windows geschützt“ meldet: **Weitere Informationen** → **Trotzdem ausführen**. Die Warnung kommt, weil die Datei nicht kostenpflichtig signiert ist.

Einstellungen und gespeicherte Partien liegen unter `%APPDATA%\Marble Chess`.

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
npm test        # Regeln (perft) und KI testen
npm run app     # als Desktop-App starten
npm run dist    # Windows-exe nach release/ bauen
```

Jeder Push baut über GitHub Actions eine neue exe und veröffentlicht sie als Release.

## Quellen

- Figuren und Brett: „Chess Set“ von Riley Queen, [Poly Haven](https://polyhaven.com/a/chess_set), CC0.
- Licht: „Monochrome Studio 02“, [Poly Haven](https://polyhaven.com/a/monochrome_studio_02), CC0.
- Tischholz: „Wood Table 001“ von Dimitrios Savva und Rico Cilliers, [Poly Haven](https://polyhaven.com/a/wood_table_001), CC0.
- Schriften Cormorant Garamond, Jost und Caveat: SIL Open Font License 1.1, siehe `public/CREDITS.txt`.
