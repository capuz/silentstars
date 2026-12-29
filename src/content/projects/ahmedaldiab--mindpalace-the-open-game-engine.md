---
repo: "AhmedAlDiab/MindPalace-The-Open-Game-Engine"
name: "MindPalace-The-Open-Game-Engine"
description: "The open-source game engine in Rust for coding agents"
readmeQualityOk: true
url: "https://github.com/AhmedAlDiab/MindPalace-The-Open-Game-Engine"
homepage: "https://mindpalaceengine.com"
language: "Rust"
languages: ["Rust"]
languagePcts: [94]
topics: ["2d", "3d", "ai-agents", "android", "cli", "coding-agents", "cross-platform", "deterministic", "ecs", "gamedev"]
stars: 11
forks: 1
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 1
recentReleases: 4
createdAt: "2026-12-05T02:35:09Z"
lastCommitAt: "2026-12-29T10:25:54Z"
lastReleaseAt: "2026-12-28T19:16:37Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 90
undervaluedScore: 53
maintainers: ["AhmedAlDiab"]
openGraphImageUrl: "https://opengraph.githubassets.com/d8e302c449e939f9537dda8f7ed40f26431929a0b6580dcff25b8e85f5411371/AhmedAlDiab/MindPalace-The-Open-Game-Engine"
---

# The game engine your agent can verify

**MindPalace** is an open-source Rust engine for 2D and hybrid 3D Android games,
built to ship to Google Play under a strict byte budget. Base `arm64-v8a` APKs
must stay below `5,000,000 B` (~4.77 MiB) and keep 16 KB page alignment (`4/4`
`LOAD` segments at `0x4000`, `zipalign -c -P 16 4`); the measured base example is
4.68 MB, while opt-in scripting is a separate 5.76 MB measurement, not a size
gate. Ads, billing, and Play Games are fail-closed opt-in SDKs compiled out of
the base APK by default. Play SDK opt-ins are not offline features and do not
gate consent automatically: a connected build must request consent and wait for
a permitting status before loading ads.
