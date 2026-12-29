---
repo: "ivan-magda/swiftui-stagger-animation"
name: "swiftui-stagger-animation"
description: "Stagger modifier for SwiftUI - cascade animations for lists, grids, and collections without manual delay math. One line, any transition."
readmeQualityOk: true
url: "https://github.com/ivan-magda/swiftui-stagger-animation"
homepage: "https://ivan-magda.github.io/swiftui-stagger-animation/"
language: "Swift"
languages: ["Swift"]
languagePcts: [100]
topics: ["animation", "staggered-animation", "swift", "swiftui", "ios", "macos", "swift-package-manager", "swiftui-animations", "tvos", "swiftui-components"]
stars: 9
forks: 0
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 1
recentReleases: 0
createdAt: "2025-03-26T10:24:34Z"
lastCommitAt: "2026-12-29T08:04:59Z"
lastReleaseAt: "2026-02-10T16:35:59Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 69
undervaluedScore: 39
maintainers: ["ivan-magda"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/955236886/b9e85a30-9cb4-48f5-8438-e42bbf79b1bd"
---

Set the delay between views and choose which ones appear first.

## Installation

Requires Swift 6.0+ and iOS 17+, macOS 14+, or tvOS 17+.

In Xcode, choose **File → Add Package Dependencies**, paste the URL below, and add **Stagger** to your target.

```text
https://github.com/ivan-magda/swiftui-stagger-animation.git
```

Use the repository name for the package and `Stagger` for the library product.

```swift
dependencies: [
    .package(url: "https://github.com/ivan-magda/swiftui-stagger-animation.git", from: "1.1.0")
],
targets: [
    .target(
        name: "YourTarget",
        dependencies: [
            .product(name: "Stagger", package: "swiftui-stagger-animation")
        ]
    )
]
```

## Usage

Add `.stagger()` to each view you want to animate and `.staggerContainer()` to their common parent.

```swift
import SwiftUI
import Stagger

struct Favorites: View {
    var body: some View {
        HStack {
            Image(systemName: "heart.fill").stagger()
            Image(systemName: "flame.fill").stagger()
            Image(systemName: "sun.max.fill").stagger()
        }
        .staggerContainer()
    }
}
```
