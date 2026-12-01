---
repo: "MacroMag-os/MacroMag-os"
name: "MacroMag-os"
description: "MacroMag OS is a modern, Linux Distribution operating system powered by a stripped-down Linux Kernel and the Virtualized Object Shell (VOS). Built from the ground up in Rust and C, it eliminates legacy GNU clutter, boosts performance, and breathes new life into older hardware to fight e-waste. Available in open-source Community (GPL v3)"
readmeQualityOk: true
url: "https://github.com/MacroMag-os/MacroMag-os"
homepage: "https://macromag.org"
language: "Rust"
languages: ["Rust"]
languagePcts: [80]
topics: ["digitalsovereignty", "linuxfoundation", "opensource", "openssf", "riscv", "rustlang", "arm64", "arm64-linux", "distributed", "distributed-systems"]
stars: 6
forks: 4
openIssues: 8
closedIssues: 26
watchers: 3
contributors: 5
recentReleases: 10
createdAt: "2026-10-16T01:01:13Z"
lastCommitAt: "2026-12-01T12:00:25Z"
lastReleaseAt: "2026-11-22T21:48:29Z"
status: "newborn"
tags: ["hidden_gem", "funded", "release_machine"]
healthScore: 95
undervaluedScore: 69
maintainers: ["maldyrek", "sxalanek", "adrianmorawski713"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1421486557/cba38daf-793a-4c6f-825c-6a87c85227f2"
fundingLinks: ["OPEN_COLLECTIVE:https://opencollective.com/macromag"]
discussionCount: 15
---

# MacroMag OS: Modular Linux Distribution by Adrian Morawski

Minimalist,Linux distribution (`x86_64` & `aarch64`) powered by a stripped-down Linux Kernel and the **Virtualized Object Shell (VOS)**, written in Rust and C to replace legacy GNU/POSIX utilities with typed in-memory object pipelines.

## Website of Macromag
**[Website](https://macromag.org)**

## How to install tools

**mur sync**    **mur install <pkg>**         **mur list**

## Architecture Overview

- **Init & VOS Runtime (`userspace/vos`):** Statically compiled Rust PID 1 (`/init`, ~400 KB) that mounts virtual filesystems, handles zombie processes, initializes networking, and executes typed object pipelines with a fallback to `/bin/sh`.
- **Package Manager (`userspace/mur`):** Lightweight Rust CLI fetching `mur.pkg` manifests via `curl` and `tar` with SHA-256 verification.
- **Base Image Builder (`buildiso.sh`):** Creates hybrid bootable ISOs combining the Linux kernel, static BusyBox, Dropbear SSH, `fastfetch`, and GRUB.

## VOS Syntax & Built-in Modules

Passes structured `VosObject` vectors (`Int`, `Float`, `Bytes`, `Bool`, `Text`) in RAM instead of parsing text streams:
