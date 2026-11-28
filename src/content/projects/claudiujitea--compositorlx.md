---
repo: "ClaudiuJitea/compositorLX"
name: "compositorLX"
description: "Native Linux port of Compositor — a layer-based raster image editor with masks, adjustments, and local subject removal."
readmeQualityOk: true
url: "https://github.com/ClaudiuJitea/compositorLX"
language: "C++"
languages: ["C++"]
languagePcts: [98]
topics: ["compositor", "image-editor", "linux", "qt"]
stars: 9
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 10
createdAt: "2026-09-20T06:56:51Z"
lastCommitAt: "2026-11-28T12:10:06Z"
lastReleaseAt: "2026-10-24T09:25:14Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 77
undervaluedScore: 51
maintainers: ["ClaudiuJitea"]
openGraphImageUrl: "https://opengraph.githubassets.com/7d7a14bd2e1da257d13ad7fc007fc81f37c6011ebd61949efc600a61e92d0a10/ClaudiuJitea/compositorLX"
---

Qt 6 port of <a href="https://github.com/robbietilton/Compositor">Compositor</a> for macOS. Free, local, and built for compositing.

## What's new

**0.7.6.2: smooth painting on large pictures.**
- Brush, Eraser, Clone Stamp, Healing, Blur, Smudge and Liquify no longer stutter: each dab takes under a millisecond.
- While you paint, the canvas redraws only what the stroke changed, at about 60 frames a second on a 24-megapixel picture.
- Gradient drags are twice as fast.
- Tool shortcuts (S for Clone Stamp, B, E…) work after typing in a number field.
- A clearer eyedropper cursor and icon.

**0.7.6: synced with macOS Compositor 1.7.6.**
- **Movie layers.** Import MOV and MP4 files, play them with sound, scrub them on the canvas, grab any frame as a still layer, and relink a moved movie. Projects link to the movie instead of copying it.
- **Softer brushes** at low hardness.
- **A compact GIF timeline** with a frame scrubber.
- **Solid toolbar pills** and clearer project tabs.
