---
repo: "dan-el-7/drift"
name: "drift"
description: "A high-performance, open-source file transfer client using direct device-to-device connections."
readmeQualityOk: true
url: "https://github.com/dan-el-7/drift"
language: "Rust"
languages: ["Rust", "C#"]
languagePcts: [52, 20]
topics: ["android", "file-transfer", "filesharing", "kotlin", "local-network", "peer-to-peer", "rust", "wifi-direct"]
stars: 44
forks: 3
openIssues: 3
closedIssues: 3
watchers: 1
contributors: 2
recentReleases: 10
createdAt: "2026-11-15T22:39:02Z"
lastCommitAt: "2026-12-31T11:24:46Z"
lastReleaseAt: "2026-12-31T11:28:05Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 76
undervaluedScore: 31
maintainers: ["dan-el-7"]
openGraphImageUrl: "https://opengraph.githubassets.com/98a85f3199e23ca485967ab40f847023b62eef9c2614f5c3818854c2272060a4/dan-el-7/drift"
---

# Drift

Quick Share for Windows and Linux, made to be quick.

Drift sends files between your PC and any Android phone using Google's Quick Share protocol, so it works with the share sheet you already have. When both sides run Drift, it skips your Wi-Fi network and opens a direct link between the two devices instead, which in my tests runs at whatever the radio can carry (50–60 MB/s on 5 GHz).

## Get it

Grab the latest build from [Releases](https://github.com/dan-el-7/drift/releases/latest).

- **Windows 10 or 11 (64-bit):** run `Drift-win-Setup.exe`. It isn't code-signed yet, so SmartScreen will warn you. Click **More info → Run anyway**.
- **Linux (64-bit):** run this. It installs the app as a Flatpak, plus a small helper for the direct link (it asks for your password; add `-s -- --no-direct` after `sh` to skip it). The same command updates Drift.

  ```sh
  curl -fsSL https://driftshare.pages.dev/install.sh | sh
  ```
- **Android 12 or newer (optional):** install `Drift-android.apk` and allow installs from your browser or file manager when asked. You don't need it to receive from a phone, since stock Quick Share talks to Drift fine. It's what turns on the fast direct link.
