---
repo: "ocean-ds/ocean-ios"
name: "ocean-ios"
description: "Blu's Design System for iOS"
readmeQualityOk: true
url: "https://github.com/ocean-ds/ocean-ios"
language: "Swift"
languages: ["Swift"]
languagePcts: [100]
topics: ["swift"]
stars: 10
forks: 2
openIssues: 3
closedIssues: 29
watchers: 7
contributors: 21
recentReleases: 0
createdAt: "2020-06-26T15:58:36Z"
lastCommitAt: "2026-12-28T14:39:11Z"
lastReleaseAt: "2025-05-30T20:02:21Z"
status: "thriving"
tags: ["hidden_gem", "legacy_hero"]
healthScore: 93
undervaluedScore: 68
maintainers: ["ocean-ops", "devin-ai-integration[bot]", "maarante-ux"]
openGraphImageUrl: "https://opengraph.githubassets.com/0a430b68259a612b4eee58185ee47adf9f33f65b801e7af3f029fd98f382b876/ocean-ds/ocean-ios"
discussionCount: 2
---

This project provides a toolkit for ios that implements the [Ocean](https://zeroheight.com/9c9b2b3aa/p/257272-ocean-ds/t/968532) design system.

---

## Installation

To integrate **Ocean iOS** into your project using Swift Package Manager, follow these steps:

1. Open your project in **Xcode**.
2. Go to **File > Add Packages...**.
3. Enter the repository URL:
   ```
   https://github.com/ocean-ds/ocean-ios.git
   ```
4. Choose the **version rule** (e.g., Up to Next Major Version).
5. Select **Add Package** to include it in your project.

Alternatively, add the following dependency to your `Package.swift` file:

```swift
dependencies: [
    .package(url: "https://github.com/ocean-ds/ocean-ios.git", from: "1.0.0")
]
```

Then, import the package where needed:

```swift
import OceanComponents
```

## Usage

```swift
import SwiftUI
import OceanComponents

...

var textListItem: OceanSwiftUI.TextListItem = {
    OceanSwiftUI.TextListItem { textListItem in
        textListItem.parameters.title = "Title 1"
        textListItem.parameters.description = "Description"
    }
}
```
