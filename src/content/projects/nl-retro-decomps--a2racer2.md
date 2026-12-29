---
repo: "NL-Retro-Decomps/a2racer2"
name: "a2racer2"
description: "Matching decompilation of A2 Racer II (Davilex, 1998, Windows) in C++ (Visual C++ 5.0), with a C/SDL2/OpenGL port to Linux and WebAssembly. Needs your own copy of the game."
readmeQualityOk: true
url: "https://github.com/NL-Retro-Decomps/a2racer2"
homepage: "https://nl-retro-decomps.github.io/a2racer2/"
language: "C++"
languages: ["C++", "C"]
languagePcts: [57, 33]
topics: ["c", "emscripten", "game-port", "opengl", "racing-game", "retro-gaming", "reverse-engineering", "sdl2", "webassembly", "davilex"]
stars: 12
forks: 3
openIssues: 0
closedIssues: 1
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-10-22T19:14:36Z"
lastCommitAt: "2026-12-29T15:43:06Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 100
undervaluedScore: 56
maintainers: ["berobloom"]
openGraphImageUrl: "https://opengraph.githubassets.com/839053888e74b12883c358ddd39810e11920202f6961b83b70b0bef0a2c5af20/NL-Retro-Decomps/a2racer2"
---

# A2 Racer II

| Matching | Port | Progress |
|---|---|---|
| 1644 of 1662 functions (98.9%) of `spel.dat`, 300 of 307 (97.7%) of `menu.dat` | [Play in the browser](https://a2racer2.beroports.nl/) | [`spel.dat`](https://nl-retro-decomps.github.io/a2racer2/progress/SPELPROGRESS.HTML) · [`menu.dat`](https://nl-retro-decomps.github.io/a2racer2/progress/MENUPROGRESS.HTML) |

> **Important**
>
> **The game is not included.** You need your own copy of A2 Racer II. Nothing here changes or redistributes the original files.

A study of the 1998 Windows racing game **A2 Racer II** (Davilex; the Dutch release, v1.01): its race program in C++, rebuilt to the same bytes, and a port in C that plays the whole game on Linux and in the browser.

The matching half rebuilds the C++ of `spel.dat`, the renamed race program, function by function. The research notes say how the original works, from its binaries and from running it under Wine.

The port is a new engine in C (SDL2, OpenGL) that reads the original game data unchanged. It has the intro video, the menu, the races, the results and the ending. The same sources build for the web with Emscripten.
