---
repo: "huangy7/lokii"
name: "lokii"
description: "Blazingly fast, native macOS file search powered by Rust and AppKit — like Everything for Mac"
readmeQualityOk: true
url: "https://github.com/huangy7/lokii"
homepage: "https://lokii.huangy.top"
language: "Rust"
languages: ["Rust", "Swift"]
languagePcts: [63, 35]
topics: ["appkit", "everything", "everything-alternative", "file-search", "macos", "rust", "swift"]
stars: 252
forks: 20
openIssues: 0
closedIssues: 24
watchers: 0
contributors: 1
recentReleases: 10
createdAt: "2026-10-02T11:13:06Z"
lastCommitAt: "2026-12-20T09:35:57Z"
lastReleaseAt: "2026-11-08T11:48:08Z"
status: "thriving"
tags: ["solo_builder", "release_machine"]
healthScore: 99
undervaluedScore: 34
maintainers: ["huangy7"]
openGraphImageUrl: "https://opengraph.githubassets.com/66953d27823cddcf328917447219a72bca98253f5169b3e14d64ab58fccf0fee/huangy7/lokii"
discussionCount: 0
---

Lokii is a native macOS instant file search tool engineered for developer-grade speed and desktop ergonomics — bringing the lightning-fast "Everything" file search experience to macOS. Powered by a Rust v7 memory-mapped (`mmap`) index core (`lokii-core`) bridged to a native Swift/AppKit dual-mode UI via UniFFI (Standard Window and Liquid Glass Floating Search Bar), Lokii delivers sub-millisecond search across millions of files on local disks, external drives, and network shares with ultra-low idle memory and real-time FSEvents synchronization.

## Demo

https://github.com/user-attachments/assets/5fc63fa8-5f57-492e-861e-dc051cbc4e4f

## Installation

### Homebrew (Recommended)

Install Lokii via Homebrew Cask from the official tap:

```bash
brew tap huangy7/tap
brew install --cask lokii
```

Or run directly in a single command:

```bash
brew install --cask huangy7/tap/lokii
```

### Direct Download

Download the prebuilt `.dmg` disk image for your Mac architecture from the [Releases page](https://github.com/huangy7/lokii/releases/latest):
