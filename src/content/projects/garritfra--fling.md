---
repo: "garritfra/fling"
name: "fling"
description: "A shopping list app"
readmeQualityOk: true
url: "https://github.com/garritfra/fling"
homepage: "https://play.google.com/store/apps/details?id=de.garritfra.fling"
language: "Dart"
languages: ["Dart", "TypeScript"]
languagePcts: [46, 25]
topics: ["android", "flutter"]
stars: 7
forks: 2
openIssues: 23
closedIssues: 18
watchers: 1
contributors: 2
recentReleases: 0
createdAt: "2021-02-18T07:42:52Z"
lastCommitAt: "2026-12-22T12:58:19Z"
lastReleaseAt: "2025-10-22T14:09:23Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "legacy_hero", "under_pressure"]
healthScore: 76
undervaluedScore: 75
maintainers: ["dependabot[bot]", "garritfra", "claude"]
openGraphImageUrl: "https://opengraph.githubassets.com/149f543db140c75fca22c50c4a9e77ad314f4dc300d8e6ba12f63af933c4a0e6/garritfra/fling"
---

# Fling

Haushalts-App für Garrit und Lia: gemeinsame Einkaufsliste und Rezepte, später Wochenplan.
Expo (React Native, TypeScript) + Firebase Auth/Firestore über `react-native-firebase`.

Die Spezifikation liegt in [`docs/spezifikation.md`](https://github.com/garritfra/fling/blob/HEAD/docs/spezifikation.md).
Umgesetzt sind die **Roadmap-Schritte 1 und 2**:

1. Einkaufsliste mit Google-Login, Haushalt, Personen, Einladungscode, Artikel-Katalog mit freien
   Labels, Listen als Sichten auf den gemeinsamen Bedarf (z. B. eine pro Laden), Parser und
   Offline-Betrieb.
2. Rezepte: von Hand schreiben (ein Formular, durch das die Tastatur führt) oder per URL
   importieren (schema.org-JSON-LD) und prüfen, Portionen skalieren, Kochmodus, Zutaten
   ausgewählter Rezepte auf die Einkaufsliste übernehmen.

Module werden pro Haushalt im Tab „Haushalt“ ein- und ausgeschaltet (`household.activeModules`).
Bestehende Haushalte müssen „Rezepte“ dort einmal aktivieren; neue haben es von Anfang an.
