---
repo: "SARDONYX-sard/d-merge"
name: "d-merge"
description: "High-Speed Nemesis & FNIS Patcher + .hkx development tools"
readmeQualityOk: true
url: "https://github.com/SARDONYX-sard/d-merge"
homepage: "https://www.nexusmods.com/skyrimspecialedition/mods/152190"
language: "Rust"
languages: ["Rust"]
languagePcts: [100]
topics: ["skyrim-special-edition", "havok-animation", "patcher"]
stars: 11
forks: 0
openIssues: 0
closedIssues: 12
watchers: 1
contributors: 3
recentReleases: 0
createdAt: "2024-09-23T03:34:17Z"
lastCommitAt: "2026-12-29T08:05:44Z"
lastReleaseAt: "2025-07-08T11:59:31Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 100
undervaluedScore: 74
maintainers: ["SARDONYX-sard", "github-actions[bot]", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/cf7dea3d4048b488fb32e8637862055877735fd422536c624cee3c15e6b3953c/SARDONYX-sard/d-merge"
---

# D Merge(Diff & Merge) hkx patcher

NOTE: DMerge has fully adopted Claude Code starting with v3.0.0. The last version written mostly by hand is 2.8.0.

  

  

## Release

- [Click assets](https://github.com/SARDONYX-sard/d-merge/releases)

## Intended Use of Automatic Settings File Loading

The load order configuration file is automatically loaded each time the application runs.

It is written to <skyrim data dir>/.d_merge/d_merge_settings.json immediately before the application closes.

By utilizing this behavior as follows, settings will be automatically loaded and updated whenever you switch profiles.
