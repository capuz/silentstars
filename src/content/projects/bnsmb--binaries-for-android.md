---
repo: "bnsmb/binaries-for-Android"
name: "binaries-for-Android"
description: "This repository contains binaries that I compiled for Android on arm64 CPUs"
readmeQualityOk: true
url: "https://github.com/bnsmb/binaries-for-Android"
language: "Shell"
languages: ["Shell"]
languagePcts: [100]
stars: 62
forks: 7
openIssues: 0
closedIssues: 4
watchers: 1
contributors: 1
recentReleases: 0
createdAt: "2024-12-27T17:52:13Z"
lastCommitAt: "2026-12-27T15:25:25Z"
lastReleaseAt: "2026-07-19T12:19:03Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 87
undervaluedScore: 49
maintainers: ["bnsmb"]
openGraphImageUrl: "https://opengraph.githubassets.com/c9a5e0667e17b0a5fef63243fbd05cd67d95426625376cb65db74e5a137c55bf/bnsmb/binaries-for-Android"
---

# binaries-for-Android

This repository contains binaries I compiled for Android running on **arm64** CPUs (well, most of them)

The binaries in the directory **binaries** are all either static linked or dynamically linked for only the standard libraries from Android. They should therefore run on any Android OS
The binaries run on Android 13 and newer Android versions (most probably also on older versions)

Binaries in this repository as of **27.12.2026** are

| Binary | version | source code | comment |
| ---| ---| ---| --------------
| gdb18.1/*  | 18.1 | https://sourceware.org/gdb/ | see <a href="#gdb">below</a> for details | 
| static_gdb18.1/*  | 18.1 | https://sourceware.org/gdb/ | statically linked gdb binaries |
| 7zz_26.06_static  | 26.06 | https://www.7-zip.org | this is a statically linked binary |
| 7zz_26.06 | 26.06 | https://www.7-zip.org | |
| aapt2 | | |
| avc2inect | 1.3.4 | https://github.com/bnsmb/Tools-for-Android | a tool to convert avc:denied<br>messages to commands for<br>magiskpolicy or sepolicy-inject | 
| bash | 5.2.37|  https://www.gnu.org/software/bash/ | dynamically linked for the <br>Android OS libraries |
