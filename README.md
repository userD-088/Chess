# Marble Chess

3D-Schach im Hochglanz-Marmor-Look für Windows: gegen den Computer (10 Stufen) oder zu zweit an einem PC, mit Schachuhr, Partieformular, Archiv und 10 Sprachen.

## Herunterladen und spielen

1. Rechts auf dieser Seite auf **Releases** klicken (oder oben im Tab „Releases“).
2. Beim obersten Release unter **Assets** die Datei `MarbleChess-1.1.0-portable.exe` herunterladen.
3. Die Datei doppelklicken, eine Installation ist nicht nötig.
4. Falls Windows „Der Computer wurde durch Windows geschützt“ meldet: **Weitere Informationen** → **Trotzdem ausführen**. Die Warnung kommt, weil die Datei nicht kostenpflichtig signiert ist.

Einstellungen und gespeicherte Partien liegen unter `%APPDATA%\Marble Chess`.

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
- Schriften Cormorant Garamond, Jost und Caveat: SIL Open Font License 1.1, siehe `public/CREDITS.txt`.
