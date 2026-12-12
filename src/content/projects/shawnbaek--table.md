---
repo: "ShawnBaek/Table"
name: "Table"
description: "Swift library for beautifully formatted table output — supports Unicode, CJK, emoji, and os.Logger"
readmeQualityOk: true
url: "https://github.com/ShawnBaek/Table"
language: "Swift"
languages: ["Swift"]
languagePcts: [100]
topics: ["developer-tools", "ios", "logging", "macos", "swift", "swift-package-manager", "terminal"]
stars: 84
forks: 4
openIssues: 0
closedIssues: 2
watchers: 4
contributors: 5
recentReleases: 0
createdAt: "2020-03-05T12:36:57Z"
lastCommitAt: "2026-12-12T18:51:17Z"
lastReleaseAt: "2025-03-02T08:59:43Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "legacy_hero", "funded"]
healthScore: 75
undervaluedScore: 27
maintainers: ["ShawnBaek"]
openGraphImageUrl: "https://opengraph.githubassets.com/05a4838d2b1b20ad3e4290ede88329310edb1cd3b44e4fcf2bc4390c320fbdc3/ShawnBaek/Table"
fundingLinks: ["GITHUB:https://github.com/ShawnBaek"]
---

**You already know how to use Table.** Add `table:` to `print` or `logger.log`.

```swift
import Table

let cities = [
    (city: "서울", code: "SEL", localTime: "09:00"),
    (city: "東京", code: "TYO", localTime: "09:00"),
    (city: "Singapore", code: "SIN", localTime: "08:00"),
]

print(table: cities, style: .unicode)
```

**Halfwidth and fullwidth support** · [Japanese examples](#halfwidth-and-fullwidth-characters) · [Install](#install) · [Swift on Server](#swift-on-server) · [Performance](#performance)

## Install

Swift 6.1+ · Linux · macOS 11+ · iOS 14+ · tvOS 14+ · watchOS 7+

In Xcode, choose **File → Add Package Dependencies** and paste the URL below. Choose **Up to Next Major Version** from `2.2.0` and add the **Table** product.

```text
https://github.com/ShawnBaek/Table.git
```

In `Package.swift`, add the package and link the product to your target.

```swift
// Package dependencies
.package(url: "https://github.com/ShawnBaek/Table.git", from: "2.2.0")

// Target dependencies
.product(name: "Table", package: "Table")
```
