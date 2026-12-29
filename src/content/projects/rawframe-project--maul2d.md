---
repo: "Rawframe-Project/maul2d"
name: "maul2d"
description: "Deterministic 2D physics engine: bit-exact rollback, record/replay, particle fluids. C17, zero dependencies, MIT."
readmeQualityOk: true
url: "https://github.com/Rawframe-Project/maul2d"
homepage: "https://rawframe-project.github.io/maul2d/"
language: "C"
languages: ["C"]
languagePcts: [94]
topics: ["c", "physics-engine", "2d", "c17", "deterministic", "fluid-simulation", "game-physics", "netcode", "rollback", "game-development"]
stars: 7
forks: 2
openIssues: 11
closedIssues: 181
watchers: 0
contributors: 1
recentReleases: 10
createdAt: "2026-07-03T08:09:42Z"
lastCommitAt: "2026-12-29T08:03:21Z"
lastReleaseAt: "2026-11-01T00:38:58Z"
status: "thriving"
tags: ["hidden_gem", "release_machine", "under_pressure"]
healthScore: 97
undervaluedScore: 69
maintainers: ["siracozmen01", "rawframe-release[bot]", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/a63b265b49bb5180c31f086f4de65d61da24c5fe59cf3250dda8543e1addd69d/Rawframe-Project/maul2d"
discussionCount: 0
---

Same inputs, same bits, on every platform and at every thread count.<br>
Written in C. No dependencies. MIT.</p>

The physics is flat, as in any 2D game: things move left, right, up and down, and turn. Only the drawing has depth, which Blender adds.

One world holds all of it: 15 of 98 joints break under the load, wagons roll on sprung wheels, and 6,300 water particles take the fall. Maul2D saved a snapshot at every tick, then ran time backward by restoring them. STATE is a hash of the world, and every restored one matches the original. Every clip on this page is a real run.

## See it move

## 3,300 balls, one answer

These steel balls were dropped once to see where each one lands, then most of them were blackened and all were dropped again. The first run used one thread, the second used eight, and every ball landed in the same place.

That is what determinism gives you: send inputs over the network instead of positions, replay a match from a recording, and check a player's result on your server.
