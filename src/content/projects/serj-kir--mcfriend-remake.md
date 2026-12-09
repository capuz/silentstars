---
repo: "Serj-Kir/mcfriend-remake"
name: "mcfriend-remake"
description: "Borya (Боря) — a cat companion for Minecraft 1.21.1 (Fabric, Java 21). Community remake of DoNila's mod. English and Russian UI."
originalDescription: "Borya (Боря) — a cat companion for Minecraft 1.21.1 (Fabric, Java 21). Community remake of DoNila's mod. English and Russian UI."
descriptionLang: "ru"
readmeQualityOk: true
url: "https://github.com/Serj-Kir/mcfriend-remake"
language: "Java"
languages: ["Java"]
languagePcts: [100]
stars: 13
forks: 5
openIssues: 4
closedIssues: 26
watchers: 3
contributors: 2
recentReleases: 10
createdAt: "2026-11-29T05:01:12Z"
lastCommitAt: "2026-12-09T17:11:55Z"
lastReleaseAt: "2026-12-04T07:49:29Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 97
undervaluedScore: 57
maintainers: ["Serj-Kir", "AzaelMew"]
openGraphImageUrl: "https://opengraph.githubassets.com/489677425fe4a59d4cfd23078d0403f6cbef4f98170d6311225c7bb7be9a5a4e/Serj-Kir/mcfriend-remake"
discussionCount: 0
---

# Reverse engineering `mcfriend-1.0.0.jar` ("Borya" mod)
#Telegram chat for the mod "https://t.me/+JkIBeXW3-i02MGVi"

## What this is

Fabric mod for Minecraft 1.21.1 (Java 21) by the author **DoNila**.
`fabric.mod.json`: id `mcfriend`, version **1.5.20**, name "Боря" (Borya).
License: **All-Rights-Reserved**, but the author has allowed the community to extend and port the mod without monetization. See `docs/AUTHOR_PERMISSION.md`.

**Languages.** The interface and Borya's lines switch automatically based on the client language. English lines are in `assets/mcfriend/lines_en/`, Russian lines are in `assets/mcfriend/lines/`. If there is no English file, the Russian one is used.
The English version of the README is [README.en.md](https://github.com/Serj-Kir/mcfriend-remake/blob/HEAD/README.en.md).

The mod adds a companion (entity `BoryaEntity`) that follows the player, learns from them, and talks (through built-in phrases or an OpenAI-compatible model). It helps dig, build, and chop trees, sleeps in a bed, defends itself in fights, and develops "skills" (a combat skill tree, mining, and building).
