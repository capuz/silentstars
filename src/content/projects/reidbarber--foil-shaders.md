---
repo: "reidbarber/foil-shaders"
name: "foil-shaders"
description: "A Metal-based SwiftUI port of Paper Shaders for iOS and macOS."
readmeQualityOk: true
url: "https://github.com/reidbarber/foil-shaders"
language: "Swift"
languages: ["Swift", "Metal"]
languagePcts: [70, 22]
topics: ["ios", "macos", "metal", "paper", "shaders", "swift", "swiftui"]
stars: 7
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-07-02T03:26:27Z"
lastCommitAt: "2026-12-29T17:08:38Z"
lastReleaseAt: "2026-07-13T01:03:14Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 76
undervaluedScore: 9
maintainers: ["reidbarber"]
openGraphImageUrl: "https://opengraph.githubassets.com/8683490b04029149b005c37dba6e364a59edb619cca4560de53c4f9861356197/reidbarber/foil-shaders"
---

A Metal-based SwiftUI port of <a href="https://github.com/paper-design/shaders">Paper Shaders</a> for iOS and macOS.

## Install With Xcode

1. Open your app project in Xcode.
2. Choose File > Add Package Dependencies.
3. Enter `https://github.com/reidbarber/foil-shaders.git`.
4. Select version `0.8.0`.
5. Add the `FoilShaders` product to your app target.

For alpha releases, pinning to an exact version is the safest option. If you
want automatic compatible updates, use the standard package rule starting at
`0.8.0`.

## Install With Package.swift

```swift
dependencies: [
  .package(url: "https://github.com/reidbarber/foil-shaders.git", from: "0.8.0")
],
targets: [
  .target(
    name: "YourTarget",
    dependencies: [
      .product(name: "FoilShaders", package: "foil-shaders")
    ]
  )
]
```

See the [0.8.0 upgrade notes](https://github.com/reidbarber/foil-shaders/blob/HEAD/CHANGELOG.md#upgrading-from-070) before migrating saved Paper Texture configurations or custom Spiral settings.
