---
repo: "FirstMelody/LithiumXIV"
name: "LithiumXIV"
description: "FF14 China-server Dalamud performance optimization plugin"
originalDescription: "FF14 国服 Dalamud 性能优化插件"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/FirstMelody/LithiumXIV"
language: "C#"
languages: ["C#"]
languagePcts: [87]
stars: 13
forks: 2
openIssues: 1
closedIssues: 1
watchers: 0
contributors: 3
recentReleases: 8
createdAt: "2026-12-11T17:00:31Z"
lastCommitAt: "2026-12-26T10:28:06Z"
lastReleaseAt: "2026-12-26T10:28:05Z"
status: "newborn"
tags: ["hidden_gem", "release_machine"]
healthScore: 90
undervaluedScore: 50
maintainers: ["github-actions[bot]", "FirstMelody", "SAD777A"]
openGraphImageUrl: "https://opengraph.githubassets.com/a6e937b985e9a102262f5d5c3eb8bba40ee4c9dea7dda92953b9da98d5c6c32c/FirstMelody/LithiumXIV"
---

# LithiumXIV

LithiumXIV is a Dalamud performance optimization plugin for FF14. It supports Windows x64, the China-server and international-server clients, and Dalamud API 15. The 2.6.x development version integrates the international-server matching and cross-version compatibility checks from [PR #1](https://github.com/FirstMelody/LithiumXIV/pull/1).

## Client Compatibility

On load, the plugin searches for code signatures per module, allowing functions, global variables, and import tables to move between versions. The plugin normalizes specified relative offsets, then computes SHA-256 over the entire matched range, checking the reference target, associated addresses, and runtime original bytes. When a unique patch location cannot be found, association verification fails, or another plugin has already modified that range, the corresponding module is skipped and the reason is logged. Use `/fopt status` to view the items actually enabled.
