---
repo: "illustricious/gta-lcs-pc"
name: "gta-lcs-pc"
description: "GTA: Liberty City Stories (Android) as a native PC port for Windows, Linux and macOS: static recompilation being rewritten in Rust. Bring your own copy: the installer builds it on your computer."
readmeQualityOk: true
url: "https://github.com/illustricious/gta-lcs-pc"
language: "Rust"
languages: ["Rust", "C"]
languagePcts: [55, 36]
stars: 12
forks: 0
openIssues: 0
closedIssues: 1
watchers: 0
contributors: 2
recentReleases: 5
createdAt: "2026-11-13T12:53:30Z"
lastCommitAt: "2026-12-29T11:30:30Z"
lastReleaseAt: "2026-12-23T15:55:06Z"
status: "thriving"
tags: ["release_machine"]
healthScore: 89
undervaluedScore: 56
maintainers: ["illustricious"]
openGraphImageUrl: "https://opengraph.githubassets.com/55cf02a1628ae8c1958df62c98a7f5049efe11f15bc100c847b3c4176b81d0c2/illustricious/gta-lcs-pc"
---

# GTA: Liberty City Stories PC (static recompilation + Rust rewrite)

A native x86_64 port of **GTA: Liberty City Stories for Android (2.4.379)** for **Windows, Linux and macOS** (Intel). It starts as a static recompilation and is being rewritten in Rust, one function at a time:

- The game's own ARM64 libraries (`libGame.so`, `libopenal.so`, `libVendor_mpg123.so`) are translated to C and compiled for x64. There is no emulator or interpreter.
- Functions are then replaced by Rust in `engine/`. Whatever is not rewritten yet still runs as the original code.
- The operating-system services (files, threads, JNI, window, graphics, audio and input) are provided by a host runtime.

**This repository contains no game code and no game data.** You need your own copy of the Android game. The installer copies the data from your copy and recompiles its code on your computer.

## Download

All installers are on the [v0.4.0 release](https://github.com/illustricious/gta-lcs-pc/releases/tag/v0.4.0).
