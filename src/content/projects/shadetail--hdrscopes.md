---
repo: "Shadetail/HDRScopes"
name: "HDRScopes"
description: "Real-time video scopes for the live Windows HDR signal - waveform, histogram, vectorscope, CIE chromaticity"
readmeQualityOk: true
url: "https://github.com/Shadetail/HDRScopes"
language: "C++"
languages: ["C++"]
languagePcts: [86]
topics: ["color-grading", "dear-imgui", "directx11", "hdr", "vectorscope", "video-scopes", "waveform", "windows"]
stars: 19
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-08-15T15:10:17Z"
lastCommitAt: "2026-12-13T19:20:34Z"
lastReleaseAt: "2026-09-06T20:54:48Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "funded"]
healthScore: 70
undervaluedScore: 26
maintainers: ["Shadetail"]
openGraphImageUrl: "https://opengraph.githubassets.com/04c04a77009700c9f9329f85b338aad068df6e4b8ca62aca23c737e8bf379748/Shadetail/HDRScopes"
fundingLinks: ["GITHUB:https://github.com/Shadetail", "KO_FI:https://ko-fi.com/shadetaileagleshadow"]
---

# HDRScopes

**Real-time video scopes for the live Windows HDR signal.**
Waveform · Histogram · Vectorscope · CIE Chromaticity — reading the actual
scRGB FP16 pixels Windows composites to your display.

Traditional scopes live inside an NLE and only see that app's own timeline.
HDRScopes instead captures the Windows desktop itself (DXGI Desktop
Duplication, scRGB FP16 — the real composited HDR signal), so it can measure
what nothing else can: games, video players, YouTube in a browser, your own
code, another grading app such as Unreal Engine or Lightroom / Adobe Camera
Raw, or simply the desktop as a whole. If Windows draws it in HDR, HDRScopes
can put it on a scope — live, at ~110 FPS for a 4K capture.

  axis. Circles: the hover probe marking the pixel under the cursor.</i></sub>
