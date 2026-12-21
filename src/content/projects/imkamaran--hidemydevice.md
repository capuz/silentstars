---
repo: "imkamaran/HideMyDevice"
name: "HideMyDevice"
description: "Hide My Device is an open-source Xposed module that spoofs your device identifiers, so third-party apps that track users can't see your real ids."
readmeQualityOk: true
url: "https://github.com/imkamaran/HideMyDevice"
language: "Java"
languages: ["Java"]
languagePcts: [100]
topics: ["android", "android-spoofer", "device-id", "lsposed", "lsposed-module", "android-faker", "device-faker"]
stars: 44
forks: 9
openIssues: 2
closedIssues: 1
watchers: 0
contributors: 1
recentReleases: 5
createdAt: "2026-10-06T06:50:24Z"
lastCommitAt: "2026-12-21T10:59:32Z"
lastReleaseAt: "2026-12-21T10:54:26Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 77
undervaluedScore: 19
maintainers: ["imkamaran"]
openGraphImageUrl: "https://opengraph.githubassets.com/38da4c1221e673d070a4dd8676cf5a10e01544c64d159e9ba5f4df8f5a2cd56c/imkamaran/HideMyDevice"
---

# Hide My Device

**An open-source Xposed module that spoofs your device identifiers, so third-party apps that track users can't see your real ids.**

---

## Why

Many apps read hardware and SIM identifiers (IMEI, Android ID, MAC addresses, advertising ID and so on) to follow you across apps, reinstalls and factory resets. Hide My Device hooks the Android APIs those apps call and hands them values you choose, or realistic random ones, so your real identifiers stay private.

You decide which apps are affected: only the apps you tick in LSPosed see spoofed values. Everything else on the device keeps working normally.
