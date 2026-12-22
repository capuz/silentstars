---
repo: "openclaw/AXorcist"
name: "AXorcist"
description: "AXorcist • Swift wrapper for macOS Accessibility—chainable, fuzzy-matched queries that read, click, and inspect any UI. The power of Swift compels your UI to obey!"
readmeQualityOk: true
url: "https://github.com/openclaw/AXorcist"
homepage: "https://axorcist.dev"
language: "Swift"
languages: ["Swift"]
languagePcts: [97]
topics: ["accessibility", "macos", "swift"]
stars: 338
forks: 34
openIssues: 0
closedIssues: 6
watchers: 4
contributors: 20
recentReleases: 0
createdAt: "2025-05-20T22:12:39Z"
lastCommitAt: "2026-12-22T20:23:36Z"
lastReleaseAt: "2026-09-14T01:39:12Z"
status: "thriving"
tags: ["solo_builder", "funded"]
healthScore: 97
undervaluedScore: 40
maintainers: ["steipete", "vincentkoc", "SebTardif"]
openGraphImageUrl: "https://opengraph.githubassets.com/1d642974f0a2ee68ae80f19a4428ebd99ce694581f8fac4383cede731224985b/openclaw/AXorcist"
fundingLinks: ["GITHUB:https://github.com/openclaw"]
---

# AXorcist

Use the Swift library or the `axorc` CLI to inspect, search, and automate macOS interfaces through Accessibility. Requires macOS 14 or later.

The examples below cover the Swift API and CLI. In Xcode, use **Product → Build Documentation** to browse the DocC reference.

## Core Classes Reference

### AXorcist (Main Class)

The central orchestrator for all accessibility operations.

```swift
@MainActor
public class AXorcist {
    public static let shared = AXorcist()
    public func runCommand(_ commandEnvelope: AXCommandEnvelope) -> AXResponse
}
```

**Usage Example:**
```swift
import AXorcist

let axorcist = AXorcist.shared
let query = QueryCommand(
    appIdentifier: "Safari",
    locator: Locator(criteria: [Criterion(attribute: "AXRole", value: "AXButton")]))
let command = AXCommandEnvelope(
    commandID: "find-button",
    command: .query(query)
)
let response = axorcist.runCommand(command)
```

### Element

Swift wrapper around `AXUIElement` providing modern API patterns.
