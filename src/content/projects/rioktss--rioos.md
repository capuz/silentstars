---
repo: "rioktss/RioOS"
name: "RioOS"
description: "A simple ARM64 bare-metal operating system powered by MyKernel"
readmeQualityOk: true
url: "https://github.com/rioktss/RioOS"
homepage: "https://rioktss.github.io/RioOS/"
language: "C++"
languages: ["C++"]
languagePcts: [85]
topics: ["aarch64", "arm64", "bare-metal", "c-plus-plus", "cpp", "hobby-kernel", "hobby-os", "kernel", "kernel-from-scratch", "operating-system"]
stars: 6
forks: 0
openIssues: 1
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 1
createdAt: "2026-10-06T15:38:09Z"
lastCommitAt: "2026-12-05T12:23:47Z"
lastReleaseAt: "2026-11-06T13:03:12Z"
status: "thriving"
tags: ["solo_builder", "needs_contributors"]
healthScore: 78
undervaluedScore: 44
maintainers: ["rioktss"]
openGraphImageUrl: "https://opengraph.githubassets.com/3a09549ff25356a571398df72046eac17fba4635c9b15eaec56e2040bfdebe1d/rioktss/RioOS"
---

# RioOS

  Built around the custom MyKernel kernel and designed to boot on QEMU <code>virt</code>.

# RioOS Preview

*RioOS running on QEMU system aarch64*

## About RioOS

RioOS is an educational **bare-metal ARM64/AArch64 operating-system project**. It boots the custom MyKernel kernel directly in QEMU rather than running as a Linux application. The host operating system supplies the compiler, linker, tests, and QEMU; the guest kernel is freestanding C++17 plus assembly.

**Current source baseline: v1.17.0 (**alarms, the timer and the Phone ring-back tone are audible** through the virtio-sound driver, **Settings that work** - dark mode, brightness, volumes, wallpaper and time zone are saved to disk - and a **GUI that keeps running during long shell commands**, plus a faster home screen) on top of v1.16.0 (an **on-screen keyboard** so the whole GUI works by touch or mouse, and a **Files app** that browses, opens, renames, deletes and creates files and folders on the kernel's file system) on top of v1.15.1 (the idle CPU is now ~1-2 % of a host core instead of 100 %: the kernel sleeps in `wfi` when nothing is ready) and v1.15.0 — a native phone-style GUI and Linux-like display modes…
