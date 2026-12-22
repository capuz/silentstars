---
repo: "Krilliac/DuetOS"
name: "DuetOS"
description: "Operating System with native windows application execution in mind"
readmeQualityOk: true
url: "https://github.com/Krilliac/DuetOS"
language: "C++"
languages: ["C++"]
languagePcts: [78]
topics: ["kernal", "linux", "operating-system", "os", "osdev", "rust-crate", "rust-lang", "visual-studio", "windows", "c"]
stars: 12
forks: 3
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 4
recentReleases: 0
createdAt: "2026-04-20T00:17:56Z"
lastCommitAt: "2026-12-22T20:21:11Z"
lastReleaseAt: "2026-06-06T16:10:33Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 90
undervaluedScore: 51
maintainers: ["Krilliac"]
openGraphImageUrl: "https://opengraph.githubassets.com/639daa7f1968880b514a4a19d4f722af7f5aedef0dc2d2327e11ac541d881308/Krilliac/DuetOS"
---

# DuetOS

**A from-scratch operating system that boots on real PC hardware and runs Windows `.exe` files natively** — not under a VM, not through Wine, not as an emulator on top of Linux. The PE loader, the NT syscall layer, and the reimplemented Win32 DLLs (`kernel32`, `ntdll`, `user32`, `gdi32`, `ucrtbase`, `msvcp140`, `d3d11`, …) live in this repo as a peer ABI alongside the native one.

Everything in that screenshot is painted in a single compose pass by our kernel-side compositor:
