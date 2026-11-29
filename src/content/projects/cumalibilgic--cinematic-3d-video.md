---
repo: "cumalibilgic/cinematic-3d-video"
name: "cinematic-3d-video"
description: "Claude skill for making 3D-animation-style videos with Three.js, headless Chrome and ffmpeg"
readmeQualityOk: true
url: "https://github.com/cumalibilgic/cinematic-3d-video"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [79]
stars: 5
forks: 2
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 4
createdAt: "2026-11-08T11:48:48Z"
lastCommitAt: "2026-11-29T12:23:50Z"
lastReleaseAt: "2026-11-29T12:10:09Z"
status: "newborn"
tags: ["hidden_gem"]
healthScore: 88
undervaluedScore: 62
maintainers: ["cumalibilgic", "Ohualtex"]
openGraphImageUrl: "https://opengraph.githubassets.com/95e9bd0612fe2d700da893247d31f14b4ce828fd5e19832ab5415d1b30bc32ae/cumalibilgic/cinematic-3d-video"
---

# cinematic-3d-video

| Logo and title reveal | Product turntable | Camera fly-through |
|---|---|---|
|  |  |  |

A [Claude skill](https://docs.claude.com) that teaches Claude to make **3D-animation-style videos** (logo and title
reveals, product showcases, abstract motion graphics, camera fly-throughs) by writing a Three.js scene as code,
rendering it frame by frame in headless Chrome and encoding it with ffmpeg. A headless Blender path is included for
photoreal work.

Türkçe açıklama: [README.tr.md](https://github.com/cumalibilgic/cinematic-3d-video/blob/HEAD/README.tr.md)

```
scene.html (Three.js)  --window.seek(t)-->  scripts/render.mjs  -->  headless Chrome  -->  ffmpeg  -->  video.mp4
```

The renderer steps a virtual clock rather than recording in real time, so output is deterministic and heavy scenes
never stutter. It has **no npm dependencies**: Node 22+, ffmpeg and Chrome/Edge are all it needs.

## Install

**Claude Code** (skills live in a folder):
