---
repo: "tonytins/citylimits"
name: "citylimits"
description: "A re-imagining of SimCity Classic that brings modern city building concepts to the classic game."
readmeQualityOk: true
url: "https://github.com/tonytins/citylimits"
language: "Swift"
languages: ["Swift"]
languagePcts: [98]
topics: ["micropolis", "city-limits"]
stars: 6
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2019-10-15T23:34:12Z"
lastCommitAt: "2026-12-16T16:42:47Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "legacy_hero"]
healthScore: 78
undervaluedScore: 71
maintainers: ["tonytins"]
openGraphImageUrl: "https://opengraph.githubassets.com/f87159e77b02fc80a333f059a300c4b09419d8e18c7500c30590afd119adcc1c/tonytins/citylimits"
---

City Limits is a re-imagining of SimCity Classic that brings modern city building concepts to the classic game.

## 🛠️ Building

CityLimits is written in Swift 6 with [raylib-swift](https://github.com/tonytins/raylib-swift) and [Hudini](https://github.com/tonytins/Hudini). For now it builds on Linux, with Swift 6.3 or later and the packages raylib needs for a window (X11 or Wayland, and OpenGL).

```sh
swift run --package-path citylimits-client  # build the game and play
swift test --package-path citylimits-core   # run the core's tests, where most of them are
swift test --package-path citylimits-client # run the game's
swift test --package-path citylimits-server # run the server's
packaging/linux/package.sh                  # build an AppImage and a .tar.gz into dist/release
```
