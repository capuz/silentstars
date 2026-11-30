---
repo: "Almamu/gtasa-android-matching"
name: "gtasa-android-matching"
description: "A matching decompilation attempt for GTA San Andreas v2.10 APK"
readmeQualityOk: true
url: "https://github.com/Almamu/gtasa-android-matching"
language: "C++"
languages: ["C++"]
languagePcts: [89]
stars: 16
forks: 8
openIssues: 13
closedIssues: 1200
watchers: 0
contributors: 6
recentReleases: 0
createdAt: "2026-10-18T16:09:06Z"
lastCommitAt: "2026-11-30T14:34:28Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 100
undervaluedScore: 53
maintainers: ["Almamu"]
openGraphImageUrl: "https://opengraph.githubassets.com/4a35953c11e75ccfb44bcf204d330dcf1a3ff61b3fcadb923ffa6e7df5421d5a/Almamu/gtasa-android-matching"
---

# gtasa-android

A reverse engineering project for the Android version of Grand Theft Auto: San Andreas (v2.10).

## Goals

1. **Matching build of the Android binary.** Rebuild `libGTASA.so` from reconstructed C++ source, using the
   original compiler, so that the generated code matches the shipped binary function by function.
2. **PC build.** Compare the matched source against the PC version of the game and use it to produce a build
   that runs on PC.

## Why the Android version

The Android release ships `libGTASA.so` with **full DWARF debug info and an unstripped symbol table**, which the
PC executable does not. That gives us, for free:

- every function's name, signature, parameters and local variables
- complete class/struct/union/enum definitions with member names and offsets
  (e.g. `CPed` is `0x7A4` bytes on armv7, `0x988` on arm64)
- the original source file layout (`C:\Projects\GTASANew\Code\...`): 537 game source files, plus 174 files from the
  mobile RenderWare SDK (`RWMBR`) and an OS wrapper layer
- line tables mapping code back to source lines

## Target binaries

Taken from `gtasa-v2.10.apk`:
