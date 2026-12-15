---
repo: "Cupears/ue-vcc-otter-larp-unlocker"
name: "ue-vcc-otter-larp-unlocker"
description: "UE + VCC — Otter Larp Unlocker: version-agnostic offline DLC unlocker for LarpCity. Drop-in DLLs, no hash whitelists, no patched larp.exe."
readmeQualityOk: true
url: "https://github.com/Cupears/ue-vcc-otter-larp-unlocker"
homepage: "https://cupears.github.io/ue-vcc-otter-larp-unlocker/"
language: "HTML"
languages: ["HTML", "PowerShell"]
languagePcts: [79, 21]
stars: 20
forks: 0
openIssues: 1
closedIssues: 1
watchers: 0
contributors: 2
recentReleases: 1
createdAt: "2026-12-08T10:23:02Z"
lastCommitAt: "2026-12-15T09:54:33Z"
lastReleaseAt: "2026-12-08T11:47:28Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 79
undervaluedScore: 28
maintainers: ["Cupears"]
openGraphImageUrl: "https://opengraph.githubassets.com/3815d18157ef13d32d4fc352b67efe78c70f7a6e6d045f6f8892490eb06eea00/Cupears/ue-vcc-otter-larp-unlocker"
---

# Offline DLC Unlocker for LarpCity

Version-agnostic entitlement unlock for [LarpCity](https://github.com/larpcity/larp): no hash whitelist, no patched `larp.exe`, survives every runner update.

## Documentation

Full write-up with install steps and how to compile from source: **[Live site](https://cupears.github.io/ue-vcc-otter-larp-unlocker/)**

For VODKA, use the [built-in setup](#vodka-build--built-in-setup-windows).

## Quick start

1. Copy `xinput1_4.dll` into your LARP `bin\` folder next to `larp.exe`
2. Create `bin\mods\` and drop `xstore-durables.dll` + `durables.txt` inside
3. Launch the game

**Local AI helped make this project. ChatGPT and Claude were not used.**

The DLLs are statically linked, no runtime needed. Source: [Koscheiles/larp-mod-loader](https://github.com/Koscheiles/larp-mod-loader) (MIT).

## VODKA build — built-in setup (Windows)

VODKA can answer DLC license checks using its built-in `LARP_OWNED` setting. No GitHub plugin or replacement `xinput1_4.dll` is needed for this method. Keep VODKA's own files in place.
