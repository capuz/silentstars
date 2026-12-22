---
repo: "hadrienl/polyvibe-dev"
name: "polyvibe-dev"
description: "Vibe coding manager"
readmeQualityOk: true
url: "https://github.com/hadrienl/polyvibe-dev"
homepage: "http://polyvibe.dev/"
language: "Swift"
languages: ["Swift"]
languagePcts: [96]
stars: 7
forks: 2
openIssues: 45
closedIssues: 302
watchers: 0
contributors: 2
recentReleases: 10
createdAt: "2026-09-21T10:38:18Z"
lastCommitAt: "2026-12-22T19:21:52Z"
lastReleaseAt: "2026-12-17T18:45:21Z"
status: "thriving"
tags: ["hidden_gem", "funded", "release_machine", "under_pressure"]
healthScore: 96
undervaluedScore: 68
maintainers: ["hadrienl"]
openGraphImageUrl: "https://opengraph.githubassets.com/c053068f8cd8f55af58fa91049e59c0a4d3a8588619ba47c33e7fd37ce896bff/hadrienl/polyvibe-dev"
fundingLinks: ["GITHUB:https://github.com/hadrienl", "LIBERAPAY:https://liberapay.com/HashAle"]
---

# Polyvibe

Polyvibe is a native macOS application for running several coding-agent sessions while keeping
their terminals, repositories and tasks organized in one place.

The application launches a SwiftUI state backed by an atomic, versioned local session store.
Claude, Codex, terminal and live Git integrations are tracked as separate V1 issues.

## iPhone companion (alpha)

Polyvibe Companion, the iPhone app that follows this Mac's sessions, is in alpha test and not on the
App Store yet. Testers install it through TestFlight:

1. On the iPhone, install [TestFlight](https://apps.apple.com/app/testflight/id899247664), then
   open the public invitation: <https://testflight.apple.com/join/DsJgybUh>.
2. Sign the iPhone in to the same iCloud account as the Mac.
3. On the Mac, turn on Settings › iPhone Companion (Polyvibe 1.1.0 or later, Apple silicon),
   then open Polyvibe Companion: the iPhone appears in the list and connects.

Every release tag uploads a build of the same version to TestFlight
(`Scripts/testflight.sh`, run by `.github/workflows/release.yml`).

## Requirements

- macOS 14 or later
- Xcode 16.4 or later with the macOS SDK
- Swift 6
