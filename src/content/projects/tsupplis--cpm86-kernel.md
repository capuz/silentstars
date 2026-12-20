---
repo: "tsupplis/cpm86-kernel"
name: "cpm86-kernel"
description: "A commodity patched kernel and distribution from source for CP/M-86 and CP/M-816 1.1 focused on usability for retro computing fun"
readmeQualityOk: true
url: "https://github.com/tsupplis/cpm86-kernel"
homepage: "https://tsupplis.github.io"
language: "Python"
languages: ["Python"]
languagePcts: [55]
topics: ["assembler", "assembler-x86", "cpm", "cpm86", "os", "vintage", "v20-mbc", "plm", "asm", "assembly-x86"]
stars: 21
forks: 1
openIssues: 2
closedIssues: 19
watchers: 1
contributors: 1
recentReleases: 10
createdAt: "2022-12-09T13:55:47Z"
lastCommitAt: "2026-12-20T09:38:02Z"
lastReleaseAt: "2026-12-14T06:19:53Z"
status: "thriving"
tags: ["solo_builder", "release_machine"]
healthScore: 87
undervaluedScore: 72
maintainers: ["tsupplis"]
openGraphImageUrl: "https://opengraph.githubassets.com/f064eff0635a771ecd53b508471fe3059e8bfa356a1009c6dae5d1c2e290776a/tsupplis/cpm86-kernel"
discussionCount: 0
---

# CP/M-86 and CP/M-816 Kernels and Base Tools

Releases include ready-to-boot disk images. The distribution builds from source. Deep code reviews and bug fixing has been performed.

CP/M-86 and CP/M-816 1.1 kernels and commands for IBM PC/XT, emulators, V20 MBC and the AD8088 Card for Apple II. The project contains a full distribution of CP/M-86 1.1, patched, y2k compliant, enhanced and complete, for PC and PC XT built entirely from source.

`RUNZ80` provides **ultra fast** Z80 emulation for CP/M 2.2 programs.
On an 8086 or 8088, or whenever a program uses Z80 instructions, run
`RUNZ80 NAME.COM` to give it a 63,616-byte TPA.
Software emulation is slower than
hardware 8080 execution on a V20/V30. File and console calls use native
CP/M-86 services.

Use `.zpm` to distinguish a Z80 program from a `.com` with the same base name.
`RUNZ80 NAME` tries `NAME.ZPM` first and falls back to `NAME.COM` if absent.
An explicit extension, as in `RUNZ80 NAME.COM`, selects only that file. [RUNZ80](https://github.com/tsupplis/cpm86-kernel/blob/HEAD/commands/runz80/README.md)

[Build instructions and regression checks](https://github.com/tsupplis/cpm86-kernel/blob/HEAD/BUILD.md)
