---
repo: "QualiaKit/QualiaKit"
name: "QualiaKit"
description: "The Embodied Semantic Feedback Framework. Translates natural language context into high-fidelity haptic sensations using on-device BERT models."
readmeQualityOk: true
url: "https://github.com/QualiaKit/QualiaKit"
language: "Swift"
languages: ["Swift"]
languagePcts: [86]
stars: 11
forks: 0
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 1
recentReleases: 0
createdAt: "2025-11-25T23:58:37Z"
lastCommitAt: "2026-12-24T12:36:06Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 83
undervaluedScore: 48
maintainers: ["antontuz"]
openGraphImageUrl: "https://opengraph.githubassets.com/26c4ad7fcca2fd03f4d23f9af362c86ddbf92d091b0642700e122250560f5485/QualiaKit/QualiaKit"
---

# QualiaKit

**Haptic feedback that responds to text.**

Turn an English paragraph into a sentiment score and a short haptic pulse in Swift.
Use the built-in on-device analyzer or supply your own analyzer and reaction rules.

## Why QualiaKit?

- **On-device analysis.** Apple Natural Language scores English text without a server, API key, or separate model download.
- **SwiftUI lifecycle.** The view modifier sets up feedback, cancels pending work, and stops playback when the screen becomes inactive.
- **Custom reactions.** Use a session to keep context across passages, connect a Core ML model, or test playback with a recording renderer.

## Installation

QualiaKit requires **Swift 5.9+** and **iOS 16+ or macOS 13+**.

In Xcode, choose **File → Add Package Dependencies** and paste the URL below.
Select **Up to Next Major Version** starting at `4.0.0` and add the **QualiaKit**
product to your app target.

```text
https://github.com/QualiaKit/QualiaKit.git
```

In `Package.swift`, add this entry to the package’s `dependencies` array.

```swift
.package(url: "https://github.com/QualiaKit/QualiaKit.git", from: "4.0.0")
```
