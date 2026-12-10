---
repo: "elaaabozak/VI-SP"
name: "VI-SP"
description: "VI-SP / VI-MP -  One-Click Setup & Play"
readmeQualityOk: true
url: "https://github.com/elaaabozak/VI-SP"
language: "HLSL"
languages: ["HLSL", "Rust"]
languagePcts: [77, 21]
stars: 6
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 3
createdAt: "2026-12-09T19:34:29Z"
lastCommitAt: "2026-12-10T18:46:14Z"
lastReleaseAt: "2026-12-10T18:33:07Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 80
undervaluedScore: 45
maintainers: ["elaaabozak"]
openGraphImageUrl: "https://opengraph.githubassets.com/1fc398cffaefbf79ffbe584335e621d7bc4ce79f8295e7a5fa7c93f14fa04443/elaaabozak/VI-SP"
---

# VI-AIO

**Unofficial fan project. Not affiliated with, endorsed by or connected to Rockstar Games or Take-Two Interactive.**
No game files are included or linked here: you need your own, legally obtained copy of the game.

[English](#english) · [Français](#français) · [Русский](#русский)

---

## English

### What it is
**VI-AIO** is the all-in-one package: one installer for solo **and** multiplayer, with its full source code in this repository.
- **VI Launcher**: the menu (Continue / New game, Settings, updates, VI-MP), in English, French and Russian.
- **VI-SP** (solo): the game runner, a modified [LarpCity](https://github.com/larpcity/larp) (`vi-sp/`). It shows its own loading screen while shaders compile (pipelines done / total, time left, music), plays the intro, then passes the PLAYER / profile screens for you.
- **VI-MP** (multiplayer, *in testing*, source in [elaaabozak/VI-MP](https://github.com/elaaabozak/VI-MP), `vi-mp/`):
  - FiveM-style menu: Profile, Servers, Friends, Lobby, Settings.
  - Discord sign-in when VI-MP starts (no bot, no secret: each server asks Discord itself who is playing). VI-MP starts only from VI Launcher.
