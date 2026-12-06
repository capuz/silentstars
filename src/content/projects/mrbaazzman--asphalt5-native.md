---
repo: "mrbaazzman/Asphalt5-Native"
name: "Asphalt5-Native"
description: "Native x86-64 recompilation of Asphalt 5 ; APK-driven builder, no emulator."
readmeQualityOk: true
url: "https://github.com/mrbaazzman/Asphalt5-Native"
language: "C"
languages: ["C"]
languagePcts: [100]
topics: ["gameloft", "native-port", "recompilation", "reverse-engineering", "windows", "asphalt5"]
stars: 42
forks: 1
openIssues: 1
closedIssues: 8
watchers: 4
contributors: 2
recentReleases: 10
createdAt: "2026-10-23T08:32:13Z"
lastCommitAt: "2026-12-06T12:21:17Z"
lastReleaseAt: "2026-11-01T07:06:40Z"
status: "newborn"
tags: ["hidden_gem", "release_machine"]
healthScore: 88
undervaluedScore: 17
maintainers: ["mrbaazzman"]
openGraphImageUrl: "https://opengraph.githubassets.com/d72b6b9013dfb08cbc40bde01eb1c70205c4b35915c9cb03bb4bcb3f350addeb/mrbaazzman/Asphalt5-Native"
---

# Asphalt 5 — Native Windows x86-64 Port (Multi-Edition)

Static ARMv7 / Ghidra P-code -> C11 -> MinGW-w64 x86-64 recompilation of **Asphalt 5** for Windows, supporting three Android editions out of a single installer and codebase:

- **Asphalt 5 HD 3.3.7** (`1024x600` design UI, Samsung Galaxy Tab) — native in-game OpenGL Gameloft CDN downloader or local `gamedata/`
- **Asphalt 5 3.4.1** (`854x480` WVGA design UI) — native in-game OpenGL Gameloft CDN downloader or local `gamedata_341/`
- **Asphalt 5 3.2.4 Sony Ericsson** (`854x480` WVGA design UI) — offline local `GloftA5HD` / `gamedata_324/` data pack with APK + Vorbis audio support

> **No copyrighted game files are included.** You must supply your own legally owned APK (and `GloftA5HD` data folder for 3.2.4 SE). There is no ARM interpreter, emulator, or Android runtime in the shipped binaries. See [NOTICE.md](https://github.com/mrbaazzman/Asphalt5-Native/blob/HEAD/NOTICE.md).
