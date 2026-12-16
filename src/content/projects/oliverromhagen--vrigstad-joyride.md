---
repo: "OliverRomhagen/vrigstad-joyride"
name: "vrigstad-joyride"
description: "Open-world driving game and 3D map of Vrigstad, Sweden, in a single HTML file"
readmeQualityOk: true
url: "https://github.com/OliverRomhagen/vrigstad-joyride"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [91]
stars: 8
forks: 3
openIssues: 781
closedIssues: 182
watchers: 0
contributors: 9
recentReleases: 10
createdAt: "2026-11-12T09:50:39Z"
lastCommitAt: "2026-12-16T08:48:15Z"
lastReleaseAt: "2026-12-09T12:35:20Z"
status: "newborn"
tags: ["needs_contributors", "hidden_gem", "release_machine"]
healthScore: 82
undervaluedScore: 53
maintainers: ["MikaelJohnAndersson", "OliverRomhagen", "Claude-Ohlson"]
openGraphImageUrl: "https://opengraph.githubassets.com/138a7ceb375ca2f9dd86507f9b780f0dbe803357c5b1d2cb26433b4e76f67307/OliverRomhagen/vrigstad-joyride"
---

# Vrigstad Joyride

A small open-world driving game set in the real village of Vrigstad, Sweden (57.3555° N, 14.4756° E), plus the 3D map it grew out of. Everything runs in the browser from a single HTML file.

- **The game** (`src/index.html`): walk around, steal a Volvo 240, a Saab 900, an EPA-traktor or a tractor, and outrun the police.
- **The map** (`src/map.html`) is an interactive 3D terrain model of the same 2.6 × 2.35 km area.

The teaser and poster are rendered from the game itself by the scripts in `tools/trailer/` (`npm install` in the repo root and in `tools/trailer/`, then `npm run trailer` and `npm run poster`; needs Node and Chrome). `npm run timelapse` there renders `media/timelapse.mp4`: the same police chase in every release (the `v*` tags) and then today's game, cut fast between cameras, to show how it grew.

## Play

Play it at https://vrigstad-joyride.se/play/, or run `npm install && npm run build && npm run preview` and open the address it prints. It needs WebGL. Opening `dist/play/index.html` from disk doesn't work: the browser won't load the fonts and models beside it over `file://`.
