---
repo: "henrik242/mtp-mount"
name: "mtp-mount"
description: "Mount any device that exposes its storage over MTP over USB"
readmeQualityOk: true
url: "https://github.com/henrik242/mtp-mount"
language: "Swift"
languages: ["Swift"]
languagePcts: [91]
topics: ["android", "garmin", "mtp", "usb", "macos"]
stars: 13
forks: 2
openIssues: 0
closedIssues: 1
watchers: 0
contributors: 2
recentReleases: 10
createdAt: "2026-11-12T07:44:16Z"
lastCommitAt: "2026-12-26T20:35:44Z"
lastReleaseAt: "2026-12-26T14:47:06Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "funded", "release_machine"]
healthScore: 87
undervaluedScore: 57
maintainers: ["henrik242", "jimpudar"]
openGraphImageUrl: "https://opengraph.githubassets.com/e942d5928f971a6809a8e4ebafcd0b047bbd8200d4fe7cfa330dbe8ecbc92de0/henrik242/mtp-mount"
fundingLinks: ["GITHUB:https://github.com/henrik242", "BUY_ME_A_COFFEE:https://buymeacoffee.com/henrik242"]
---

# mtp-mount

Mount any device that exposes its storage over **MTP over USB** (Android
phones, GPS units, cameras, music players, e-readers) as a browsable macOS
volume, using Apple's **File Provider** API. No kernel extension, no reboot:
the device appears in Finder's sidebar under Locations and under
`~/Library/CloudStorage/`, and works from the Terminal (`ls`, `cp`, `rsync`).
Device I/O is a self-contained PTP/MTP implementation over Apple's
**IOUSBHost**, with no libmtp and no third-party dependencies.

Requires an Apple Silicon Mac on macOS 14 Sonoma or later.

## Install

```sh
brew install --cask henrik242/brew/mtp-mount
```

Or download `MtpMount-x.y.z.dmg` from [Releases](https://github.com/henrik242/mtp-mount/blob/HEAD/../../releases/latest) and
drag **MtpMount** to **Applications** (it must run from there).
