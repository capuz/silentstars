---
repo: "Kohei-Wada/ttymap"
name: "ttymap"
description: "Fly a 3D map of the whole Earth in your terminal, drawn in Unicode Braille. Rust, with Lua plugins."
readmeQualityOk: true
url: "https://github.com/Kohei-Wada/ttymap"
language: "Rust"
languages: ["Rust"]
languagePcts: [88]
topics: ["rust", "tui", "lua", "plugin-system", "game", "map", "openstreetmap", "3d", "braille", "flight-simulator"]
stars: 150
forks: 11
openIssues: 1
closedIssues: 271
watchers: 0
contributors: 4
recentReleases: 6
createdAt: "2026-04-14T13:49:38Z"
lastCommitAt: "2026-12-16T09:10:12Z"
lastReleaseAt: "2026-12-14T10:29:56Z"
status: "thriving"
tags: ["solo_builder", "release_machine"]
healthScore: 100
undervaluedScore: 39
maintainers: ["Kohei-Wada"]
openGraphImageUrl: "https://opengraph.githubassets.com/9368495d0007df993bc21607c5587c65c1a3d44e3dd3bc83ceaafedf27983694/Kohei-Wada/ttymap"
---

# ttymap

**Terminal-native scriptable globe.** Mapbox Vector Tiles rendered as Unicode Braille with ANSI 256-color (24-bit where the terminal draws it), on top of a first-class Lua plugin runtime — real-time data overlays, animated camera tours, scientific computations, and a control socket that lets a script or an AI agent drive the camera — a programmable canvas for spatial data.

> ⚠️ **Work in progress.** Stable enough to use daily, but APIs (CLI flags, Lua surface, config schema) may change without notice during the WIP phase.

https://github.com/user-attachments/assets/92e9470f-df3a-4659-81f1-310ac50f619b

3D view: Shinjuku, then Tokyo Skytree (`vhs vhs/3d.tape`):

https://github.com/user-attachments/assets/d2d3e069-982f-42fb-9e12-7dec38f371cb

Flight: take off over Lake Kawaguchi, bank past Mt. Fuji, then into the cockpit (`vhs vhs/flight.tape`):

https://github.com/user-attachments/assets/50ab00f2-7efe-4e6a-9f67-a273d54fc257

Mt. Fuji in the 3D view, from Fujikawaguchiko facing S 200°: terrain out to the horizon, with the compass:

Haneda Airport in the 3D view, facing north-west, with the aircraft plugin's live markers and window:
