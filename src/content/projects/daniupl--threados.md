---
repo: "DaniuPl/ThreadOS"
name: "ThreadOS"
description: "ThreadOS is an x86 operating system written from scratch in C and assembly"
readmeQualityOk: true
url: "https://github.com/DaniuPl/ThreadOS"
language: "C"
languages: ["C", "Python"]
languagePcts: [60, 33]
topics: ["c", "claude", "claude-ai", "claude-code", "development", "operating-system"]
stars: 10
forks: 0
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 2
recentReleases: 10
createdAt: "2026-06-12T08:24:54Z"
lastCommitAt: "2026-12-28T14:27:58Z"
lastReleaseAt: "2026-10-25T10:15:54Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 80
undervaluedScore: 51
maintainers: ["DaniuPl"]
openGraphImageUrl: "https://opengraph.githubassets.com/d5f455545318c17093a3b9af0ffbdc934bd12858e4fe10b4b547341b22e1eed8/DaniuPl/ThreadOS"
---

# ThreadOS

ThreadOS is an operating system for x86-64 PCs, written from scratch in C,
assembly and, for the newest drivers, Rust. It has its own kernel, drivers, filesystem, TCP/IP stack,
TLS 1.3, UEFI boot loader, installer and compositing desktop. It runs in
QEMU and on real UEFI PCs; an ARM64 kernel is on its way.

| | |
|---|---|
|  |  |
|  |  |

All of them are what QEMU's screen showed on a 1920x1080 panel
(`scripts/screenshots.py`).

**ThreadOS mobile** - the ARM64 kernel as a phone, on QEMU's `virt`
machine (`make run-phone`): the loading screen, the lock screen, home,
About and Draw, each 720x1280 as QEMU shows it, at half size.

- [Architecture](#architecture)
- [Installing on a PC](#installing-on-a-pc)
- [Building](#building)
- [Running in QEMU](#running-in-qemu)
- [Testing](#testing)
- [Repository layout](#repository-layout)
- [Maintenance](#maintenance)
- [Features](#features)
- [Roadmap](#roadmap)

## Architecture

**One PC kernel, and an ARM64 one on its way.**
