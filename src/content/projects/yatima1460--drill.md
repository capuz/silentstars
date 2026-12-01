---
repo: "yatima1460/Drill"
name: "Drill"
description: "Search files without indexing, but fast crawling"
readmeQualityOk: true
url: "https://github.com/yatima1460/Drill"
homepage: "https://drill.software/"
language: "Rust"
languages: ["Rust", "C"]
languagePcts: [43, 30]
topics: ["filesearch", "rust"]
stars: 284
forks: 18
openIssues: 15
closedIssues: 59
watchers: 10
contributors: 4
recentReleases: 0
createdAt: "2019-05-02T00:38:00Z"
lastCommitAt: "2026-12-01T21:03:27Z"
lastReleaseAt: "2019-05-13T23:52:40Z"
status: "thriving"
tags: ["solo_builder", "needs_contributors", "legacy_hero", "funded"]
healthScore: 95
undervaluedScore: 39
maintainers: ["yatima1460"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/184500340/186b3200-75cb-11e9-9f5b-6dd249573076"
fundingLinks: ["GITHUB:https://github.com/yatima1460", "PATREON:https://patreon.com/yatima1460", "OPEN_COLLECTIVE:https://opencollective.com/yatima1460"]
discussionCount: 2
---

# Drill

Very fast file searcher without indexing

[Download latest release](https://github.com/yatima1460/Drill/releases/latest)

<!-- Get notified for latest releases

## TL;DR: What is this

- Bounded multithreaded worker pool walking prioritized roots concurrently
- No background index; relies on the OS filesystem cache instead of holding a multi-gigabyte in-app cache
- Priority-guided breadth-first search favoring shallow, visible desktop folders before hidden/system directories
- **Intended for desktop users**: starts from common desktop folders and defers hidden and system paths
- Designed for modern SSDs and NVMe storage; streams matching results live while scanning

## Run

### From source

Install the workspace Rust toolchain with [rustup](https://rustup.rs/). On macOS 13 or later, install the Xcode Command Line Tools and start the SwiftUI app with `make start` or by double-clicking `Start Drill.command`. See the [macOS build and test instructions](https://github.com/yatima1460/Drill/blob/HEAD/docs/swift-ui.md).

Windows uses native Win32 controls. Linux uses GTK 3 and requires the GTK 3 development files to build from source. Start either app with
