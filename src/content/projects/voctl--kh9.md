---
repo: "Voctl/kh9"
name: "kh9"
description: "A free and open-source 64-bit operating system written from scratch, focused on simplicity, education, and understanding how computers work from the ground up by amista denis"
readmeQualityOk: true
url: "https://github.com/Voctl/kh9"
language: "C"
languages: ["C"]
languagePcts: [93]
topics: ["64-bit", "hobby-os", "os", "unix", "x86-64"]
stars: 40
forks: 3
openIssues: 1
closedIssues: 6
watchers: 1
contributors: 1
recentReleases: 1
createdAt: "2026-04-05T23:08:02Z"
lastCommitAt: "2026-12-19T16:44:18Z"
lastReleaseAt: "2026-10-17T11:16:36Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 91
undervaluedScore: 33
maintainers: ["Voctl"]
openGraphImageUrl: "https://opengraph.githubassets.com/dd709757154f5aacb057719970226437262c07575458e8a321b2f1f83933b568/Voctl/kh9"
---

# kh9

To build kh9, clone the repository using `git clone https://github.com/Voctl/kh9.git` and enter the project directory with `cd kh9`. The build environment requires GNU Make, GCC, G++, NASM, GNU Binutils, GRUB 2 with Multiboot2 support, and Xorriso. Run `make iso` to compile the kernel, link the resulting objects, and generate the bootable `kh9.iso` image. To launch the system in QEMU, run `make run`. The default configuration uses two virtual CPUs, 2 GiB of memory, KVM acceleration, and the repository's `disk.img` as a virtual hard disk. To remove generated build artifacts, run `make clean`.

kh9 is an independent hobby operating system for the x86-64 architecture, written primarily in C and C++, with assembly used for architecture-specific operations. It is developed from scratch as an exploration of operating system design, low-level programming, and computer architecture. The project is not based on Linux or BSD and maintains its own kernel, boot process, memory management, hardware interfaces, and system components.
