---
repo: "bhouston/hdrify"
name: "hdrify"
description: "Read/write HDR, EXR and UltraHDR JPGs (Gain maps), includes tone mapping and color space support."
readmeQualityOk: true
url: "https://github.com/bhouston/hdrify"
homepage: "https://hdrify.ben3d.ca/"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [94]
topics: ["cli", "conversion", "exr", "hdr", "jpg", "tonemapping", "gainmaps", "colorspace", "rec2020", "srgb"]
stars: 47
forks: 3
openIssues: 23
closedIssues: 144
watchers: 0
contributors: 2
recentReleases: 3
createdAt: "2026-02-10T02:18:06Z"
lastCommitAt: "2026-12-28T13:35:22Z"
lastReleaseAt: "2026-11-10T04:38:15Z"
status: "thriving"
tags: ["solo_builder", "needs_contributors", "hidden_gem", "under_pressure"]
healthScore: 93
undervaluedScore: 56
maintainers: ["bhouston"]
openGraphImageUrl: "https://opengraph.githubassets.com/d819a2b62a5549ec94fe0027941fa9f9bab026190539fa77595fe2924cf78ad9/bhouston/hdrify"
---

# HDRify

> Read and write EXR, HDR, and Ultra HDR images in pure JavaScript.

- 📦 Pure JavaScript, No Native Bindings
- 🌐 Node.js, Browsers, and Web Workers
- 🗜️ All Major EXR Compressions
- 📸 Adobe and Ultra HDR Gain Maps
- 🎨 Four Built-in Tone Mappers
- 🔷 Full TypeScript Support

HDRify reads and writes HDR (Radiance RGBE), EXR (OpenEXR), and JPEG with gain maps (JPEG-R / Ultra HDR) in pure JavaScript. It has no native bindings and works in Node.js and browsers.

Every reader returns a shared `HdrifyImage` (float RGBA pixels) and every writer accepts it, so converting between formats is a read followed by a write.
