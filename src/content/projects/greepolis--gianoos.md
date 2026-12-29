---
repo: "Greepolis/GianoOS"
name: "GianoOS"
description: "Experimental x86-64 operating system from scratch — UEFI, SMP, Linux syscall ABI, filesystems and TCP/IP."
readmeQualityOk: true
url: "https://github.com/Greepolis/GianoOS"
homepage: "https://greepolis.github.io/GianoOS/"
language: "C"
languages: ["C"]
languagePcts: [89]
topics: ["qemu", "kernel", "bare-metal", "linux-abi", "operating-system", "osdev", "smp", "systems-programming", "uefi", "windows-emulator"]
stars: 5
forks: 1
openIssues: 1
closedIssues: 244
watchers: 0
contributors: 3
recentReleases: 1
createdAt: "2026-04-02T19:45:49Z"
lastCommitAt: "2026-12-29T10:25:58Z"
lastReleaseAt: "2026-12-20T15:52:33Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 99
undervaluedScore: 76
maintainers: ["Greepolis", "dependabot[bot]"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1199867901/5d9f303a-a77b-4097-923e-bcd0824c81bf"
discussionCount: 5
---

# Giano OS — Experimental x86-64 Operating System

Giano OS is an open-source operating system built from scratch for **x86-64 PCs**.
It was called VibeOS until December 2026, and the repository and the names
inside the code still are.
It boots through **UEFI**, brings up multiple CPU cores (**SMP**), and runs
ELF64 programs in **ring 3** through a Linux-compatible system-call ABI.

The project explores kernel architecture, memory management, preemptive
multitasking, Linux userspace compatibility, filesystems, and TCP/IP networking.
It can be booted and tested with **QEMU + OVMF**, without physical hardware.

> **Project status:** alpha - the first release, `v0.1.0-alpha.1`, boots to
> a working command line. Experimental and actively developed. This is not a
> general-purpose replacement for Linux or Windows; see [What runs today](#what-runs-today)
> for implemented features and [Current Focus](#current-focus) for work in progress.

**Key areas:** x86-64 kernel · UEFI boot · SMP · ELF64 · Linux syscall ABI ·
copy-on-write fork · filesystems · TCP/IP · QEMU
