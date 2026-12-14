---
repo: "daijro/openplayground"
name: "openplayground"
description: "Multiplayer Adobe, Microsoft Office, Autodesk, FL Studio, & much more for free in your browser. Updated every hour"
readmeQualityOk: true
url: "https://github.com/daijro/openplayground"
homepage: "https://playground.daijro.dev"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [86]
stars: 56
forks: 5
openIssues: 15
closedIssues: 54
watchers: 1
contributors: 3
recentReleases: 1
createdAt: "2026-10-08T02:07:49Z"
lastCommitAt: "2026-12-14T10:03:29Z"
lastReleaseAt: "2026-10-08T03:59:14Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 96
undervaluedScore: 39
maintainers: ["github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/05987717750c2f558b498e7f1bdd1a4922afa26490ad34197eec8b4500d8a316/daijro/openplayground"
---

# OpenPlayground

Use open-source, clean-room alternatives to popular creative and office apps, by [ArtCraft](https://github.com/storytold) and others, in your browser.

Releases are fetched every hour.

> **Note**
>
> Note: Hardware accelerated GPU is highly recommended!

---

## Optimizations

- Apps are recompiled with -O3 & SIMD acceleration
- WASM files compressed with gzip for faster load time
- Compile shaders in the background to prevent hanging
- Render viewers on the page's own GPU instead of in background workers
- Video frames are copied straight to the GPU as YUV & skips late frames so stacked clips play smoother
- Preload neighboring photos in background workers so LightCraft and LightCraft Classic don't freeze

## Features

- [Community plugins](https://github.com/akkk09/artcraft-store) integration
- Support for reading your system's fonts
- Dark theme follows your system preference
- Workaround to enable clipboard access
- In browser file explorer & file menu (draggable into your apps)

## Real time collaboration

Work alongside others, in every app:

https://github.com/user-attachments/assets/5ac6496a-4166-4658-b998-c0fd142a35c6
