---
repo: "MisterTemaki/genplusgxPS5"
name: "genplusgxPS5"
description: "Genesis Plus GX for PS5: Mega Drive/Genesis, Sega CD, Master System, Game Gear and SG-1000 emulator with RetroAchievements, netplay, CRT shaders (GPU) and a 3D game shelf"
readmeQualityOk: true
url: "https://github.com/MisterTemaki/genplusgxPS5"
homepage: "https://github.com/ekeeke/Genesis-Plus-GX"
language: "C"
languages: ["C"]
languagePcts: [64]
topics: ["crt-shaders", "emulator", "game-gear", "genesis-plus-gx", "homebrew", "libretro", "master-system", "megadrive", "netplay", "playstation5"]
stars: 14
forks: 0
openIssues: 0
closedIssues: 5
watchers: 1
contributors: 2
recentReleases: 10
createdAt: "2026-10-06T01:05:50Z"
lastCommitAt: "2026-12-28T21:57:49Z"
lastReleaseAt: "2026-11-29T14:55:24Z"
status: "thriving"
tags: ["solo_builder", "release_machine"]
healthScore: 86
undervaluedScore: 57
maintainers: ["MisterTemaki"]
openGraphImageUrl: "https://opengraph.githubassets.com/650fb9bc2151e727b8ee40b977ac64e98c2157a94df075241de438182523319f/MisterTemaki/genplusgxPS5"
---

# Genesis Plus GX PS5

> **The title ID is now PPSA99921** (it was PPSA99011 up to 1.6, which PS5 FSR4 Showcase uses too). From 1.7 on the app installs in `/data/homebrew/PPSA99921/`; our old version under `/data/homebrew/PPSA99011/` stays as a separate icon until you delete it (check that the folder is ours first), and your games, saves and settings are kept. Replace the old ELF in your autoload. See [New title ID](#new-title-id-ppsa99921).

[Genesis Plus GX](https://github.com/ekeeke/Genesis-Plus-GX) 1.7.4, the accurate Sega 8/16-bit emulator, running on
a jailbroken PS5 as a **native home-screen app** with its own icon and background. One app plays:

| System | Files | BIOS needed (in `/data/genplus/bios/`) |
|---|---|---|
| Mega Drive / Genesis (SVP games such as Virtua Racing included) | `.md` `.gen` `.smd` `.bin` `.mdx` | none |
| Sega CD / Mega-CD | `.cue` (+ its tracks), `.chd`, `.iso` | `bios_CD_U.bin` (USA), `bios_CD_E.bin` (Europe) or `bios_CD_J.bin` (Japan) -- one is enough |
| Master System / Mark III | `.sms` | none |
| Game Gear | `.gg` | none |
| SG-1000 | `.sg` | none |
| **32X** (2.5.0, on PicoDrive) | `.32x` (or a `.bin` / `.md` with a 32X header) | none |
