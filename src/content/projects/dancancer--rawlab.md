---
repo: "dancancer/RawLab"
name: "RawLab"
description: "Open-source native RAW, X3F & HDR darkroom across macOS, Windows, iOS & Android — one C++17 GPU core with open-source film simulation & optics, DCP profiles, local masks, Spot Heal, wide-gamut 16-bit export, AI denoise, Sony Wi-Fi tether & MCP."
readmeQualityOk: true
url: "https://github.com/dancancer/RawLab"
homepage: "https://raw-lab.io"
language: "C++"
languages: ["C++", "Swift"]
languagePcts: [35, 23]
topics: ["android", "color-grading", "cpp17", "dcp", "direct3d11", "film-simulation", "hdr", "ios", "jetpack-compose", "lut"]
stars: 197
forks: 12
openIssues: 11
closedIssues: 159
watchers: 0
contributors: 3
recentReleases: 6
createdAt: "2026-09-27T02:34:47Z"
lastCommitAt: "2026-12-28T13:51:11Z"
lastReleaseAt: "2026-10-10T13:15:44Z"
status: "thriving"
tags: ["solo_builder", "release_machine"]
healthScore: 99
undervaluedScore: 35
maintainers: ["dancancer"]
openGraphImageUrl: "https://opengraph.githubassets.com/c66e92e76754bb8bcb66bf6e3e2abbf1f149973af12b06b54b1643a471050810/dancancer/RawLab"
---

Open-source native darkroom for camera RAW, Sigma X3F &amp; HDR photos — film simulation, optics, DCP profiles, local masks, Spot Heal, wide-gamut 16-bit export, GPU AI denoise, Sony Wi-Fi tethering &amp; MCP.<br>
  One shared C++17 GPU engine (Metal · Direct3D 11 · OpenGL ES 3.1) across macOS, Windows, iPhone, iPad &amp; Android.

## Why RawLab

- **Four native clients, one bit-consistent C++17 core.** SwiftUI/AppKit (macOS), WPF (Windows), SwiftUI (iOS/iPadOS), and Jetpack Compose (Android) share Metal, Direct3D 11, and OpenGL ES 3.1 compute backends with automatic CPU fallback.
- **RAW Processing v4, HDR & wide-gamut color science.** Develops Bayer/X-Trans RAW, Sigma Foveon X3F, Apple ProRAW, gain-map HDR, and 16-bit PNG/TIFF with Processing v4 (`rawlab/4/standard`), scene-linear DCP input profiles, Tone Curve v2, Color Grading v2, and ICC-embedded `sRGB` / `Display P3` / `Adobe RGB (1998)` / `ProPhoto RGB` export.
