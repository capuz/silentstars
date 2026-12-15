---
repo: "Arxusion/AirportMtkWlan"
name: "AirportMtkWlan"
description: "Native macOS Wi-Fi driver for MediaTek MT7921, MT7921K (RZ608) & MT7922 (RZ616) on macOS Tahoe & Sequoia"
readmeQualityOk: true
url: "https://github.com/Arxusion/AirportMtkWlan"
language: "C++"
languages: ["C++"]
languagePcts: [92]
stars: 70
forks: 23
openIssues: 15
closedIssues: 22
watchers: 0
contributors: 11
recentReleases: 10
createdAt: "2026-10-28T11:46:14Z"
lastCommitAt: "2026-12-15T10:05:39Z"
lastReleaseAt: "2026-11-11T14:42:08Z"
status: "newborn"
tags: ["hidden_gem", "release_machine"]
healthScore: 91
undervaluedScore: 39
maintainers: ["Arxusion", "XiaoweiTSN", "yuanshuai2017"]
openGraphImageUrl: "https://opengraph.githubassets.com/81d4044a63e0753176ec06cded69791d02171b3244863997d0978fd24a793676/Arxusion/AirportMtkWlan"
---

# AirportMtkWlan

Native AirPort Wi-Fi 6 and Continuity drivers for **MediaTek MT7920**, **MT7921 / RZ608**, and **MT7922 / RZ616** PCIe wireless cards on macOS — no OpenCore Legacy Patcher (OCLP) root patches or system framework downgrades required.

Built on OpenBSD's `mwx(4)` hardware driver and `net80211` stack, `AirportMtkWlan` binds directly to Apple's `IO80211Family` and `IOSkywalkFamily` subsystems so Control Center Wi-Fi, System Settings, Keychain auto-join, Private Wi-Fi Address, and Instant Hotspot work just like an Apple card.

---

## Which Download Should You Pick?

`v2.4.5` ships two installers inside one unified [Latest Release](https://github.com/Arxusion/AirportMtkWlan/releases/latest):
