---
repo: "Voctl/Khazar"
name: "Khazar"
description: "A free and open-source 64-bit operating system written from scratch, focused on simplicity, education, and understanding how computers work from the ground up by amista denis"
readmeQualityOk: true
url: "https://github.com/Voctl/Khazar"
language: "C"
languages: ["C"]
languagePcts: [91]
topics: ["64-bit", "hobby-os", "os", "unix", "x86-64"]
stars: 40
forks: 3
openIssues: 1
closedIssues: 6
watchers: 1
contributors: 1
recentReleases: 1
createdAt: "2026-04-05T23:08:02Z"
lastCommitAt: "2026-12-18T22:21:41Z"
lastReleaseAt: "2026-10-17T11:16:36Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 91
undervaluedScore: 26
maintainers: ["Voctl"]
openGraphImageUrl: "https://opengraph.githubassets.com/f1ceb76f37139632364a533ff3a3924418ed3a45c6e8a23a772902a5569a1ef7/Voctl/Khazar"
---

# Khazar

To build Khazar, clone the repository using `git clone https://github.com/Voctl/Khazar.git` and enter the project directory with `cd Khazar`. The build environment requires GNU Make, GCC, G++, NASM, GNU Binutils, GRUB 2 with Multiboot2 support, and Xorriso. Run `make iso` to compile the kernel, link the resulting objects, and generate the bootable `khazar.iso` image. To launch the system in QEMU, run `make run`. The default configuration uses two virtual CPUs, 2 GiB of memory, KVM acceleration, and the repository's `disk.img` as a virtual hard disk. To remove generated build artifacts, run `make clean`.

Khazar is an independent hobby operating system for the x86-64 architecture, written primarily in C and C++, with assembly used for architecture-specific operations. It is developed from scratch as an exploration of operating system design, low-level programming, and computer architecture. The project is not based on Linux or BSD and maintains its own kernel, boot process, memory management, hardware interfaces, and system components.
