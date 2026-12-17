---
repo: "Dot-Fun/led-mapping"
name: "led-mapping"
description: "Multi-camera, multi-controller 3D WLED mapping and spatial effect studio (Ternary ECC, sparse BA, Android/macOS fleet, Rust DDP). Built by dotfun."
readmeQualityOk: true
url: "https://github.com/Dot-Fun/led-mapping"
homepage: "https://www.dotfun.co"
language: "Python"
languages: ["Python"]
languagePcts: [76]
topics: ["3d-mapping", "computer-vision", "ddp", "dotfun", "esp32", "led-mapping", "wled"]
stars: 10
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 1
createdAt: "2026-11-27T06:08:36Z"
lastCommitAt: "2026-12-17T05:29:25Z"
lastReleaseAt: "2026-12-12T03:05:46Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 90
undervaluedScore: 50
maintainers: ["alvinycheung"]
openGraphImageUrl: "https://opengraph.githubassets.com/27731044c3c807a559e46e4d721fd1a96fc531fda759741555e6c74db32a091d/Dot-Fun/led-mapping"
---

# 3D Multi-Camera WLED Mapping Studio

Mapping randomly strung LEDs in 3D usually turns into a weekend of pain. You light one pixel at a time, wait ten minutes per camera angle, lose half the string to window reflections, and start over from scratch the first time a strand shifts or you plug in another box.

This repo skips all of that. Point whatever cameras you already own—iPhones, Android phones, MacBooks, USB 4K webcams—at any number of stock ESP32 WLED controllers on your network. Each scan round encodes every LED in ~2 seconds using a DC-balanced ternary error-correcting code over $\mathrm{GF}(3)$, strips out reflections with Strip Viterbi DP, solves true 3D coordinates with hardened multi-round bundle adjustment, patches living scenes in seconds without disturbing untouched lights, and drives every controller in lockstep as one 3D canvas over UDP DDP (`:4048`).

We built it at [dotfun](https://www.dotfun.co) to map living rooms, staircases, whole houses, and trees in the woods without buying proprietary hardware or flashing custom WLED firmware.

---
