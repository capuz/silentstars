---
repo: "sov87/hdr-larp"
name: "hdr-larp"
description: "fixes hdr for larp and associated forks"
readmeQualityOk: true
url: "https://github.com/sov87/hdr-larp"
language: "C++"
languages: ["C++"]
languagePcts: [83]
stars: 21
forks: 2
openIssues: 2
closedIssues: 1
watchers: 1
contributors: 2
recentReleases: 7
createdAt: "2026-12-07T02:28:04Z"
lastCommitAt: "2026-12-11T19:58:00Z"
lastReleaseAt: "2026-12-08T21:02:52Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 86
undervaluedScore: 20
maintainers: ["sov87", "beefsugar"]
openGraphImageUrl: "https://opengraph.githubassets.com/b45d9313051430f28be858da67d23f341f1714115b19a02a12218d300c5bb618/sov87/hdr-larp"
---

# hdr-larp

A **ReShade 6.8+** add-on (`larp-hdr.addon64`) that unlocks and fixes native **HDR10 / scRGB** rendering for **`larp`** and **`larp`-based forks** (including `larp-dilih` and other D3D12 forks).

> **Note:** No ReShade binaries (`dxgi.dll`) or third-party shader packs are bundled in this repository or its releases. Please download **ReShade 6.8.0 (with full add-on support)** directly from [reshade.me](https://reshade.me/).

---

## Features

- **Native HDR10 / scRGB Unlock (Cross-Fork):** Dynamically locates `larp`'s `XDisplayTryEnableHdrMode` vtable via constant Xbox GDK GUIDs — no custom `larp.exe` fork required. Reports accurate Windows HDR display capabilities (preserving `0.0000` nits for OLEDs) and automatically steps aside if the host fork already enables HDR natively (`LARP_HDR=1`).
- **ReShade HDR10 Overlay & Analysis Fix:** Configures `DXGI_COLOR_SPACE_RGB_FULL_G2084_NONE_P2020` (HDR10) or `DXGI_COLOR_SPACE_RGB_FULL_G10_NONE_P709` (scRGB) and updates ReShade's internal swapchain color space state before runtime initialization, preventing pure-black ReShade menus and enabling accurate HDR10 analysis tools.
