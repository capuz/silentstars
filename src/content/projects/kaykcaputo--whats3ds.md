---
repo: "KaykCaputo/Whats3DS"
name: "Whats3DS"
description: "A native WhatsApp client for the Nintendo 3DS. Less smartphone time, without losing touch."
readmeQualityOk: true
url: "https://github.com/KaykCaputo/Whats3DS"
language: "Go"
languages: ["Go", "C"]
languagePcts: [52, 39]
topics: ["3ds", "3ds-homebrew", "arm", "c", "devkitarm", "devkitpro", "embedded", "embedded-software", "embedded-systems", "golang"]
stars: 5
forks: 2
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 4
createdAt: "2026-11-29T01:59:22Z"
lastCommitAt: "2026-11-30T04:14:20Z"
lastReleaseAt: "2026-11-30T04:19:21Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 80
undervaluedScore: 48
maintainers: ["KaykCaputo"]
openGraphImageUrl: "https://opengraph.githubassets.com/db6f3fa681ff89c41576418cdef0da7433520567de4a723fd54030a01884b272/KaykCaputo/Whats3DS"
---

# Whats3DS

A small, unofficial WhatsApp Web client for the original Nintendo 3DS and 3DS XL.

Thanks to [devkitPro](https://github.com/devkitPro) and [Whatsmeow](https://github.com/tulir/whatsmeow) for doing all the hard work so I didn't have to.

> Contact names and profile photos have been blurred and pixelated for privacy.

## Install

To install from the HOME Menu on a console with custom firmware and FBI, open **FBI → Remote Install → Scan QR Code** and scan the code on the release page. [FBI install QR code](https://github.com/KaykCaputo/Whats3DS/releases/latest)

### Homebrew Launcher

1. Download `whats3ds.3dsx` from **Releases** on GitHub.
2. Copy it to `/3ds/Whats3DS/Whats3DS.3dsx` on your SD card and open it from the Homebrew Launcher.

In either version, open **WhatsApp → Linked devices → Link a device** on your phone and scan the pairing QR shown in the app.

To build locally, run `make build` with Go 1.26 and Docker. The file is saved to `build/whats3ds.3dsx`. Run `make run` to launch it in Azahar.

Run `make cia` to also build `build/whats3ds.cia`.

To disconnect, open **⋮ → Settings → Unlink device**.
