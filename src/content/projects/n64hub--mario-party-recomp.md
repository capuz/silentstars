---
repo: "n64hub/mario-party-recomp"
name: "mario-party-recomp"
description: "AI-written static recompilation of Mario Party (N64, USA) for PC and the web. Bring your own ROM."
readmeQualityOk: true
url: "https://github.com/n64hub/mario-party-recomp"
homepage: "https://n64hub.com/mario-party/"
language: "C"
languages: ["C", "C++"]
languagePcts: [48, 28]
stars: 53
forks: 5
openIssues: 13
closedIssues: 126
watchers: 2
contributors: 5
recentReleases: 10
createdAt: "2026-10-26T19:37:34Z"
lastCommitAt: "2026-12-10T15:56:02Z"
lastReleaseAt: "2026-11-03T22:23:18Z"
status: "newborn"
tags: ["hidden_gem", "release_machine"]
healthScore: 98
undervaluedScore: 44
maintainers: ["amazingalek", "Fridolin86", "clintosfan"]
openGraphImageUrl: "https://opengraph.githubassets.com/29425abba8ba4b5bed583d5b76212507a260a1f3f656b96130b0f09302400f46/n64hub/mario-party-recomp"
---

# Mario Party: Recompiled

> **Made with AI.** Almost all of the code, documentation and tests in this repo were written by AI agents
> (Claude), directed and play-tested by a person. None of it is offered to the upstream projects it builds on, which
> don't take AI-written code.

A native PC port of the N64 *Mario Party* (USA), made by static recompilation
([N64Recomp](https://github.com/N64Recomp/N64Recomp) + [N64ModernRuntime](https://github.com/N64Recomp/N64ModernRuntime) +
[RT64](https://github.com/rt64/rt64), with [RecompFrontend](https://github.com/N64Recomp/RecompFrontend)'s launcher
and menus): the game's own MIPS code translated to C and run natively, with RT64 drawing it. The symbols come from the
[mariopartyrd/marioparty](https://github.com/mariopartyrd/marioparty) decompilation. It is not an emulator.

The repo holds no ROM, no asset from the game and no data extracted from it: you supply your own ROM, and nothing in
git or CI is made from one except the symbol names and addresses in `syms/`.
