---
repo: "KIexster/Project-Lightkeeper"
name: "Project-Lightkeeper"
description: "Destiny Rising preservation: native Windows loader and local server emulator"
readmeQualityOk: true
url: "https://github.com/KIexster/Project-Lightkeeper"
language: "C"
languages: ["C", "Python"]
languagePcts: [64, 24]
stars: 8
forks: 6
openIssues: 11
closedIssues: 38
watchers: 0
contributors: 5
recentReleases: 0
createdAt: "2026-12-22T00:53:47Z"
lastCommitAt: "2026-12-26T10:31:18Z"
status: "newborn"
tags: ["hidden_gem", "fork_magnet"]
healthScore: 95
undervaluedScore: 60
maintainers: ["KIexster", "claude", "Broadcastsage"]
openGraphImageUrl: "https://opengraph.githubassets.com/61760bffe8aea70ff73285f05df2c95041113adc901e056e686aa39842ac8569/KIexster/Project-Lightkeeper"
---

# Project Lightkeeper

A preservation project for **Destiny Rising** (NetEase, Android). The official servers shut down in
February 2027; this project runs the game on Windows and replaces the online services with a local
server emulator, so the game stays playable afterwards.

**This repository contains no game files.** Everyone supplies their own legally obtained copy of the
game (APK, OBB and data). Only our own code and documentation live here.

## How it works

The APK already ships `libGame.so` built for **x86_64**. Instead of recompiling or rewriting the
engine, `drloader` is a native Windows program that:

1. Loads the game's ELF libraries into memory (custom ELF loader, `fs:`→`gs:` TLS rewrite).
2. Resolves their Android imports with our own implementations on top of Win32 (a "bionic shim").
3. Provides a minimal fake JVM/JNI that answers the engine's calls into Java, including the NetEase SDK.
4. Bridges Vulkan to a Win32 window, mouse/keyboard to Android input events, OpenSL ES to WASAPI.
5. Keeps networking **off** by default. With `--server PORT`, every connection goes to the local
   server emulator on loopback; nothing ever reaches the official servers.
