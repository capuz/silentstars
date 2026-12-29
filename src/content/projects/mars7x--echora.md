---
repo: "Mars7x/echora"
name: "echora"
description: "Experimental native recompilation of The Legend of Zelda: Ocarina of Time (Nintendo Switch 2)"
readmeQualityOk: true
url: "https://github.com/Mars7x/echora"
language: "Rust"
languages: ["Rust"]
languagePcts: [100]
stars: 38
forks: 2
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 2
recentReleases: 0
createdAt: "2026-11-06T01:55:32Z"
lastCommitAt: "2026-12-29T10:28:24Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 90
undervaluedScore: 33
maintainers: ["Mars7x"]
openGraphImageUrl: "https://opengraph.githubassets.com/72c9d84eae03a4912f339680926a19664240c65956dd30c2cd8b791db38353c6/Mars7x/echora"
---

Echora reads your own copy of the game, translates its ARM code into Rust
and builds it for your PC. The first build takes about an hour. After that,
the launcher opens the game directly.

I work on Echora in my spare time, with help from AI. It runs on x86-64
Linux and uses [Skaera 0.1.0](https://github.com/Mars7x/echora/blob/HEAD/docs/design.md) for the launcher,
Vulkan for graphics and PipeWire for sound.

## Status

You can start a new game, load a save and walk through Kokiri Forest into
the village. **Expect slowdowns, rendering errors and occasional hangs or
crashes.** A full playthrough is still unverified. Please hold off on
reporting gameplay bugs for now.

The opening movie reaches 60 pictures per second. A recent
[opening forest test](https://github.com/Mars7x/echora/blob/HEAD/docs/research.md#opening-forest-cross-check)
averaged 28.5 FPS before the player gains control. On a longer
[forest route](https://github.com/Mars7x/echora/blob/HEAD/docs/limitations.md#direct-launch-on-wayland), a Ryzen 7
5800X3D and Radeon RX 9070 XT averaged 14.96 FPS, or 17.14 FPS with
profile feedback.
