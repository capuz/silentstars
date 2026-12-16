---
repo: "oozoofrog/Swiftal"
name: "Swiftal"
description: "Metal-backed, background-thread declarative UI kit for macOS with a SwiftUI-style DSL"
readmeQualityOk: true
url: "https://github.com/oozoofrog/Swiftal"
language: "Swift"
languages: ["Swift"]
languagePcts: [94]
stars: 5
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 8
createdAt: "2026-12-14T05:47:14Z"
lastCommitAt: "2026-12-16T01:01:05Z"
lastReleaseAt: "2026-12-16T01:01:11Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 80
undervaluedScore: 38
maintainers: ["oozoofrog"]
openGraphImageUrl: "https://opengraph.githubassets.com/c58c25c1fb9534a88104f79a3d1bb4005f6ec7e06066abcf5bb2159006ba7ba3/oozoofrog/Swiftal"
---

# Swiftal

**Metal-backed, background-thread declarative UI kit for macOS, iOS, iPadOS, tvOS and visionOS with a SwiftUI-style DSL.**

[Swiftal 0.12.0 API manual](https://github.com/oozoofrog/Swiftal/blob/HEAD/Sources/Swiftal/Swiftal.docc/Swiftal.md) · [Swift Package Index](https://swiftpackageindex.com/oozoofrog/Swiftal)

## Install Swiftal 0.12.0

Add `https://github.com/oozoofrog/Swiftal.git` in Xcode and link the **Swiftal** library. With SwiftPM, use Swift 6.0+ and add this dependency to your package.

```swift
.package(url: "https://github.com/oozoofrog/Swiftal.git", exact: "0.12.0")
```

Add `.product(name: "Swiftal", package: "Swiftal")` to your app target. Keep the Metal resource bundle with the app.

| Platform | Host and input |
| --- | --- |
| macOS 14+ | AppKit `NSView` with mouse and keyboard input |
| iOS and iPadOS 17+ | UIKit `UIView` with touch input |
| tvOS 17+ | UIKit focus targets and remote selection |
| visionOS 1+ | Indirect input in a 2D UIKit window |
