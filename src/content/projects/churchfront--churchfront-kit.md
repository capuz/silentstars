---
repo: "Churchfront/churchfront-kit"
name: "churchfront-kit"
description: "Churchfront Kit, shared code for the Churchfront App Suite: design tokens, the Figtree font and NDI"
readmeQualityOk: true
url: "https://github.com/Churchfront/churchfront-kit"
language: "Swift"
languages: ["Swift", "C"]
languagePcts: [55, 45]
stars: 5
forks: 0
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 2
recentReleases: 0
createdAt: "2026-11-11T01:24:17Z"
lastCommitAt: "2026-12-16T16:42:07Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 81
undervaluedScore: 15
maintainers: ["churchfrontllc"]
openGraphImageUrl: "https://opengraph.githubassets.com/a52a9caec7de1315939fe9630eaedea92471fdd4639c704b8d8866bb1a33ab42/Churchfront/churchfront-kit"
---

# Churchfront Kit

The code the Churchfront App Suite shares (formerly CueKit; the Swift package and module names `CueKit`, `CueDesign` and `CueNDI` are unchanged so existing apps keep building). Fix it once here and every app gets it on its next update.

| Module | What it holds | Replaces |
|---|---|---|
| `CueDesign` | Signal colours (the neutral grey ramp), spacing, Figtree, panel labels, button press style | `Theme.swift` in Churchfront Cues, Tracks and Video |
| `CueNDI` | NDI in and out, loading the runtime at run time (no SDK needed to build) | `NDIBridge` in Churchfront Screens and Churchfront Video |

Planned, in order: `CueATEM` (switcher + PTZ, from CueVideo), `CueMIDI` and `CueOSC`, `CueConnector` (shared Claude connector plumbing), then `CueLink`, the one protocol every Cue app uses to find and follow the others.

## Using it in an app

```swift
// Package.swift
dependencies: [
    .package(url: "https://github.com/Churchfront/churchfront-kit.git", from: "0.2.0"),
],
targets: [
    .executableTarget(name: "MyApp", dependencies: [
        .product(name: "CueDesign", package: "CueKit"),
        .product(name: "CueNDI", package: "CueKit"),
    ]),
]
```
