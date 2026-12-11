---
repo: "antiproton/Web-GUI-for-stockfish-chess"
name: "Web-GUI-for-stockfish-chess"
description: "Web GUI for stockfish chess"
readmeQualityOk: true
url: "https://github.com/antiproton/Web-GUI-for-stockfish-chess"
language: "PHP"
languages: ["PHP", "JavaScript"]
languagePcts: [79, 21]
stars: 32
forks: 9
openIssues: 0
closedIssues: 1
watchers: 2
contributors: 1
recentReleases: 0
createdAt: "2014-12-08T08:57:18Z"
lastCommitAt: "2026-12-11T19:58:08Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "legacy_hero"]
healthScore: 90
undervaluedScore: 61
maintainers: ["antiproton"]
openGraphImageUrl: "https://opengraph.githubassets.com/6e94698c1a575d10fc86f8a806bca364cda3bdf27a959125ba7ce38a1c23ebf3/antiproton/Web-GUI-for-stockfish-chess"
---

# Web GUI for Stockfish Chess

[Deutsch](#deutsch) | [English](#english)

**Live-Demo / Live demo: [https://netreal.de/bot-chess/](https://netreal.de/bot-chess/)**

## Deutsch

Browserbasierte Schachoberfläche mit **Stockfish** (UCI), **chess.js**, **chessboard.js** und PHP.

**Entwicklung:** ChatGPT / Dr. R. Urban · **Lizenz:** MIT

**Überarbeitung:** 11. Dezember 2026

Die modernisierte Version ersetzt die historische Oberfläche von 2015. Die grundlegende Zugverarbeitung und Stockfish-Anbindung wurden am 11. Dezember 2026 unter Windows/XAMPP und Linux/IONOS erfolgreich praktisch getestet. Vollständige Regressionstests stehen noch aus.

## Funktionen

- Mensch gegen Mensch am selben Brett, ohne Engine-Anfragen
- Spiel Mensch (Weiß) gegen Stockfish
- Spiel Mensch (Schwarz) gegen Stockfish
- Stockfish gegen Stockfish (automatisch, mit Verzögerung zur besseren Übersicht)
- Neues Spiel, Pause/Fortsetzen und einzelner Computerzug
- Brett drehen, Züge, FEN, PGN, geschlagene Figuren und optionaler Ton
- Responsives, deutschsprachiges Layout
- Asynchrone Engine-Anfragen mit Fehler- und Zeitüberschreitungsbehandlung
