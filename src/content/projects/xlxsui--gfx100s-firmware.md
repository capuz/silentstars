---
repo: "xlxsui/gfx100s-firmware"
name: "gfx100s-firmware"
description: "GFX100S 2.13 SD/RAM modules: REALA ACE, FORTE CHROME, native eye-search optimization and reproducible builds."
originalDescription: "GFX100S 2.13 SD/RAM modules: REALA ACE, FORTE CHROME, native eye-search optimization and reproducible builds."
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/xlxsui/gfx100s-firmware"
language: "Assembly"
languages: ["Assembly", "C", "Python"]
languagePcts: [34, 33, 33]
stars: 11
forks: 3
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-12-05T13:53:41Z"
lastCommitAt: "2026-12-08T13:44:00Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 69
undervaluedScore: 20
maintainers: ["xlxsui"]
openGraphImageUrl: "https://opengraph.githubassets.com/8a33ee2914b9f8b60ac6673aacf250e06d063cd111f708304763dd5367cd6ef7/xlxsui/gfx100s-firmware"
---

# GFX100S: Added Film Simulations and Eye-Search Optimization

Adds REALA ACE and FORTE CHROME to the first-generation **FUJIFILM GFX100S (stock firmware 2.13)**, and improves the stock eye search. Usable after booting from an SD card.

**[Download current full release · 0.1.1-preview](https://github.com/xlxsui/gfx100s-fireware/raw/refs/tags/v0.1.1-preview/firmware/gfx100s-2.13-full-0.1.1-preview.zip)**

Only this one full package is provided. It includes RA, FC, eye-search optimization, fast boot, and diagnostic logs.

**SD extension boot only works with SD cards formatted as exFAT.** FAT32 showed feedback where the menu paged by itself and froze when entering the menu. After switching to exFAT and re-copying the two BIN files from the same package, it returned to normal. Back up the card's contents before formatting. For the procedure, see [SD card preparation](https://github.com/xlxsui/gfx100s-firmware/blob/HEAD/docs/SD卡准备.md).
