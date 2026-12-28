---
repo: "OliverRomhagen/vrigstad-joyride"
name: "vrigstad-joyride"
description: "Open-world driving game and 3D map of Vrigstad, Sweden, in a single HTML file"
readmeQualityOk: true
url: "https://github.com/OliverRomhagen/vrigstad-joyride"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [92]
stars: 8
forks: 3
openIssues: 1302
closedIssues: 446
watchers: 0
contributors: 10
recentReleases: 10
createdAt: "2026-11-12T09:50:39Z"
lastCommitAt: "2026-12-28T13:55:32Z"
lastReleaseAt: "2026-12-09T12:35:20Z"
status: "newborn"
tags: ["needs_contributors", "hidden_gem", "release_machine"]
healthScore: 84
undervaluedScore: 54
maintainers: ["MikaelJohnAndersson", "AxelTidehorn", "OliverRomhagen"]
openGraphImageUrl: "https://opengraph.githubassets.com/138a7ceb375ca2f9dd86507f9b780f0dbe803357c5b1d2cb26433b4e76f67307/OliverRomhagen/vrigstad-joyride"
---

# Vrigstad Joyride

A small open-world driving game set in the real village of Vrigstad, Sweden (57.3555° N, 14.4756° E), plus the 3D map it grew out of. Everything runs in the browser from a single HTML file.

- **The game** (`/play/`): walk around, steal a Volvo 240, a Saab 900, an EPA-traktor or a tractor, and outrun the police.
- **The map** (`/play/map.html`) is an interactive 3D terrain model of the same 2.6 × 2.35 km area.

The teaser and poster are rendered from the game itself by the scripts in `tools/trailer/` (`pnpm install` in the repo root and in `tools/trailer/`, a pnpm project of its own, then `pnpm run trailer` and `pnpm run poster` there, and `pnpm run share-card` for the 1200×630 picture a shared link shows; needs Node and Chrome). Without Google Chrome, set `CHROME` to Playwright's Chromium (`~/Library/Caches/ms-playwright/chromium-*/chrome-mac-arm64/Google Chrome for Testing.app/Contents/MacOS/Google Chrome for Testing`). `pnpm run release-trailer` renders `media/release-v0.1.0.mp4` and its gif, a cut of what a release brings (`tools/trailer/release-shots.js`, whose `VERSION` names the release).
