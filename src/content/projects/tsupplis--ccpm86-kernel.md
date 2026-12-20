---
repo: "tsupplis/ccpm86-kernel"
name: "ccpm86-kernel"
description: "Build from source of CCP/M-86 3.1 with pc-mode and Make it as usable as possible (Y2K, Interface...)"
readmeQualityOk: true
url: "https://github.com/tsupplis/ccpm86-kernel"
homepage: "https://tsupplis.github.io"
language: "C"
languages: ["C", "Python"]
languagePcts: [46, 27]
topics: ["cdos", "cpm86", "vintage", "ccpm86", "ccpm", "cpm", "os", "concurrent-dos", "assembler", "c"]
stars: 10
forks: 0
openIssues: 5
closedIssues: 29
watchers: 1
contributors: 1
recentReleases: 10
createdAt: "2022-12-31T08:27:26Z"
lastCommitAt: "2026-12-20T09:38:01Z"
lastReleaseAt: "2026-12-14T06:30:16Z"
status: "thriving"
tags: ["solo_builder", "release_machine"]
healthScore: 86
undervaluedScore: 81
maintainers: ["tsupplis"]
openGraphImageUrl: "https://opengraph.githubassets.com/f9ca7aa333da7d467f998e450937f679873c683b3544b57ffb9853cfc6614a72/tsupplis/ccpm86-kernel"
---

# Concurrent CP/M-86 and Concurrent CP/M-816 3.1 Kernels and Tools

## Synopsis

Releases include ready-to-boot disk images. The distribution builds from source. 
Deep code reviews and bug fixing has been performed.

This project rebuilds Digital Research’s Concurrent CP/M-86 3.1 for the IBM PC
and XT. **On a NEC V20 or V30, it boots as Concurrent CP/M-816 and provides a
multitasking CP/M-80 environment.** Unmodified 8080 CP/M 2.2 applications can
run on separate consoles alongside native CP/M-86 commands. The PC-MODE
edition can also run supported DOS programs at the same time.

`RUNZ80` provides **ultra fast** Z80 emulation for CP/M 2.2 programs.
On an 8086 or 8088, or whenever a program uses Z80 instructions, run
`RUNZ80 NAME.COM` to give it a 63,616-byte TPA and native OS services.
Software emulation is slower than V20 hardware execution. RUNZ80 ships on
the 320 KiB tools disk and the 1.44 MB native system and development disks.
