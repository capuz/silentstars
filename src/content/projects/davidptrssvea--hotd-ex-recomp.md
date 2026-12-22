---
repo: "davidptrssvea/HOTD-EX-recomp"
name: "HOTD-EX-recomp"
description: "Recomp of HOTD EX - A spin off from the main HOTD-games"
readmeQualityOk: true
url: "https://github.com/davidptrssvea/HOTD-EX-recomp"
language: "C"
languages: ["C", "Python"]
languagePcts: [65, 30]
stars: 18
forks: 0
openIssues: 2
closedIssues: 0
watchers: 1
contributors: 1
recentReleases: 10
createdAt: "2026-11-23T10:07:19Z"
lastCommitAt: "2026-12-22T10:37:48Z"
lastReleaseAt: "2026-11-25T20:31:28Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 68
undervaluedScore: 28
maintainers: ["davidptrssvea"]
openGraphImageUrl: "https://opengraph.githubassets.com/c8b4f2d0a28006a74f29eefae05bf762defd787087eee2df165d9e97bb28c417/davidptrssvea/HOTD-EX-recomp"
---

# The House of the Dead EX Windows Local Builder

## Windows portable build tools

- **Standard** keeps the build tools and Setup logs in %LOCALAPPDATA%\HOTDEX-Builder.
- **Portable installation** keeps them in HOTDEX-PC\HOTDEX-Builder by default.
- **Shared Portable** uses HOTD4-Builder beside the game folder. HOTD4, Special and EX can reuse one toolchain when their installation folders have the same parent. Run one Setup or update at a time.

Setup remembers the choice in the portable game folder. Updates resolve it relative to the current location. Move the shared folder with your games to reuse it on another drive. Only share tools between installations you trust.

Existing portable installations without a saved choice use the cache inside the installation on the next build. To choose shared storage, run Setup with the original dump and select the existing installation folder. Changing location does not move or delete an old cache. Missing tools are downloaded on the next build. The cache is optional for playing.

For unattended Setup use -Portable or -BuilderMode Shared. An explicit -ToolchainPath overrides the toolchain for that run only.
