---
repo: "cardmagic/lucash"
name: "lucash"
description: "A regular old bash shell with modern progressive typing"
readmeQualityOk: true
url: "https://github.com/cardmagic/lucash"
homepage: "https://lucash.org"
language: "Rust"
languages: ["Rust"]
languagePcts: [95]
stars: 8
forks: 1
openIssues: 0
closedIssues: 0
watchers: 4
contributors: 65
recentReleases: 0
createdAt: "2008-05-12T17:41:10Z"
lastCommitAt: "2026-12-19T16:49:00Z"
status: "thriving"
tags: ["hidden_gem", "legacy_hero"]
healthScore: 79
undervaluedScore: 69
maintainers: ["cardmagic", "dependabot[bot]", "reubeno"]
openGraphImageUrl: "https://opengraph.githubassets.com/3f58e45d6113da3895ed80864cd7bde5473292dde5cac01df2fdc1a8d0404d7d/cardmagic/lucash"
---

# lucash

**A regular old bash shell with modern progressive typing.**

Each bash script is a lucash script. You add types one step at a time, the same way TypeScript adds types to JavaScript. `lsc`, the lucash type checker, finds type errors before a script runs, the same way `tsc` does for TypeScript. The runtime checks a declared type where outside data comes in.

> **Status: early.** The examples on this page run in the `lucash` binary today, and `lsc` checks them. Each one is a test. The rest of the draft spec in [docs/lucash/language.md](https://github.com/cardmagic/lucash/blob/HEAD/docs/lucash/language.md) is not built yet.

## How new keywords extend bash

A few new keywords turn on lucash syntax. All other text is bash.
