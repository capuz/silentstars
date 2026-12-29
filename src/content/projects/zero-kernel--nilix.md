---
repo: "Zero-kernel/Nilix"
name: "Nilix"
description: "A monolithic kernel in pure Rust, inspired by the Linux kernel"
readmeQualityOk: true
url: "https://github.com/Zero-kernel/Nilix"
language: "Rust"
languages: ["Rust"]
languagePcts: [95]
stars: 25
forks: 8
openIssues: 81
closedIssues: 91
watchers: 0
contributors: 4
recentReleases: 10
createdAt: "2025-09-02T13:13:56Z"
lastCommitAt: "2026-12-29T13:35:12Z"
lastReleaseAt: "2026-12-22T07:43:12Z"
status: "thriving"
tags: ["solo_builder", "release_machine"]
healthScore: 89
undervaluedScore: 66
maintainers: ["YUZHEthefool", "carlosqwqqwq"]
openGraphImageUrl: "https://opengraph.githubassets.com/ae58d0e589c8dee6c0cb7b0f61e80049ef4ad2be6af1a8513ad3ddd191d5ed8c/Zero-kernel/Nilix"
---

# Nilix

### An experimental x86_64 kernel and OS, written from scratch in Rust

**N**ilix **I**s **L**inux **I**ndependent e**X**istence: a clean-room Rust x86_64 kernel
implementing a broad Linux-compatible syscall ABI, capability/LSM/Landlock/seccomp/eBPF
security architecture, and EEVDF SMP scheduling. It boots through UEFI and runs both static
musl binaries and dynamic **GNU/glibc 2.41** (`ET_DYN` + vDSO) workloads — including
Wayland desktops (**GNOME Shell 48**, **KDE Plasma 6**, **Weston 14**), Firefox ESR,
BusyBox OCI containers, Node.js, and Rust toolchains.

**English** · [中文](https://github.com/Zero-kernel/Nilix/blob/HEAD/README_zh.md)

**[Why Nilix](#why-nilix) · [Status](#status) · [Capabilities](#capabilities) · [Architecture](#architecture) · [Quick Start](#quick-start) · [Tests and CI](#tests-and-ci) · [Roadmap](#roadmap) · [FAQ](#faq)**

---
