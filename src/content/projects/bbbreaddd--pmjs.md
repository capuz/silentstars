---
repo: "bbbreaddd/pmjs"
name: "pmjs"
description: "A native runtime for RPG Maker MV/MZ games"
readmeQualityOk: true
url: "https://github.com/bbbreaddd/pmjs"
language: "JavaScript"
languages: ["JavaScript", "C++"]
languagePcts: [68, 27]
topics: ["arm64", "rpg-maker-mv", "rpg-maker-mz"]
stars: 6
forks: 4
openIssues: 0
closedIssues: 5
watchers: 1
contributors: 3
recentReleases: 10
createdAt: "2026-09-13T07:35:04Z"
lastCommitAt: "2026-12-01T11:55:33Z"
lastReleaseAt: "2026-11-04T04:58:45Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 100
undervaluedScore: 72
maintainers: ["bbbreaddd"]
openGraphImageUrl: "https://opengraph.githubassets.com/c2ab4bd29f90d76da9644acf1b8345a557cbc759c6235c16e472160c94719a74/bbbreaddd/pmjs"
---

# PMJS

A native runtime for RPG Maker MV/MZ games

This project started because I wanted to run In Stars and Time on my RG35XX Plus, but there didn't seem to be any easy way to do it. I started trying to get Electron working on it, but Electron sucked so I just made my own runtime that runs it natively, without a browser.

PMJS runs the game's original JavaScript through Node.js, including its engine and plugins. Native code handles rendering, audio, input, and other work that would normally go through the browser. Compatibility layers connect the two, with patches where a game needs them. The aim is to preserve the game's logic and behavior while making it practical to run on low-end hardware.

[Building](https://github.com/bbbreaddd/pmjs/blob/HEAD/docs/BUILDING.md) · [Releases](https://github.com/bbbreaddd/pmjs/releases)

## Run a game

On the target device, run from the copied runtime directory:

```sh
./bin/pmjs /path/to/game
```

## Contribution

The native host lives in `src/`. JavaScript compatibility layers live in `js/`. Startup and process management live in `runner/`.

Run the JavaScript tests with:

```sh
npm test
```
