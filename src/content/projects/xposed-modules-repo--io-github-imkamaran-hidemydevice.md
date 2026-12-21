---
repo: "Xposed-Modules-Repo/io.github.imkamaran.hidemydevice"
name: "io.github.imkamaran.hidemydevice"
description: "Hide My Device is an open-source Xposed module that spoofs your device identifiers, so third-party apps that track users can't see your real ids."
readmeQualityOk: true
url: "https://github.com/Xposed-Modules-Repo/io.github.imkamaran.hidemydevice"
homepage: "https://github.com/imkamaran/HideMyDevice"
language: "Java"
languages: ["Java"]
languagePcts: [100]
topics: ["android", "android-faker", "android-spoofer", "device-faker", "device-id", "lsposed", "lsposed-module"]
stars: 6
forks: 2
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 4
createdAt: "2026-10-06T07:16:46Z"
lastCommitAt: "2026-12-21T10:59:32Z"
lastReleaseAt: "2026-12-21T11:02:10Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 71
undervaluedScore: 37
maintainers: ["imkamaran"]
openGraphImageUrl: "https://opengraph.githubassets.com/4860baaa1bcca0ff366712376ac46215e3e62c066eb0ad19d8155ff534ce7634/Xposed-Modules-Repo/io.github.imkamaran.hidemydevice"
---

# Hide My Device

**An open-source Xposed module that spoofs your device identifiers, so third-party apps that track users can't see your real ids.**

---

## Why

Many apps read hardware and SIM identifiers (IMEI, Android ID, MAC addresses, advertising ID and so on) to follow you across apps, reinstalls and factory resets. Hide My Device hooks the Android APIs those apps call and hands them values you choose, or realistic random ones, so your real identifiers stay private.

You decide which apps are affected: only the apps you tick in LSPosed see spoofed values. Everything else on the device keeps working normally.
