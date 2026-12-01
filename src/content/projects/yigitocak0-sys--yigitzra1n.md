---
repo: "yigitocak0-sys/yigitzra1n"
name: "yigitzra1n"
description: "Open-source iOS 16.7.16 (20H392) tethered port & build toolchain for iPhone 6s (N71mAP / TSMC A9) with Real SEP, Baseband/SIM, App Store, iCloud, 1.5A Charging & SSH."
readmeQualityOk: true
url: "https://github.com/yigitocak0-sys/yigitzra1n"
language: "Python"
languages: ["Python", "Shell", "C"]
languagePcts: [50, 25, 23]
stars: 22
forks: 5
openIssues: 2
closedIssues: 1
watchers: 0
contributors: 1
recentReleases: 2
createdAt: "2026-11-24T13:15:31Z"
lastCommitAt: "2026-12-01T11:41:19Z"
lastReleaseAt: "2026-12-01T11:42:10Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 76
undervaluedScore: 33
maintainers: []
openGraphImageUrl: "https://opengraph.githubassets.com/f66a7b52bc043913d51e207bb84d6462ba9927299f3114c0b0776b485ded58f1/yigitocak0-sys/yigitzra1n"
---

# yigitzra1n v2.0

**iOS 16.7.16 for iPhone 6s — Real SEP, Baseband, and Official Apple Activation**

> [English](#what-works) · [Türkçe](#türkçe)

yigitzra1n v2.0 is an open-source tool that installs and tethered-boots iOS 16.7.16 on the 4.7-inch iPhone 6s, which Apple officially dropped after iOS 15.

It has come a long way since the SEP-less activation bypass days of v1.xx. In v2.0, you get real SEP, real baseband, and official Apple activation. All patches are baked straight into the RootFS during image preparation, so you don't need to run any post-install patch scripts. You just set it up like a regular iPhone.

## What works

- **Real Secure Enclave (SEP):** Passcode, Keychain, App Store, iCloud, and official Apple services run on real SEP.
- **Baseband:** You can insert a SIM card and get cellular signal. Mobile data works fine; calls and SMS have known issues.
- **Hardware:** Wi-Fi, Bluetooth, camera, display, touch, speaker, mic, Taptic Engine, battery percentage/charging, and location services all work.
- **Pre-installed offline:** Sileo, OpenSSH, and all system patches are embedded during setup.
