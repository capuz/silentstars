---
repo: "Xaebia/sexos"
name: "sexos"
description: "SexOS — a ~128 KB Rust microkernel built around a single address space, capability IPC and PKU isolation."
readmeQualityOk: true
url: "https://github.com/Xaebia/sexos"
homepage: "https://xaebia.github.io/sexos/"
language: "Rust"
languages: ["Rust"]
languagePcts: [78]
topics: ["capability-security", "microkernel", "operating-system", "osdev", "rust", "sasos"]
stars: 62
forks: 5
openIssues: 12
closedIssues: 23
watchers: 1
contributors: 4
recentReleases: 5
createdAt: "2026-04-14T07:24:35Z"
lastCommitAt: "2027-01-01T09:22:40Z"
lastReleaseAt: "2026-12-23T07:40:04Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 91
undervaluedScore: 46
maintainers: ["xirtus"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1210203756/d1799491-b93e-400a-80c1-45d9500fa6ae"
discussionCount: 0
---

# SexOS

### A single-address-space Rust microkernel

[Website](https://sexos.dev) · [Architecture](https://github.com/Xaebia/sexos/blob/HEAD/ARCHITECTURE.md) · [Manual](https://github.com/Xaebia/sexos/blob/HEAD/docs/handoff_html/index.html) · [YouTube](https://youtube.com/playlist?list=PLtv6PF9o7eC59PC5cn49Wia-8ogZ6AxUn) · [Releases](https://github.com/Xaebia/sexos/releases)

SexOS is an experimental operating system built around a **single global virtual address space** instead of per-process page tables. Memory is globally addressable; authority is capability-controlled through `sex-pdx`; Intel PKU is used as an optional hardware enforcement accelerator. The kernel is written in Rust, and the userland is a set of protection-domain servers.

It is not a Linux distribution, not a drop-in replacement for Linux, and not production-ready. It is a testbed for a different OS model: one address space, explicit capabilities, deterministic epochs, and a very small kernel.
