---
repo: "meqiangxu/PurePT"
name: "PurePT"
description: "Modern native macOS SwiftUI Private Tracker (PT) client for Transmission (JSON-RPC) & qBittorrent (WebUI API v2)"
readmeQualityOk: true
url: "https://github.com/meqiangxu/PurePT"
homepage: "https://github.com/meqiangxu/PurePT/releases"
language: "Swift"
languages: ["Swift"]
languagePcts: [94]
topics: ["bittorrent", "macos", "private-tracker", "qbittorrent", "swiftui", "transmission", "macos-app", "nas", "pt", "qbittorrent-webui"]
stars: 8
forks: 1
openIssues: 65
closedIssues: 312
watchers: 0
contributors: 4
recentReleases: 10
createdAt: "2026-12-11T02:20:53Z"
lastCommitAt: "2027-01-02T10:40:14Z"
lastReleaseAt: "2027-01-01T22:09:19Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "funded", "release_machine"]
healthScore: 96
undervaluedScore: 63
maintainers: ["meqiangxu"]
openGraphImageUrl: "https://opengraph.githubassets.com/795c98f003360d216df406f1636f2f269dd458bcb9c2cc73343f4a6abf4a576f/meqiangxu/PurePT"
fundingLinks: ["GITHUB:https://github.com/meqiangxu"]
discussionCount: 0
---

&nbsp;&nbsp;│&nbsp;&nbsp;

## Why PurePT

Private trackers (NexusPHP, Gazelle, UNIT3D) strictly enforce client whitelists. Rather than re-implementing a BitTorrent engine, **PurePT** is a native **SwiftUI + Swift 6** frontend for stock **`transmission-daemon`** and **`qBittorrent` / `qbittorrent-nox`**—giving you a fast, refined macOS workspace with zero ban risk.

## Install

Requires **macOS 14.0 (Sonoma)+** on Apple Silicon (`arm64`), plus a local or remote **`transmission-daemon`** and/or **`qBittorrent` / `qbittorrent-nox`** (WebUI API v2).

### Homebrew Cask *(Recommended)*

```bash
brew install --cask meqiangxu/tap/purept
```

Upgrade later with `brew upgrade --cask purept`.

### Direct Download

Download `PurePT-<version>.dmg` (or `.zip`) from **[GitHub Releases](https://github.com/meqiangxu/PurePT/releases)**, optionally verify with `shasum -a 256 -c SHA256SUMS.txt --ignore-missing`, and drag **PurePT.app** into `/Applications`.
