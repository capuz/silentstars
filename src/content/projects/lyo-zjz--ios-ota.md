---
repo: "lyo-zjz/iOS-OTA"
name: "iOS-OTA"
description: "Deploy Xcode-built apps beyond the local network — install signed iOS apps from macOS to a paired iPhone over Tailscale, including across Wi-Fi-to-5G roaming."
readmeQualityOk: true
url: "https://github.com/lyo-zjz/iOS-OTA"
language: "Go"
languages: ["Go"]
languagePcts: [96]
stars: 48
forks: 6
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 3
recentReleases: 0
createdAt: "2026-08-29T03:59:34Z"
lastCommitAt: "2026-11-30T14:13:32Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 85
undervaluedScore: 31
maintainers: ["lyo-zjz", "dimikot"]
openGraphImageUrl: "https://opengraph.githubassets.com/18549e69d9008cb7df9b3bad2c70a5f916b5ee22e476c25dfb1d2a33786539bc/lyo-zjz/iOS-OTA"
---

# iOS OTA

Documentation revision: `1.6.4`.

The universal PNG in the project icon catalog is the transparent master for project listings. It contains the Apple mark, three contactless arcs and their shadows.

Mac background service: **Lyo Nodus iOS OTA** (`lyo-nodus-ios-ota`).
The existing MacBook pairing remains **iOS OTA**. The independently paired
Mac mini entry is **iOS OTA Mac Mini**, as selected by the owner.

[English](#english) · [中文](#中文)

[Project structure](https://github.com/lyo-zjz/iOS-OTA/blob/HEAD/docs/project-structure.md) covers module and component ownership, gates and atomic acceptance conditions.

## English

Install, inspect the exact installed App version, capture, run native tests and control system location beyond the local network. iOS OTA keeps one
authenticated Apple RemotePairing tunnel open over Tailscale, so a signed iOS
app built on a Mac can be installed on a paired iPhone after the phone roams
from Wi-Fi to 5G.
