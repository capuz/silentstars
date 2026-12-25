---
repo: "Zexyen/Moon-River"
name: "Moon-River"
description: "Unofficial static recompilation of Bayonetta 2. Builds the game on your PC from your own legally dumped copy. No game files, keys or SDK code included."
readmeQualityOk: true
url: "https://github.com/Zexyen/Moon-River"
language: "C"
languages: ["C"]
languagePcts: [75]
stars: 77
forks: 2
openIssues: 8
closedIssues: 47
watchers: 2
contributors: 4
recentReleases: 10
createdAt: "2026-11-25T02:23:06Z"
lastCommitAt: "2026-12-25T03:54:05Z"
lastReleaseAt: "2026-12-02T02:52:19Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 97
undervaluedScore: 37
maintainers: ["Zexyen", "Nyquis", "Xarishark"]
openGraphImageUrl: "https://opengraph.githubassets.com/1afba51d6c4d0bb404bfbda6dff3c10c249b4c67d9ba47e4164f1eb303f1c13e/Zexyen/Moon-River"
---

# Moon River

A static recompilation of **Bayonetta 2** (Nintendo Switch, version 1.2 / update v131072) for PC, built on the
[Affogato](https://github.com/Zexyen/Affogato) / [Witch Time](https://github.com/Zexyen/Witch-Time) Rust build system,
Vulkan renderer, and SDL3 + RmlUi launcher, incorporating Bayonetta 2's port specifics and fixes from
[B2recomp](https://github.com/K0NL/B2recomp).

The game's AArch64 executable is statically translated to C on your own PC from your own Switch dump, compiled with
Clang into a native shared library (`build/game.so` / `game.dll`), and run on a re-implemented Nintendo Switch system
layer (threads, filesystem, save journaling, SDL3 input & audio, Maxwell-to-SPIR-V Vulkan renderer, and in-game PC
settings panel).

**No copyrighted game code, game assets, Nintendo SDK code, firmware, or keys are included in this repository.**
Everything derived from your dump is generated locally into `targets/`, `build/`, `cache/`, `runtime/gen/`, and
`userdata/` (all gitignored).
