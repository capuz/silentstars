---
repo: "RetroPortingToolKit/gbarecomp"
name: "gbarecomp"
description: "Game Boy Advance game static recompiler ecosystem · Part of the R.A.I.D. community"
readmeQualityOk: true
url: "https://github.com/RetroPortingToolKit/gbarecomp"
homepage: "https://discord.gg/Ad9BwSzctP"
language: "C++"
languages: ["C++"]
languagePcts: [75]
stars: 106
forks: 49
openIssues: 3
closedIssues: 3
watchers: 1
contributors: 18
recentReleases: 3
createdAt: "2026-05-25T03:01:40Z"
lastCommitAt: "2026-12-26T23:41:36Z"
lastReleaseAt: "2026-11-01T03:05:29Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 89
undervaluedScore: 41
maintainers: ["mstan", "rombat"]
openGraphImageUrl: "https://opengraph.githubassets.com/24b5665f916a194872c0431596e383df479f5d0ae9749eb7e61bd42a961f6b6d/RetroPortingToolKit/gbarecomp"
---

# GBARecomp

> ℹ️ **Note from mstan:** This repo and I are now part of [RetroPortingToolkit](https://retroportingtoolkit.com/). I remain a primary maintainer of gbarecomp alongside the team. [More info](https://1379.tech/forming-a-collective-retro-porting-toolkit/).

**A beta static-recompilation framework for the Game Boy Advance.** GBARecomp
translates ARM7TDMI ARM and Thumb machine code into C++, compiles it into a
native application, and links it against a shared GBA hardware runtime.

The original game logic runs as native code instead of inside a full-system
emulator. The runtime models the hardware around it—including the PPU, audio,
DMA, timers, interrupts, cartridge saves, GPIO devices, and input—and retains a
safe interpreter/self-healing tier for code that cannot yet be resolved
statically.

GBARecomp and its game integrations support **adaptive widescreen, versioned
mods, link-cable netplay, native Wireless Adapter support, GBA screen color
profiles, save states, host-synchronized RTC, modern motion controls, Android
support, and cartridge-specific hardware such as
gyroscopes and solar sensors.**
