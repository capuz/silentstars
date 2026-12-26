---
repo: "RetroPortingToolKit/segagenesisrecomp"
name: "segagenesisrecomp"
description: "Sega Genesis / Mega Drive game static recompiler ecosystem · Part of the R.A.I.D. community"
readmeQualityOk: true
url: "https://github.com/RetroPortingToolKit/segagenesisrecomp"
homepage: "https://discord.gg/Ad9BwSzctP"
language: "C"
languages: ["C", "Python"]
languagePcts: [68, 22]
stars: 81
forks: 32
openIssues: 0
closedIssues: 7
watchers: 0
contributors: 13
recentReleases: 3
createdAt: "2026-03-25T00:37:08Z"
lastCommitAt: "2026-12-26T23:41:38Z"
lastReleaseAt: "2026-11-17T00:40:14Z"
status: "thriving"
tags: []
healthScore: 99
undervaluedScore: 52
maintainers: ["PhiveOne", "mstan", "secretchoochoo"]
openGraphImageUrl: "https://opengraph.githubassets.com/40899a01ebe1a7fb6f4dda3a14cebe135a95e96246612ccd7969559900caf04c/RetroPortingToolKit/segagenesisrecomp"
---

# Genesis Recomp

> ℹ️ **Note from mstan:** This repo and I are now part of [RetroPortingToolkit](https://retroportingtoolkit.com/). I remain a primary maintainer of segagenesisrecomp alongside the team. [More info](https://1379.tech/forming-a-collective-retro-porting-toolkit/).

Game runners include default-on [replayable player feedback](https://github.com/RetroPortingToolKit/segagenesisrecomp/blob/HEAD/docs/PLAYER_FEEDBACK.md)
for bug reports, including settings, active mods, inputs, and state checks.

**[Windows x64 recompiler tool v0.1.2](https://github.com/RetroPortingToolKit/segagenesisrecomp/releases/tag/v0.1.2)**
includes `GenesisRecomp.exe`, its license/notices and usage instructions. Game
runners and their launcher assets are distributed by the title projects below.

**A beta static-recompilation framework for the Sega Genesis / Mega Drive.**
The cartridge pipeline translates 68000 code into
native C and supplies a shared VDP, audio, bus, scheduler and Z80 runtime,
with an interpreter fallback for unresolved cartridge targets. Each game
owns its input identity and integration.
