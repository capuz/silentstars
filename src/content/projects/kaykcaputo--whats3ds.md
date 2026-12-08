---
repo: "KaykCaputo/Whats3DS"
name: "Whats3DS"
description: "A native WhatsApp client for the Nintendo 3DS. Less smartphone time, without losing touch."
readmeQualityOk: true
url: "https://github.com/KaykCaputo/Whats3DS"
language: "Go"
languages: ["Go", "C"]
languagePcts: [58, 35]
topics: ["3ds", "3ds-homebrew", "arm", "c", "devkitarm", "devkitpro", "embedded", "embedded-software", "embedded-systems", "golang"]
stars: 27
forks: 1
openIssues: 11
closedIssues: 3
watchers: 0
contributors: 1
recentReleases: 5
createdAt: "2026-11-29T01:59:22Z"
lastCommitAt: "2026-12-07T01:37:00Z"
lastReleaseAt: "2026-12-07T13:16:48Z"
status: "newborn"
tags: ["solo_builder", "needs_contributors", "hidden_gem", "release_machine", "under_pressure"]
healthScore: 73
undervaluedScore: 33
maintainers: ["KaykCaputo"]
openGraphImageUrl: "https://opengraph.githubassets.com/1cfef1639a6fecfd41c29525fa7f284a6e90cad980d498690a7e056d2a5f1ac0/KaykCaputo/Whats3DS"
discussionCount: 1
promoted: true
postedAt: "2026-12-01T12:10:02.674Z"
---

# Whats3DS

A small, unofficial WhatsApp Web client for the original Nintendo 3DS and 3DS XL.

Thanks to [devkitPro](https://github.com/devkitPro) and [Whatsmeow](https://github.com/tulir/whatsmeow) for doing all the hard work so I didn't have to.

> Contact names and profile photos have been blurred and pixelated for privacy.

## Install

To install or update from the HOME Menu on a console with custom firmware and FBI, open **FBI → Remote Install → Scan QR Code** and scan the code below.

This QR code always installs the latest stable release.

[Download the latest CIA](https://github.com/KaykCaputo/Whats3DS/releases/latest/download/whats3ds.cia)

### Homebrew Launcher

1. Download `whats3ds.3dsx` from **Releases** on GitHub.
2. Copy it to `/3ds/Whats3DS/Whats3DS.3dsx` on your SD card and open it from the Homebrew Launcher.

In either version, open **WhatsApp → Linked devices → Link a device** on your phone and scan the pairing QR shown in the app.

To build locally, run `make build` with Go 1.26 and Docker. The file is saved to `build/whats3ds.3dsx`. Run `make run` to launch it in Azahar.

Run `make cia` to also build `build/whats3ds.cia`.
