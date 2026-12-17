---
repo: "SplashDev88/NDS4MiSTer"
name: "NDS4MiSTer"
description: "Experimental Nintendo DS core for MiSTer FPGA"
readmeQualityOk: true
url: "https://github.com/SplashDev88/NDS4MiSTer"
language: "C++"
languages: ["C++", "SystemVerilog"]
languagePcts: [32, 32]
topics: ["fpga", "mister-fpga", "nds"]
stars: 42
forks: 2
openIssues: 27
closedIssues: 40
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-08-27T20:54:54Z"
lastCommitAt: "2026-12-17T22:52:15Z"
lastReleaseAt: "2026-09-05T22:07:52Z"
status: "thriving"
tags: ["solo_builder", "under_pressure"]
healthScore: 81
undervaluedScore: 34
maintainers: ["SplashDev88"]
openGraphImageUrl: "https://opengraph.githubassets.com/8b1af91ce725144d995bd77384c434ea395d9a5990753ed706f083e619c3f909/SplashDev88/NDS4MiSTer"
---

# NDS4MiSTer — v1.1.1

Experimental Nintendo DS core for the MiSTer FPGA.

[**Download 1.1.1**](https://github.com/SplashDev88/NDS4MiSTer/releases/download/v1.1.1/NDS4MiSTer_v1.1.1_Standalone.zip) · [Compatibility list](https://docs.google.com/spreadsheets/d/1HNx41BC4jj3XQ-pzT3D9oJNnD20f9ZzkurHLMI3L-Is/htmlview) · [All releases](https://github.com/SplashDev88/NDS4MiSTer/releases)

Compatibility, speed and sound vary by game. Full speed is not guaranteed, and graphics-heavy scenes can slow down even in games that otherwise run well.

**How it differs from other cores:** NDS4MiSTer is a hybrid core, similar to [DreamSTer](https://github.com/skmp/DreamSTer), and is launched from **Scripts** rather than a typical `.rbf` in the `_Console` directory. While you play, it temporarily takes over from the normal MiSTer menu, and it hands control back when you exit.

## What's new in 1.1.1

* Added experimental save states.
* Improved performance in New Super Mario Bros., Mario Kart DS, Pokémon Diamond, Pearl, Platinum, HeartGold, SoulSilver, Black, White, Black 2, and White 2.
* Sped up loading over CIFS.
* Fixed a graphics glitch in the first battle in Pokémon Black and White.
