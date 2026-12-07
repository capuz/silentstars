---
repo: "aaryanporwal/fast-ios"
name: "fast-ios"
description: "Light iOS simulators: a third of the memory, one command. Built for coding agents."
readmeQualityOk: true
url: "https://github.com/aaryanporwal/fast-ios"
homepage: "https://fast.odinlabs.me"
language: "Rust"
languages: ["Rust"]
languagePcts: [96]
topics: ["cli", "coding-agents", "expo", "ios-simulator", "macos", "mcp", "react-native", "swift", "xcode"]
stars: 7
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 4
createdAt: "2026-11-18T09:57:08Z"
lastCommitAt: "2026-12-07T12:34:45Z"
lastReleaseAt: "2026-12-06T16:44:12Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "funded"]
healthScore: 89
undervaluedScore: 56
maintainers: ["aaryanporwal"]
openGraphImageUrl: "https://opengraph.githubassets.com/ad7ba4e0d88b604c5b249ac6aa5b69713d2086104665e8a7ddcb954ff0cf4054/aaryanporwal/fast-ios"
fundingLinks: ["GITHUB:https://github.com/aaryanporwal"]
---

# fast-ios

**iOS simulators that boot in seconds and use a third of the memory.**<br>
Built for Xcode, Expo and a fleet of coding agents.

## Install

```bash
curl -fsSL https://raw.githubusercontent.com/aaryanporwal/fast-ios/main/packaging/install.sh | bash
fast-ios on    # every simulator light from now on
```

Homebrew, the DMG and updates: [docs/install.md](https://github.com/aaryanporwal/fast-ios/blob/HEAD/docs/install.md).

## What you get

- 🪶 **Light simulators.** fast-ios reads your app's `Info.plist`, entitlements and linked frameworks, and turns off every service it never touches (widgets, Siri, iCloud, Maps). Need one later? It comes back on in seconds. [How](https://github.com/aaryanporwal/fast-ios/blob/HEAD/docs/how-it-works.md)
- ⚡ **3 s boots.** New simulators are copy-on-write clones of a pre-booted template, so they boot in about 3 s instead of 14–19 s. [Numbers](https://github.com/aaryanporwal/fast-ios/blob/HEAD/docs/benchmarks.md)
- 📦 **Skip the compile.** Built apps are fingerprinted and stored once as APFS clones (no extra disk). An Expo agent that only touched JavaScript gets its app in 0.9 s instead of a 254 s build.
