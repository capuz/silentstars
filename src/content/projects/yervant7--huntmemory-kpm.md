---
repo: "Yervant7/HuntMemory-KPM"
name: "HuntMemory-KPM"
description: "KPM For HuntMemory"
readmeQualityOk: true
url: "https://github.com/Yervant7/HuntMemory-KPM"
language: "C"
languages: ["C"]
languagePcts: [97]
stars: 12
forks: 10
openIssues: 0
closedIssues: 2
watchers: 1
contributors: 1
recentReleases: 3
createdAt: "2026-08-18T14:31:12Z"
lastCommitAt: "2026-12-15T15:03:55Z"
lastReleaseAt: "2026-11-24T04:09:01Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "fork_magnet"]
healthScore: 82
undervaluedScore: 39
maintainers: ["Yervant7"]
openGraphImageUrl: "https://opengraph.githubassets.com/71ab350dc9f324f94bb39e325253571b1977b05af809cfeab8607c31f199393f/Yervant7/HuntMemory-KPM"
---

# HuntMemory-KPM (HMKPM)

---

## Overview

**HuntMemory-KPM (`HMKPM`)** is a pure-C **KernelPatch Module (KPM)** for ARM64 (`aarch64`) Android/Linux kernels (**4.14** up to **< 6.13.0**).

It provides direct process memory read, write, virtual-to-physical (`V2P`) translation, and in-kernel memory scanning by walking hardware page tables (MMU translation) directly in kernel space, reducing the context-switch and per-call overhead compared to standard userspace interfaces such as `ptrace` or `process_vm_readv`.

---
