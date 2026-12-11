---
repo: "lastlos/drip"
name: "drip"
description: "A wine drip that finds and installs missing runtimes (WebView2, Visual C++, .NET, DirectX…) for Windows programs under Wine and Proton"
readmeQualityOk: true
url: "https://github.com/lastlos/drip"
language: "Rust"
languages: ["Rust"]
languagePcts: [99]
topics: ["appimage", "egui", "linux-gaming", "proton", "protontricks", "rust", "steam-deck", "wine", "winetricks"]
stars: 9
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 5
createdAt: "2026-12-07T19:17:53Z"
lastCommitAt: "2026-12-11T19:55:00Z"
lastReleaseAt: "2026-12-11T19:56:12Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 79
undervaluedScore: 22
maintainers: ["lastlos"]
openGraphImageUrl: "https://opengraph.githubassets.com/b4aa740aed1b6a0858c1db90e4af702886819524552eae59e6a610f747551cd8/lastlos/drip"
---

A Windows game or app under Wine or Proton opens to a black screen, a blank window or an error dialog. Often the cause is a missing runtime, such as WebView2, Visual C++, .NET or d3dx9.

DRIP finds the missing runtime. It reads the program's files without running it, or watches its error output while it runs. It also finds the program's Wine prefix and the Wine or Proton build that created that prefix. You confirm the plan, and DRIP installs the runtime with that same build.
