---
repo: "tsupplis/cdos41-kernel"
name: "cdos41-kernel"
description: "Build from source of Concurrent DOS 4.1 Make it as usable as possible (Y2K, Interface...)"
readmeQualityOk: true
url: "https://github.com/tsupplis/cdos41-kernel"
homepage: "https://tsupplis.github.io"
language: "Python"
languages: ["Python", "C"]
languagePcts: [39, 34]
topics: ["assembler-x86", "assembly-8086", "assembly-x86", "c", "ccpm", "ccpm86", "cdos", "cpm", "cpm86", "dos"]
stars: 5
forks: 0
openIssues: 2
closedIssues: 31
watchers: 0
contributors: 1
recentReleases: 10
createdAt: "2026-10-29T00:45:20Z"
lastCommitAt: "2026-12-20T09:38:01Z"
lastReleaseAt: "2026-12-14T06:26:37Z"
status: "thriving"
tags: ["solo_builder", "release_machine"]
healthScore: 88
undervaluedScore: 67
maintainers: ["tsupplis"]
openGraphImageUrl: "https://opengraph.githubassets.com/94fdff5b7de4914d718120fe2342d9633793c2c656e873db9c790a99b92e04f2/tsupplis/cdos41-kernel"
---

# Concurrent DOS 4.11 Kernel and Tools

Releases include ready-to-boot disk images. The distribution builds from source. Deep code reviews and bug fixing has been performed.

This project preserves Digital Research's Concurrent DOS 4.11, multitasking OS (CCP/M-86 follow up),
including PC-MODE DOS 2.0 Compatibility, as a usable, rebuildable system for running and exploring
classic 16-bit software. It is also the last mainly CP/M-ish system produced. The successors will switch closer to DOS. 

To keep compatibility with CCP/M-86 and CCP/M-816, on NEC V20/V30 systems, `RUN80` runs CP/M 2.2 8080 programs **concurrently** with native CMD and DOS applications. For example, with the tools disk in B:, use `B:RUN80 B:HELLO.COM`. Bare `.COM` names still launch DOS programs.

`RUNZ80` provides **ultra fast** Z80 emulation for CP/M 2.2 programs.
On an 8086 or 8088, or whenever a program uses Z80 instructions, run
`RUNZ80 NAME.COM` to give it a 63,616-byte TPA.
Software emulation is slower than
V20/V30 hardware execution through RUN80. File and console calls use native
Concurrent DOS services. RUNZ80 ships on the 320 KiB tools disk and the
1.44 MB development disk.
