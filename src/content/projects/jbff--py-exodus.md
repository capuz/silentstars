---
repo: "jbff/py-exodus"
name: "py-exodus"
description: "A faithful Python / Pygame-CE reimplementation of Ultima III: Exodus"
readmeQualityOk: true
url: "https://github.com/jbff/py-exodus"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["autoplay", "commodore-64", "crpg", "game-remake", "open-source-game", "pygame", "pygame-ce", "python", "retrogaming", "rpg"]
stars: 11
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 4
recentReleases: 5
createdAt: "2026-11-08T21:04:47Z"
lastCommitAt: "2026-12-26T19:57:06Z"
lastReleaseAt: "2026-12-20T15:06:23Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 80
undervaluedScore: 51
maintainers: ["jbfleming"]
openGraphImageUrl: "https://opengraph.githubassets.com/3620d81b440a4e6983d9a76742c354e6183fe98c9880818d0ea06a7b5c9d36c0/jbff/py-exodus"
---

# py-exodus

A Python 3 / Pygame-CE reimplementation of *Ultima III: Exodus* (1983), by Richard Garriott and Origin Systems. It plays the whole game, from forming a party to the fall of Exodus, and adds two helpers: **Auto-Combat**, which fights battles for you, and **Full Autoplay**, a watch mode that plays the entire game on its own.

## What it's based on

- **[gdx-exodus](https://github.com/pantinor/gdx-exodus)** (Paul Antinori's Java/LibGDX version): py-exodus began as a Python port of it. None of its files ship any more; the MIDI soundtrack was transcoded from the MIDI files it carries.
- **The 1983 documentation:** the Book of Lore is the original *Book of Play*, *Book of Amber Runes* and *Ancient Liturgy of Truth*, with the command list from the Apple reference card, checked word by word against scans of the 1983 printings.
- **LairWare's Mac port of Ultima III** (MIT): py-exodus's game logic was audited against it line by line. Its EGA and C64 tile sets and its intro and View data are used.
- **The C64 original:** py-exodus's game logic was also audited against it.
