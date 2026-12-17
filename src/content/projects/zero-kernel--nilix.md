---
repo: "Zero-kernel/Nilix"
name: "Nilix"
description: "A monolithic kernel in pure Rust, inspired by the Linux kernel"
readmeQualityOk: true
url: "https://github.com/Zero-kernel/Nilix"
language: "Rust"
languages: ["Rust"]
languagePcts: [93]
stars: 25
forks: 7
openIssues: 5
closedIssues: 42
watchers: 0
contributors: 3
recentReleases: 7
createdAt: "2025-09-02T13:13:56Z"
lastCommitAt: "2026-12-17T10:27:34Z"
lastReleaseAt: "2026-12-17T07:22:17Z"
status: "thriving"
tags: ["solo_builder", "release_machine"]
healthScore: 98
undervaluedScore: 70
maintainers: ["YUZHEthefool", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/ae58d0e589c8dee6c0cb7b0f61e80049ef4ad2be6af1a8513ad3ddd191d5ed8c/Zero-kernel/Nilix"
---

# Nilix

### An experimental x86_64 kernel, written from scratch in Rust

**N**ilix **I**s **L**inux **I**ndependent e**X**istence: a Linux-compatible syscall subset, a
capability/LSM security framework and SMP scheduling. It boots through UEFI and runs static
Ring-3 programs and real musl binaries, pthreads included.

**English** · [中文](https://github.com/Zero-kernel/Nilix/blob/HEAD/README_zh.md)

**[Why Nilix](#why-nilix) · [Status](#status) · [Capabilities](#capabilities) · [Architecture](#architecture) · [Quick Start](#quick-start) · [Tests and CI](#tests-and-ci) · [Roadmap](#roadmap) · [FAQ](#faq)**

---

## Why Nilix?

Nilix grows Linux compatibility one verified contract at a time, under one rule:
**Safety > Correctness > Efficiency > Performance**. It is not a Linux fork, and
compatibility is a goal, not a claim that arbitrary Linux applications or containers
already run.
