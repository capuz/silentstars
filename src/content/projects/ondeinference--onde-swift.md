---
repo: "ondeinference/onde-swift"
name: "onde-swift"
description: "Onde Inference Swift SDK"
readmeQualityOk: true
url: "https://github.com/ondeinference/onde-swift"
homepage: "https://swiftpackageindex.com/ondeinference/onde-swift"
language: "Swift"
languages: ["Swift"]
languagePcts: [94]
topics: ["ai-inference", "inference-engine", "inference-sdk", "swift-package", "swift-package-manager"]
stars: 11
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 10
recentReleases: 0
createdAt: "2026-03-14T22:09:57Z"
lastCommitAt: "2026-12-29T17:36:46Z"
lastReleaseAt: "2026-06-28T20:12:55Z"
status: "thriving"
tags: []
healthScore: 83
undervaluedScore: 38
maintainers: ["github-actions[bot]", "setoelkahfi"]
openGraphImageUrl: "https://opengraph.githubassets.com/dd6b62ea44cc1f06138ba2a9af531f2c6d8d0951fc658695cd73a6cb66df3cec/ondeinference/onde-swift"
---

## Compatibility

---

## Installation

In Xcode, open **File → Add Package Dependencies** and enter:

```
https://github.com/ondeinference/onde-swift
```

Or add it to your `Package.swift`:

```swift
dependencies: [
    .package(url: "https://github.com/ondeinference/onde-swift", from: "0.1.0")
],
targets: [
    .target(name: "MyApp", dependencies: [
        .product(name: "Onde", package: "onde-swift")
    ])
]
```

## Platforms

| Platform | Minimum | GPU Backend |
|----------|---------|-------------|
| iOS      | 15.0    | Metal       |
| macOS    | 11.0    | Metal       |
| tvOS     | 15.0    | Metal       |

## Quick Start

```swift
import Onde

let engine = OndeChatEngine()

// Load the default model for the current device:
//   iOS / tvOS → Qwen 2.5 Coder 1.5B (~941 MB)
//   macOS      → Qwen 2.5 Coder 3B (~1.93 GB)
let elapsed = try await engine.loadDefaultModel(
    systemPrompt: "You are a helpful assistant.",
    sampling: nil
)

let result = try await engine.sendMessage(message: "Hello!")
print(result.text)
```
