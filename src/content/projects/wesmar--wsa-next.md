---
repo: "wesmar/wsa-next"
name: "wsa-next"
description: "WSA-Next: Android 15 for Windows Subsystem for Android (WSA) on Windows 11, built from AOSP with Google Play. One-click C++23 installer and updater, Bluetooth, Windows Hello as fingerprint, SIM, SMS and MMS from the PC's modem, root confirmed by Windows Hello (no Magisk), ARM64 apps via ndk_translation. Free, open source (MIT), signed releases."
readmeQualityOk: true
url: "https://github.com/wesmar/wsa-next"
homepage: "https://kvc.pl/wsa-next"
language: "C++"
languages: ["C++"]
languagePcts: [84]
topics: ["android-15", "android-emulator", "android-on-windows", "aosp", "bluetooth", "cpp23", "direct2d", "gapps", "google-play", "hyper-v"]
stars: 385
forks: 18
openIssues: 6
closedIssues: 8
watchers: 8
contributors: 1
recentReleases: 5
createdAt: "2026-11-22T22:34:40Z"
lastCommitAt: "2026-12-02T09:20:15Z"
lastReleaseAt: "2026-12-02T09:24:53Z"
status: "thriving"
tags: ["solo_builder", "funded", "release_machine"]
healthScore: 81
undervaluedScore: 18
maintainers: ["wesmar"]
openGraphImageUrl: "https://opengraph.githubassets.com/413e8eb8a41668ea0489465f1e8a4ac5115e0639c8b849352406ee104881189c/wesmar/wsa-next"
fundingLinks: ["CUSTOM:https://paypal.me/ext1", "CUSTOM:https://revolut.me/marekb92", "CUSTOM:https://kvc.pl/wsa-next#support"]
discussionCount: 1
---

# WSA-Next

*▶ Click above to watch the full install, Google Play, ARM64 and uninstall demo on YouTube (3 min 20 s, 1080p)*

Android 15 for the **Windows Subsystem for Android 2407** host, built from AOSP source
(`android-15.0.0_r36`, build `BP1A.250505.005.D1`).

Microsoft ended WSA with Android 13 (`2407.40000.4.0`). The Windows side of WSA
(`WsaClient`, `WsaService`, the Hyper-V VM and the vendor partition with the
Windows HALs) still works on current Windows 11, so the Android side can move on by
itself. WSA-Next replaces the Android **system**, **system_ext**, **product** images
and the **Linux 6.18.64.1 LTS kernel** (built from Microsoft's `linux-msft-wsl-6.18.y`
baseline with Android 15 ACK ports), while keeping Microsoft's Windows host and vendor partition.

**Download:** `WSA-Next.msi` (installer) or `WSA-Next.zip` (portable) from the [latest release](https://github.com/wesmar/wsa-next/releases/latest).
