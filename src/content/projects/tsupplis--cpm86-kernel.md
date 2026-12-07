---
repo: "tsupplis/cpm86-kernel"
name: "cpm86-kernel"
description: "A commodity patched kernel and distribution from source for CP/M-86 and CP/M-816 1.1 focused on usability for retro computing fun"
readmeQualityOk: true
url: "https://github.com/tsupplis/cpm86-kernel"
homepage: "https://tsupplis.github.io"
language: "Python"
languages: ["Python"]
languagePcts: [59]
topics: ["assembler", "assembler-x86", "cpm", "cpm86", "os", "vintage", "v20-mbc", "plm", "asm", "assembly-x86"]
stars: 20
forks: 1
openIssues: 1
closedIssues: 17
watchers: 1
contributors: 1
recentReleases: 7
createdAt: "2022-12-09T13:55:47Z"
lastCommitAt: "2026-12-07T10:32:52Z"
lastReleaseAt: "2026-12-07T02:03:13Z"
status: "thriving"
tags: ["solo_builder", "release_machine"]
healthScore: 88
undervaluedScore: 74
maintainers: ["tsupplis"]
openGraphImageUrl: "https://opengraph.githubassets.com/7b755a6af1ec8c90615cc95d3bcb16f3261f7189a8e5f067efe887300f22e8ca/tsupplis/cpm86-kernel"
discussionCount: 0
---

# CP/M-86 and CP/M-816 Kernels and Base Tools

CP/M-86 and CP/M-816 1.1 kernels and commands for IBM PC/XT, emulators, V20 MBC and the AD8088 Card for Apple II. The project contains a full distribution of CP/M-86 1.1, patched, y2k compliant, enhanced and complete, for PC and PC XT built entirely from source.

On an 8086 or 8088, or for programs that use Z80 instructions, `RUNZ80 NAME.COM`
runs CP/M 2.2 software with a 62 KiB TPA. Software emulation is slower than
hardware 8080 execution on a V20/V30. File and console calls use native
CP/M-86 services.

Use `.zpm` to distinguish a Z80 program from a `.com` with the same base name.
`RUNZ80 NAME` tries `NAME.ZPM` first and falls back to `NAME.COM` if absent.
An explicit extension, as in `RUNZ80 NAME.COM`, selects only that file. [RUNZ80](https://github.com/tsupplis/cpm86-kernel/blob/HEAD/commands/runz80/README.md)

The CP/M-86 cross development toolkit [cpm86-crossdev](https://github.com/tsupplis/cpm86-crossdev) is used for building kernels, tools and distribution.
