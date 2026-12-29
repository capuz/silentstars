---
repo: "n64hub/mario-party-3-recomp"
name: "mario-party-3-recomp"
description: "AI-written static recompilation of Mario Party 3 (N64, USA) for PC and the web. Bring your own ROM."
readmeQualityOk: true
url: "https://github.com/n64hub/mario-party-3-recomp"
homepage: "https://n64hub.com/mario-party-3/"
language: "C++"
languages: ["C++", "C"]
languagePcts: [45, 37]
stars: 43
forks: 5
openIssues: 4
closedIssues: 128
watchers: 0
contributors: 4
recentReleases: 10
createdAt: "2026-10-26T22:07:24Z"
lastCommitAt: "2026-12-29T00:15:31Z"
lastReleaseAt: "2026-11-02T08:19:02Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 99
undervaluedScore: 47
maintainers: ["amazingalek"]
openGraphImageUrl: "https://opengraph.githubassets.com/ad089e7fe9fabd80a220b81adaf2687009eb8c84faf18c4175172903ec9a44b6/n64hub/mario-party-3-recomp"
---

# Mario Party 3: Recompiled

> **Made with AI.** Almost all of the code, documentation and tests in this repo were written by AI agents
> (Claude), directed and play-tested by a person. None of it is offered to the upstream projects it builds on, which
> don't take AI-written code.

A native PC port of the N64 *Mario Party 3* (USA), made by static recompilation
([N64Recomp](https://github.com/N64Recomp/N64Recomp) + [N64ModernRuntime](https://github.com/N64Recomp/N64ModernRuntime) +
[RT64](https://github.com/rt64/rt64), with [RecompFrontend](https://github.com/N64Recomp/RecompFrontend)'s launcher
and menus): the game's own MIPS code translated to C and run natively, with RT64 drawing it. The symbols come from the
[mariopartyrd/marioparty3](https://github.com/mariopartyrd/marioparty3) decompilation. It is not an emulator.

The repo holds no ROM, no asset from the game and no data extracted from it: you supply your own ROM, and nothing in
git or CI is made from one except the symbol names and addresses in `syms/`.
