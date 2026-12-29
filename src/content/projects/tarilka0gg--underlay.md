---
repo: "tarilka0gg/underlay"
name: "underlay"
description: "Terminal pictures in two layers: letters on top, Braille dots or half-size ASCII drawn under them with kitty graphics. Rust library + viewer."
readmeQualityOk: true
url: "https://github.com/tarilka0gg/underlay"
language: "Rust"
languages: ["Rust"]
languagePcts: [99]
stars: 14
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 2
createdAt: "2026-12-12T18:00:12Z"
lastCommitAt: "2026-12-29T10:29:15Z"
lastReleaseAt: "2026-12-23T11:07:03Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 89
undervaluedScore: 46
maintainers: ["tarilka0gg", "masodommel"]
openGraphImageUrl: "https://opengraph.githubassets.com/43bcbf5ba10980a7a2444d607395d2c4a52c02a70b740a28c95b2b117e453cbe/tarilka0gg/underlay"
---

# underlay

Terminal pictures in two layers: **letters on top, a finer picture under them.**

ASCII art reads badly because one letter per cell is too coarse for shapes. underlay
keeps the letters on top, where they stay crisp, and draws a second picture **under**
the text with kitty graphics (`z=-1`): Braille-style dots, half-size ASCII (2x2 small
letters per cell) or big dim letters. The layer is drawn at the terminal's own cell
size, so the terminal shows it unscaled.

| over-mini | edge-mini | edge-braille |
|---|---|---|
|  |  |  |

It is a Rust library and a viewer (`underlay`) for images, animations (GIF, PNG, WebP) and video.
It started in [mcli](https://github.com/tarilka0gg/mcli), whose cover art uses it.
