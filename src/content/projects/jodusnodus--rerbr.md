---
repo: "JodusNodus/rerbr"
name: "rerbr"
description: "Richard Burns Rally, rewritten from scratch in Rust. Native on Linux, macOS and Windows."
readmeQualityOk: true
url: "https://github.com/JodusNodus/rerbr"
language: "Rust"
languages: ["Rust"]
languagePcts: [90]
topics: ["rbr", "richard-burns-rally", "rally-game", "simracing"]
stars: 74
forks: 12
openIssues: 8
closedIssues: 9
watchers: 4
contributors: 4
recentReleases: 10
createdAt: "2026-10-13T15:29:17Z"
lastCommitAt: "2026-12-20T14:51:29Z"
lastReleaseAt: "2026-11-30T14:06:00Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 87
undervaluedScore: 35
maintainers: ["JodusNodus"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1417352326/e11941d7-bb71-4e70-be57-8682c07b4958"
discussionCount: 3
---

# reRBR (work in progress)

Reimplementation of Richard Burns Rally 1.02 with NGP 7 physics. Not a mod, not a repackage, an actual rewrite from scratch. Everything you know and love, enhanced. It starts on its own and plays the stages and cars you give it: a RallySimFans or other RBR install, the game's disc image, or stages and cars you add one by one.

## Why

- **Native on Linux, macOS and Windows.** No Wine, no Proton.
- **NGP 7 physics.** NGP 7.4.778 from your install, or downloaded by the launcher when you have none.
- **No install needed.** Your stages and cars come from a list of sources. An RBR or RallySimFans folder is read
  in place and never written. The game's disc image is imported once. With neither, you drive what you add.
- **The original game around it.** Weather, damage, the service park, the championship and the stage records work
  as in RBR 1.02, checked against recordings of the original.
- **The community's cars and stages.** Any original file format stage and NGP car works out of the box, and community BTB stages work experimentally.
