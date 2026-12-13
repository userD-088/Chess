# Marble Chess

3D-Schach im Hochglanz-Marmor-Look für Windows: gegen den Computer (10 Stufen) oder zu zweit an einem PC, mit Schachuhr, Partieformular, Archiv und 10 Sprachen.

## Herunterladen und spielen

1. Rechts auf dieser Seite auf **Releases** klicken (oder oben im Tab „Releases“).
2. Beim obersten Release unter **Assets** die Datei `MarbleChess-1.0.0-portable.exe` herunterladen.
3. Die Datei doppelklicken, eine Installation ist nicht nötig.
4. Falls Windows „Der Computer wurde durch Windows geschützt“ meldet: **Weitere Informationen** → **Trotzdem ausführen**. Die Warnung kommt, weil die Datei nicht kostenpflichtig signiert ist.

Einstellungen und gespeicherte Partien liegen unter `%APPDATA%\Marble Chess`.

## Entwicklung

```bash
npm install
npm run dev     # im Browser unter http://localhost:5173
npm test        # Regeln (perft) und KI testen
npm run app     # als Desktop-App starten
npm run dist    # Windows-exe nach release/ bauen
```

Jeder Push baut über GitHub Actions eine neue exe und veröffentlicht sie als Release.
