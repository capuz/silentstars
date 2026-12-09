---
repo: "pbalduino/menios"
name: "menios"
description: "meniOS is an operating system project written from scratch for fun"
readmeQualityOk: true
url: "https://github.com/pbalduino/menios"
language: "C"
languages: ["C"]
languagePcts: [93]
topics: ["operating-system", "hobby-os"]
stars: 42
forks: 1
openIssues: 151
closedIssues: 280
watchers: 3
contributors: 2
recentReleases: 0
createdAt: "2020-09-01T21:49:21Z"
lastCommitAt: "2026-12-09T17:11:01Z"
lastReleaseAt: "2024-10-29T16:54:11Z"
status: "thriving"
tags: ["solo_builder", "needs_contributors", "hidden_gem", "legacy_hero", "under_pressure"]
healthScore: 76
undervaluedScore: 48
maintainers: ["pbalduino"]
openGraphImageUrl: "https://opengraph.githubassets.com/3dffada5fc5e4a5baf92613454d2e1275a016668dd9b288df8a07fe25ec65849/pbalduino/menios"
discussionCount: 0
---

# MeniOS

> A hobby x86-64 operating system written in C and Assembly. Doom runs in userland today; the long-term target is reliable boots on real hardware.

## Overview

- Limine-based boot, SMP-ready kernel, and uACPI hardware discovery.
- Preemptive scheduler with fork/exec/wait, signals, shared memory, and fast syscalls.
- Virtual file system with FAT32 read/write, block cache, and `/dev` nodes (`null`, `zero`, `tty0`, `fb0`).
- Mosh interactive shell (history, completion, job control), moe text editor, and core `/bin` utilities.
- e1000 networking with IPv4/ARP/ICMP, UDP/TCP sockets, DHCP, DNS and persistent boot configuration.
- doomgeneric port bundled as a userland game target.
- Vendored [Tiny C Compiler (TCC) 0.9.24](https://bellard.org/tcc/) under `vendor/tcc-0.9.24/`.
- Vendored [GNU binutils 2.45](https://www.gnu.org/software/binutils/) under `vendor/binutils-2.45/` for native assembler/linker work.

## Goals

- ✅ Run classic Doom in userland
- 🚀 Bring-up on real hardware (current long-term objective)
- 🎨 Complete graphical user interface with compositor and window manager (next major milestone)
