---
repo: "marko-p/SpoolKid"
name: "SpoolKid"
description: "iOS companion app for Spoolman: filament inventory, NFC tag read/write, and label scanning. Beta on TestFlight — bug reports and requests welcome here."
readmeQualityOk: true
url: "https://github.com/marko-p/SpoolKid"
homepage: "https://testflight.apple.com/join/Y4BmejQk"
language: "Swift"
languages: ["Swift"]
languagePcts: [100]
topics: ["3d-printing", "filament", "ios", "nfc", "ntag", "openspool", "spoolman", "swiftui", "testflight"]
stars: 26
forks: 5
openIssues: 6
closedIssues: 24
watchers: 1
contributors: 3
recentReleases: 2
createdAt: "2026-01-20T18:26:12Z"
lastCommitAt: "2026-12-10T19:19:46Z"
lastReleaseAt: "2026-11-30T22:32:13Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "funded"]
healthScore: 81
undervaluedScore: 45
maintainers: ["marko-p"]
openGraphImageUrl: "https://opengraph.githubassets.com/50696dc1440dea9278be89a7ca23050f1036e6ea65d6c1e74316985fcefc5ba2/marko-p/SpoolKid"
fundingLinks: ["KO_FI:https://ko-fi.com/spoolkid"]
---

# SpoolKid

SpoolKid is an iOS app that keeps your filament spools, their NFC tags and your 3D printer in sync. Keep your library on the phone, or connect it to your self-hosted [Spoolman](https://github.com/Donkie/Spoolman) or [FilaMan](https://github.com/ManuelW77/Filaman) server. Read and write spool tags in six formats, scan labels with the camera, weigh spools on a Bluetooth scale, and see what each toolhead of your Snapmaker U1 holds.

I started SpoolKid to manage my own Snapmaker U1 filament with [paxx's Extended Firmware](https://github.com/paxx12/SnapmakerU1-Extended-Firmware) and its OpenSpool support. It now aims to work with as many tag formats, backends and printers as possible.

## Install

**TestFlight (recommended):** join the public beta at [testflight.apple.com/join/Y4BmejQk](https://testflight.apple.com/join/Y4BmejQk).

**Build from source** (Xcode 16+, iOS 18.0+, an Apple Developer account):

1. Clone the repository.
2. Copy `Development.xcconfig.template` to `Development.xcconfig` and set your Team ID.
3. Open `SpoolKid.xcodeproj` and run on a physical device (NFC and the camera don't work in the Simulator).
