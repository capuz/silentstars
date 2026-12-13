---
repo: "Clutch0011/melonDS-NX2"
name: "melonDS-NX2"
description: "A Nintendo Switch 2 homebrew port of the melonDS Nintendo DS emulator"
readmeQualityOk: true
url: "https://github.com/Clutch0011/melonDS-NX2"
language: "C++"
languages: ["C++", "C"]
languagePcts: [62, 36]
topics: ["dsi", "emulator", "nds", "switch2-homebrew", "switch2"]
stars: 5
forks: 0
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 2
recentReleases: 4
createdAt: "2026-11-27T16:15:42Z"
lastCommitAt: "2026-12-13T18:04:54Z"
lastReleaseAt: "2026-12-12T16:58:42Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "funded"]
healthScore: 79
undervaluedScore: 54
maintainers: ["Clutch0011", "nadiaholmquist"]
openGraphImageUrl: "https://opengraph.githubassets.com/f823166ed20b72c934accc4b528292aed6595b51bcca565a013f947645f07af1/Clutch0011/melonDS-NX2"
fundingLinks: ["PATREON:https://patreon.com/Arisotura", "CUSTOM:https://paypal.me/Arisotura", "CUSTOM:http://melonds.kuribo64.net/donate.php"]
---

melonDS NX2 runs upstream melonDS on the Nintendo Switch 2 as a homebrew `.nro`, built with
[ounce-devkit](https://github.com/ouncebrew/ounce-devkit) (libounce + OunceVK + libkaihen). The emulator core (`src/`)
stays as close to upstream as possible; everything Switch 2 specific lives in `src/frontend/switch2/`.

This is an unofficial fork and is not affiliated with the melonDS team.

> **Warning!** This port was developed with the help of an LLM (Anthropic's Claude).
> It contains no code that writes to the Switch's NAND, but please don't use it if you don't trust it.

## Status

Current version: **3.0**, based on upstream melonDS `master` at commit
[068ef390](https://github.com/melonDS-emu/melonDS/commit/068ef39083b4983819ee4ee25c748ff4be59f049) (2026-12-10), which is
newer than the melonDS 1.1 release. melonDS NX2's version numbers are its own.

Tested on a real Switch 2 (firmware 23.0.1) in handheld and docked mode. Commercial games such as Pokémon Black boot
and play at full speed. DSi mode is experimental.
