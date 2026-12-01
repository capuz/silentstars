---
repo: "sta-ger/pokie"
name: "pokie"
description: "A server-side video slot game logic framework in JavaScript."
readmeQualityOk: true
url: "https://github.com/sta-ger/pokie"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [100]
topics: ["casino", "slot", "game-server", "video-slot", "javascript", "rtp", "return-to-player", "simulation", "game", "nodejs"]
stars: 63
forks: 14
openIssues: 7
closedIssues: 8
watchers: 3
contributors: 4
recentReleases: 0
createdAt: "2018-09-08T10:34:39Z"
lastCommitAt: "2026-12-01T09:09:22Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "legacy_hero"]
healthScore: 91
undervaluedScore: 48
maintainers: ["sta-ger"]
openGraphImageUrl: "https://opengraph.githubassets.com/bc3e74839781b26a025301fa4ab028c5e0b85d266e8469be5d81a958172f6107/sta-ger/pokie"
---

# POKIE

POKIE is an ISC-licensed JavaScript/TypeScript toolkit for video-slot game math: reels, paylines,
win evaluation, free games, feature mechanics, RTP simulation, reproducible replay and ready-to-run
game packages.

This repository is the **all-in-one meta package** `@fromstan/pokie`. It installs and re-exports
the POKIE toolkit:

| Package | What it is |
|---|---|
| `@fromstan/pokie-core` | The library: game math, headless runtime and tooling. |
| `@fromstan/pokie-cli` | The `pokie` command-line interface. |
| `@fromstan/pokie-studio` | The local POKIE Studio server and web UI. |

For a generated game or a production dependency, use `@fromstan/pokie-core` directly. The meta
package is for getting the whole local toolkit at once.

```bash
npm install @fromstan/pokie
npx pokie
```

The meta package's `pokie` bin is a thin delegate to `@fromstan/pokie-cli`, so a global install also
puts the command on `PATH`.

## Packages

POKIE 2.0 is split into four packages, each in its own repository:
