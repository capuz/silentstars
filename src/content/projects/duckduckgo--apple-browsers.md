---
repo: "duckduckgo/apple-browsers"
name: "apple-browsers"
description: "DuckDuckGo iOS & macOS browsers"
readmeQualityOk: true
url: "https://github.com/duckduckgo/apple-browsers"
homepage: "https://duckduckgo.com/app"
language: "Swift"
languages: ["Swift"]
languagePcts: [92]
topics: ["browsers", "duckduckgo", "ios", "macos"]
stars: 283
forks: 93
openIssues: 3
closedIssues: 57
watchers: 23
contributors: 89
recentReleases: 0
createdAt: "2024-12-16T03:14:59Z"
lastCommitAt: "2026-12-09T17:11:08Z"
lastReleaseAt: "2025-02-20T06:45:11Z"
status: "thriving"
tags: []
healthScore: 98
undervaluedScore: 42
maintainers: ["jotaemepereira", "daxmobile", "daxtheduck"]
openGraphImageUrl: "https://opengraph.githubassets.com/f5fe14c7d71caf99f5db1152f50aeec8058e6cbcc58cf94d334d401ea415ffc3/duckduckgo/apple-browsers"
---

# DuckDuckGo Apple Browsers

This repo contains the source code for the DuckDuckGo iOS and macOS browsers, and the libraries that are shared between them to provide cross-platform features.

## Building

### Submodules

We use submodules, so you will need to bring them into the project in order to build and run it:

Run `git submodule update --init --recursive`

### External contributors: Duck Sans package

The project depends on a private `DuckSansFont` Swift package that ships our licensed Duck Sans typeface. The repository is private, so building a fork without access will fail at SPM resolution. To build as an external contributor, remove the package before building:

1. Open `iOS/DuckDuckGo-iOS.xcodeproj` (or the workspace) in Xcode.
2. Select the project in the Project Navigator, then open the **Package Dependencies** tab.
3. Select **DuckSansFont** and click the **−** button to remove it. The app will fall back to the system font at runtime.
4. Clean and rebuild the project.
