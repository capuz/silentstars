---
repo: "KurigohantoKamehameha/ccc-decomp"
name: "ccc-decomp"
description: "Fate/Extra CCC decompilation project"
readmeQualityOk: true
url: "https://github.com/KurigohantoKamehameha/ccc-decomp"
language: "C"
languages: ["C", "C++"]
languagePcts: [43, 42]
stars: 13
forks: 1
openIssues: 1
closedIssues: 0
watchers: 1
contributors: 3
recentReleases: 0
createdAt: "2026-11-25T09:05:50Z"
lastCommitAt: "2026-12-21T19:50:06Z"
status: "newborn"
tags: ["hidden_gem"]
healthScore: 70
undervaluedScore: 34
maintainers: ["KurigohantoKamehameha", "lepoissonauchocolat"]
openGraphImageUrl: "https://opengraph.githubassets.com/47767b150bc50197f18167c662f65152e7ae532c2544a53dfd0acad14d4ea7a9/KurigohantoKamehameha/ccc-decomp"
---

# ccc-decomp

Byte-matching decompilation of **Fate/Extra CCC** (PSP, Japanese release NPJH50505), with a native PC
port as the long-term goal. Every function in `src/` compiles, with the game's original compiler, to
exactly the bytes of the original EBOOT.

- **No game data here.** No code, binaries, assets, generated assembly or Sony compilers/SDK files are
  stored in this repository. You need your own dump of the game.
- **JP first.** The base target is the original Japanese EBOOT. The English fan translation is treated
  as a separate layer and kept apart.
- **How it is made.** Most of the code and tooling here is written by an AI model (Claude, by Anthropic)
  working with the repository owner. Matches are only accepted when the compiled bytes are identical.
- The 4:3 display patch that started here now lives in its own repository,
  [ccc-4x3](https://github.com/KurigohantoKamehameha/ccc-4x3); its history (test builds 1-23) is in this
  repository's git log and `docs/NOTES.md`.

## Progress

-blue)
