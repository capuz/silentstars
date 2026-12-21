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
stars: 59
forks: 7
openIssues: 21
closedIssues: 55
watchers: 1
contributors: 4
recentReleases: 1
createdAt: "2026-10-08T02:07:49Z"
lastCommitAt: "2026-12-21T11:03:12Z"
lastReleaseAt: "2026-10-08T03:59:14Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 88
undervaluedScore: 38
maintainers: ["github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/082c047419862446246e017166675d46304a90ce1d30546170eb61e34c353b6c/daijro/openplayground"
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
