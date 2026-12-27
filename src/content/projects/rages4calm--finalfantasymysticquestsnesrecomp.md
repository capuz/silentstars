---
repo: "rages4calm/FinalFantasyMysticQuestSNESRecomp"
name: "FinalFantasyMysticQuestSNESRecomp"
description: "Native PC port of Final Fantasy Mystic Quest (SNES) with the official FFMQ Randomizer built in: widescreen up to 32:9 with zoom out, run-ahead, shaders, smarter allies, optional fixes and cheats, MSU-1 music, RetroAchievements. Bring your own ROM. Public test builds."
readmeQualityOk: true
url: "https://github.com/rages4calm/FinalFantasyMysticQuestSNESRecomp"
homepage: "https://www.youtube.com/watch?v=UUE-tU-_1zA"
language: "C#"
languages: ["C#", "C"]
languagePcts: [56, 36]
topics: ["final-fantasy", "msu-1", "pc-port", "recompilation", "retroachievements", "snes", "snesrecomp", "static-recompilation", "widescreen", "final-fantasy-mystic-quest"]
stars: 25
forks: 2
openIssues: 1
closedIssues: 7
watchers: 2
contributors: 3
recentReleases: 10
createdAt: "2026-12-02T19:59:44Z"
lastCommitAt: "2026-12-27T15:42:44Z"
lastReleaseAt: "2026-12-08T19:53:16Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 97
undervaluedScore: 50
maintainers: ["rages4calm", "g8x0"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1481235160/c8cc7f89-b324-4632-9556-fa752758e7ac"
---

# Final Fantasy Mystic Quest — native PC port

A native Windows and Linux port of **Final Fantasy Mystic Quest** (SNES, USA Rev 1). The game's
own 65816 code is recompiled ahead of time into C and built as a real program, so it
runs as a PC game rather than inside an emulator, with widescreen, run-ahead,
achievements, replacement music and a set of optional fixes on top. Built on the
[snesrecomp](https://github.com/rages4calm/snesrecomp) toolkit.

**Discord:** `chrono.trigger` (project author) · [**R.A.I.D. — Retro AI Development**](https://discord.gg/Ad9BwSzctP)

> **You need your own copy of the game.** No ROM data is in this repository or in any
> release. The launcher builds the game on your PC from the ROM you own.

> **Important**
>
> **It must be the USA Rev 1 ROM, not the original USA 1.0.** The two look the same in
> play, but this port is built on Rev 1's code and the launcher refuses 1.0.
> Rev 1 is the file named `Final Fantasy - Mystic Quest (USA) (Rev 1).sfc`
> (CRC32 `2c52c792`). See [Which ROM?](#which-rom) to check yours.
