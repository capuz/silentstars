---
repo: "j-w-i/OpenSK-Vita"
name: "OpenSK-Vita"
description: "Native SceGxm engine for PS Vita"
readmeQualityOk: true
url: "https://github.com/j-w-i/OpenSK-Vita"
language: "C"
languages: ["C", "C++"]
languagePcts: [67, 29]
stars: 120
forks: 5
openIssues: 8
closedIssues: 15
watchers: 3
contributors: 1
recentReleases: 8
createdAt: "2026-12-10T07:31:10Z"
lastCommitAt: "2026-12-22T10:40:28Z"
lastReleaseAt: "2026-12-19T09:42:34Z"
status: "thriving"
tags: ["solo_builder", "funded", "release_machine"]
healthScore: 93
undervaluedScore: 32
maintainers: ["j-w-i"]
openGraphImageUrl: "https://opengraph.githubassets.com/f05158468c4b4443106fd73923b2cbc9e0f0df2cf9484c0bc3b0685d8a80727e/j-w-i/OpenSK-Vita"
fundingLinks: ["GITHUB:https://github.com/j-w-i"]
---

# OpenSK-Vita

**A game engine, written from scratch for the PlayStation Vita, that plays The Elder Scrolls V: Skyrim using the data
from your own copy of the game.**

[Where it stands](#where-it-stands) · [What you need](#what-you-need) · [Build](#build) ·
[Convert the game](#convert-the-game) · [Run](#run) · [Layout](#where-things-are) ·
[Discord](https://discord.gg/ezXdKug9Uj) · [Sponsor](https://github.com/sponsors/j-w-i)

---

- **No game files here.** You need a legal copy of Skyrim (the 2011 version). Converters on your computer read it, never
  change it, and write the files the Vita loads.
- **Vita first.** It draws with the Vita's own graphics library (SceGxm) at the full 960×544. There is no OpenGL layer and
  no emulation.
- **Skyrim's own rules.** Places, people, quests, scripts, weather, lighting and menus come from the game's data. The real
  game is the reference for how things should look.

> **Note**
>
> This is an independent project. It isn't affiliated with or endorsed by Bethesda or Sony.

## Where it stands

The main quest can be played from Helgen to its end. Much around it works too, but not every quest and rule of the
original has been checked yet.
