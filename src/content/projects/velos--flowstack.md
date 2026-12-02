---
repo: "velos/FlowStack"
name: "FlowStack"
description: "A SwiftUI-based hero animation for zooming into detail views"
readmeQualityOk: true
url: "https://github.com/velos/FlowStack"
language: "Swift"
languages: ["Swift"]
languagePcts: [100]
topics: ["hero", "swiftui", "transition", "zoom"]
stars: 37
forks: 2
openIssues: 0
closedIssues: 1
watchers: 3
contributors: 7
recentReleases: 1
createdAt: "2023-05-30T21:08:14Z"
lastCommitAt: "2026-12-01T23:57:24Z"
lastReleaseAt: "2026-10-20T22:45:20Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 90
undervaluedScore: 38
maintainers: ["brody2002", "zac", "gchiacchio"]
openGraphImageUrl: "https://opengraph.githubassets.com/a9a01f8a43d02edaa9fce4fe6834fc10d96d84fdd8b3fb00393b54dc84ab7454/velos/FlowStack"
---

**FlowStack** is a SwiftUI library for creating stack-based navigation with "flow" (aka "zooming") transition animations and interactive pull-to-dismiss gestures. FlowStack's API is modeled after Apple's [NavigationStack](https://developer.apple.com/documentation/swiftui/navigationstack), and though no prior experience with NavigationStack is required to get started with FlowStack, the similarities in use make it easy and intuitive to add FlowStack to a new project or migrate an existing project currently using NavigationStack. An added bonus is that FlowStack is compatible with iOS 15+ where NavigationStack is only available for iOS 16+. (iOS 18 introduced a built-in zoom transition via `navigationTransition(.zoom)`; FlowStack provides similar transitions back to iOS 15, along with interactive pull-to-dismiss and per-link transition customization.)

https://github.com/user-attachments/assets/c975bac5-abe7-4283-9d3c-83203cbd37dd

## Installation

To integrate using Apple's Swift package manager, add the following as a dependency to your `Package.swift`:

```swift
.package(url: "https://github.com/velos/FlowStack.git", from: "0.1.0")
```
