---
repo: "Galaxy-Expert/ForgeROM"
name: "ForgeROM"
description: "Custom ROM hub for Android devices"
readmeQualityOk: true
url: "https://github.com/Galaxy-Expert/ForgeROM"
homepage: "https://galaxy-expert.github.io/ForgeROM/"
language: "Kotlin"
languages: ["Kotlin"]
languagePcts: [100]
topics: ["android", "android-app", "android-application", "custom-recovery", "custom-rom", "customrom", "root", "root-utility", "rootkit"]
stars: 13
forks: 1
openIssues: 0
closedIssues: 1
watchers: 1
contributors: 1
recentReleases: 10
createdAt: "2026-10-04T18:58:16Z"
lastCommitAt: "2026-12-29T17:59:49Z"
lastReleaseAt: "2026-12-28T16:59:42Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 87
undervaluedScore: 59
maintainers: ["Galaxy-Expert", "github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/84cd23387373b6dbfb89b5c7fcb4115871f4232372c08b5bf772421932ef3e58/Galaxy-Expert/ForgeROM"
---

---

## Overview

**ForgeROM** is an open-source Android utility that detects your exact device codename, checks readiness requirements, and searches **official** custom ROM and recovery sources directly from your phone.

Whether you just want to browse verified builds or optionally queue a `.zip` install with **TWRP / OrangeFox** OpenRecoveryScript, ForgeROM keeps the process transparent and safe—with **no automatic data wipes**.

---

## Features

* **Automatic & Manual Device Detection** — Reads your device model and codename automatically, or lets you search Google's supported devices list manually (cached locally for offline convenience).
* **Official Source Search** — Finds verified builds from trusted ROM and recovery projects without sketchy mirrors.
* **Built-in Downloader & Verification** — Downloads files through Android's `DownloadManager` with live progress, HTTPS host filtering, ZIP header (`PK`) checks, and **SHA-256** verification.
* **Phone Readiness Check** — Quickly checks battery level, free storage, developer options, USB debugging, OEM unlocking, bootloader status, A/B slot layout, and Project Treble support.
