---
repo: "Clutch0011/melonDS-NX2"
name: "melonDS-NX2"
description: "A Nintendo Switch 2 homebrew port of the melonDS Nintendo DS emulator"
readmeQualityOk: true
url: "https://github.com/Clutch0011/melonDS-NX2"
language: "C++"
languages: ["C++", "C"]
languagePcts: [65, 33]
topics: ["dsi", "emulator", "nds", "switch2-homebrew", "switch2"]
stars: 7
forks: 1
openIssues: 0
closedIssues: 1
watchers: 1
contributors: 5
recentReleases: 7
createdAt: "2026-11-27T16:15:42Z"
lastCommitAt: "2026-12-29T14:27:37Z"
lastReleaseAt: "2026-12-26T11:41:28Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "funded", "release_machine"]
healthScore: 90
undervaluedScore: 62
maintainers: ["Clutch0011", "onnie81", "acts-1631"]
openGraphImageUrl: "https://opengraph.githubassets.com/b31774a67aa61c9e124b6f40a6af885d09174b2d2d2dd290b9f963ce99f96bc0/Clutch0011/melonDS-NX2"
fundingLinks: ["PATREON:https://patreon.com/Arisotura", "CUSTOM:https://paypal.me/Arisotura", "CUSTOM:http://melonds.kuribo64.net/donate.php"]
---

melonDS NX2 runs upstream melonDS on the Nintendo Switch 2 as a homebrew `.nro`, built with
[ounce-devkit](https://github.com/ouncebrew/ounce-devkit) (libounce + OunceVK + libkaihen). The emulator core (`src/`)
stays as close to upstream as possible; everything Switch 2 specific lives in `src/frontend/switch2/`.

This is an unofficial fork and is not affiliated with the melonDS team.

> **Warning!** This port was developed with the help of an LLM (Anthropic's Claude).
> It contains no code that writes to the Switch's NAND, but please don't use it if you don't trust it.

## Status

Current version: **5.0**, based on upstream melonDS `master` at commit
[068ef390](https://github.com/melonDS-emu/melonDS/commit/068ef39083b4983819ee4ee25c748ff4be59f049) (2026-12-10), which is
newer than the melonDS 1.1 release. melonDS NX2's version numbers are its own.

Tested on a real Switch 2 (firmware 23.0.1) in handheld and docked mode. Commercial games such as Pokémon Black boot
and play at full speed. DSi mode is experimental.
