---
repo: "dan-el-7/drift"
name: "drift"
description: "A high-performance, open-source file transfer client using direct device-to-device connections."
readmeQualityOk: true
url: "https://github.com/dan-el-7/drift"
language: "Rust"
languages: ["Rust"]
languagePcts: [65]
topics: ["android", "file-transfer", "filesharing", "kotlin", "local-network", "peer-to-peer", "rust", "wifi-direct"]
stars: 54
forks: 3
openIssues: 2
closedIssues: 4
watchers: 1
contributors: 2
recentReleases: 10
createdAt: "2026-11-15T22:39:02Z"
lastCommitAt: "2027-01-02T10:43:24Z"
lastReleaseAt: "2027-01-02T10:44:46Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 80
undervaluedScore: 32
maintainers: ["dan-el-7"]
openGraphImageUrl: "https://opengraph.githubassets.com/7e1e98a0eb69fd69444e75962d83ac38f431dfd4a8d66ea0700f3fc286d9b4b3/dan-el-7/drift"
---

# Drift

Quick Share for Windows and Linux, made to be quick.

Drift sends files between your PC and any Android phone using Google's Quick Share protocol, so it works with the share sheet you already have. When both sides run Drift, it skips your Wi-Fi network and opens a direct link between the two devices instead. In my tests that's 100+ MB/s on 5 GHz with the phone near the laptop, even for videos, which don't compress. LocalSend on the same Wi-Fi did 9.

## Get it

Grab the latest build from [Releases](https://github.com/dan-el-7/drift/releases/latest).

- **Windows 10 or 11 (64-bit):** run `Drift-win-Setup.exe`. It isn't code-signed yet, so SmartScreen will warn you. Click **More info → Run anyway**.
- **Linux (64-bit):** run this. It installs the app as a Flatpak, plus a small helper for the direct link (it asks for your password; add `-s -- --no-direct` after `sh` to skip it). The same command updates Drift.

  ```sh
  curl -fsSL https://driftshare.pages.dev/install.sh | sh
  ```
