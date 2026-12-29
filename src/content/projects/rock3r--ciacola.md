---
repo: "rock3r/ciacola"
name: "ciacola"
description: "A Compose Desktop presentation deck built on Storyboard"
readmeQualityOk: true
url: "https://github.com/rock3r/ciacola"
language: "Kotlin"
languages: ["Kotlin"]
languagePcts: [97]
stars: 5
forks: 0
openIssues: 4
closedIssues: 200
watchers: 0
contributors: 7
recentReleases: 0
createdAt: "2026-08-29T09:56:42Z"
lastCommitAt: "2026-12-29T15:43:40Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 100
undervaluedScore: 55
maintainers: ["rock3r", "prof18"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1350469123/96f901b9-4d51-4ba7-8919-1242fb2c876b"
---

**Ciacola** is an experimental, document-driven Compose Desktop presentation app and authoring studio built on [Storyboard](https://github.com/bnorm/storyboard). Its name comes from Venetian *ciàcola* — a chat or conversation — and is pronounced roughly “CHAH-koh-lah”.

Decks live in human-readable [`.deck.json`](https://github.com/rock3r/ciacola/blob/HEAD/docs/DECK-SCHEMA.md) files paired with optional live `@Composable` and SkSL shader specimens, so you can edit slides directly in the visual Studio or in JSON without recompiling, while keeping hardware-accelerated animations, Keynote-style transitions, and crisp code morphs.

---

## Quick start

Launch the desktop app from the repository root (Gradle automatically provisions JetBrains Runtime 25):

```shell
./gradlew :deck:run
```

The app starts with a welcome window, where you create a deck, open a deck file or a recent deck, or open an example. It remembers the recent decks, the window geometry and the slide position in the app config folder. Four example decks are included:
