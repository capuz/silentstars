---
repo: "KaykCaputo/Whats3DS"
name: "Whats3DS"
description: "A native WhatsApp client for the Nintendo 3DS. Less smartphone time, without losing touch."
readmeQualityOk: true
url: "https://github.com/KaykCaputo/Whats3DS"
language: "Go"
languages: ["Go", "C"]
languagePcts: [52, 40]
topics: ["3ds", "3ds-homebrew", "arm", "c", "devkitarm", "devkitpro", "embedded", "embedded-software", "embedded-systems", "golang"]
stars: 22
forks: 1
openIssues: 13
closedIssues: 1
watchers: 0
contributors: 1
recentReleases: 5
createdAt: "2026-11-29T01:59:22Z"
lastCommitAt: "2026-12-01T21:23:44Z"
lastReleaseAt: "2026-12-01T16:08:03Z"
status: "newborn"
tags: ["solo_builder", "needs_contributors", "hidden_gem", "release_machine", "under_pressure"]
healthScore: 71
undervaluedScore: 30
maintainers: ["KaykCaputo"]
openGraphImageUrl: "https://opengraph.githubassets.com/b843dfc5b0f211a800de1f92f9fb9b3644bf391959629c6ec6b0466583183532/KaykCaputo/Whats3DS"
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
