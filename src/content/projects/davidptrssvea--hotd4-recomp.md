---
repo: "davidptrssvea/HOTD4-recomp"
name: "HOTD4-recomp"
description: "A recomp of The House of The Dead 4 Arcade version with thropies, Chapter selection, Sinden and mouse support, 4k and more."
readmeQualityOk: true
url: "https://github.com/davidptrssvea/HOTD4-recomp"
language: "C"
languages: ["C"]
languagePcts: [75]
stars: 86
forks: 4
openIssues: 21
closedIssues: 39
watchers: 2
contributors: 1
recentReleases: 10
createdAt: "2026-11-17T11:51:41Z"
lastCommitAt: "2026-12-22T10:37:35Z"
lastReleaseAt: "2026-11-18T16:35:12Z"
status: "thriving"
tags: ["solo_builder", "release_machine", "under_pressure"]
healthScore: 72
undervaluedScore: 33
maintainers: ["davidptrssvea"]
openGraphImageUrl: "https://opengraph.githubassets.com/fc4c55718ecab17cd0229d4d4d898440874526518f256e8e78f97cf8f0c9121f/davidptrssvea/HOTD4-recomp"
discussionCount: 0
---

# HOTD4 Local Builder

**Windows OpenXR setup.** Select **Yes** when Setup asks to build the optional VR version. If the MINGW64 SDK is missing, Setup downloads the archived MSYS2 OpenXR SDK 1.1.62-1, verifies its size and SHA-256, and installs it in the builder's isolated toolchain. A complete existing SDK is reused. For desktop only, select **No**. Playing in VR requires a compatible headset and an active OpenXR runtime.

## Windows portable build tools

- **Standard** keeps the build tools and Setup logs in %LOCALAPPDATA%\HOTD4-Builder.
- **Portable installation** keeps them in HOTD4-PC\HOTD4-Builder by default.
- **Shared Portable** uses HOTD4-Builder beside the game folder. HOTD4, Special and EX can reuse one toolchain when their installation folders have the same parent. Run one Setup or update at a time.

Setup remembers the choice in the portable game folder. Updates resolve it relative to the current location. Move the shared folder with your games to reuse it on another drive. Only share tools between installations you trust.

Existing portable installations without a saved choice use the cache inside the installation on the next build.
