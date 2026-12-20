---
repo: "Mars7x/echora"
name: "echora"
description: "Experimental native recompilation of The Legend of Zelda: Ocarina of Time (Nintendo Switch 2)"
readmeQualityOk: true
url: "https://github.com/Mars7x/echora"
language: "Rust"
languages: ["Rust"]
languagePcts: [100]
stars: 39
forks: 2
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 2
recentReleases: 0
createdAt: "2026-11-06T01:55:32Z"
lastCommitAt: "2026-12-20T14:51:34Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 89
undervaluedScore: 33
maintainers: ["Mars7x"]
openGraphImageUrl: "https://opengraph.githubassets.com/e115736b7c13fb49f55b4ecaef196595a691654e75534764cb4633cfa073c32f/Mars7x/echora"
---

# Echora

Echora is a native recompilation of the Nintendo Switch 2 release of *The
Legend of Zelda: Ocarina of Time*. Rather than emulating the console, it
translates the game's ARM code into Rust ahead of time, compiles it to native
code, and runs it on a reimplementation of the Switch's operating system and
graphics.

> **Caution**
>
> Echora reaches early gameplay on Linux. It runs well below full speed in
> the forest and can hang, crash or render incorrectly. Manual Linux runs
> have loaded an existing save and played into the village. Please do not report
> gameplay problems as bugs for now.

Echora is a personal project that I build for my own enjoyment, thus there may be periods I am not working on it, usually due to university. It doesn't
include any game code, assets or keys, so you'll need your own copy of the
game.

> **Important**
>
> Echora is made with the help of AI.

## Status

Echora runs the game's code with its own shader translator and plays the
game's audio. The opening movie runs above 60 FPS, and the first 3D scene
runs at about 23 FPS by default and about 26 FPS with the faster code
generation that is still opt-in.

What works today:
