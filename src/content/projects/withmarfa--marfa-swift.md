---
repo: "withmarfa/marfa-swift"
name: "marfa-swift"
description: "The Swift package for building Apple apps on Marfa."
readmeQualityOk: true
url: "https://github.com/withmarfa/marfa-swift"
language: "Swift"
languages: ["Swift"]
languagePcts: [99]
topics: ["apple", "marfa", "personal-data", "swift", "swift-package"]
stars: 10
forks: 0
openIssues: 2
closedIssues: 170
watchers: 0
contributors: 2
recentReleases: 10
createdAt: "2026-04-09T23:58:33Z"
lastCommitAt: "2026-12-05T19:37:38Z"
lastReleaseAt: "2026-10-08T11:32:23Z"
status: "thriving"
tags: ["hidden_gem", "release_machine"]
healthScore: 100
undervaluedScore: 64
maintainers: ["aicayzer", "withmarfa-bot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/1ee398ea0e9fdbf04e28f617920e390d776992988b3dc06f0f8e19e69d0b2c8b/withmarfa/marfa-swift"
---

# Marfa Swift SDK

> **Early project.** Marfa is at version 0.0.x. Things will change without notice, and nothing is stable yet.

The Swift SDK for [Marfa](https://github.com/withmarfa/marfa), a home for your personal data that you run yourself. It lets an iOS or macOS app work with a Marfa instance.

An app built on it keeps a working copy of its data on the device. The app reads from the copy with or without a connection, queues its writes until it can send them, and follows changes from the instance. The SDK gives Swift types, `async` calls and typed errors over Marfa's Rust core, which does the networking, storage and syncing.

## Where the SDK stops

- **Marfa decides what things mean**: an item's name and preview, what a link points to, whether an edge is allowed and what a filter matches. The SDK passes on the core's answers, so every app agrees.
- **The SDK does what every Swift app needs**: keeping the copy in step, retrying with back-off, sorting errors into kinds, replacing a refused copy, keeping keys, reading dates and drawing icons.
- **Your app decides the rest**: its screens, its words, and choices such as what to call an item with no name.
