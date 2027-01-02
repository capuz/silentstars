---
repo: "shibukawa/bacon"
name: "bacon"
description: "bare container runtime without Linux Kernel for mac/linux/windows"
readmeQualityOk: true
url: "https://github.com/shibukawa/bacon"
homepage: "https://shibukawa.github.io/bacon/"
language: "Go"
languages: ["Go"]
languagePcts: [84]
stars: 13
forks: 0
openIssues: 0
closedIssues: 1
watchers: 0
contributors: 2
recentReleases: 2
createdAt: "2026-12-17T00:32:15Z"
lastCommitAt: "2027-01-02T10:40:54Z"
lastReleaseAt: "2026-12-30T07:52:41Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 100
undervaluedScore: 56
maintainers: ["shibukawa", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/77c4d8027ef7b21dcc5770a22c6d1b8226ba685718d8dc0dbfaf08e662368e6d/shibukawa/bacon"
---

# bacon

A Docker-compatible container runtime for Windows that runs unmodified Linux programs
**without a Linux kernel**, on ARM64 (linux/arm64 images) and x86-64 (linux/amd64 images).
Each host runs the images of its own architecture only: there is no emulation of the other one.

Each container is a Windows Hypervisor Platform (WHP) partition with no guest kernel. Guest
programs run natively in user mode and every system call, page fault or other exception exits
to the host process, which implements the Linux system call interface in Go (similar in spirit
to gVisor, and to dockless on macOS). See [DESIGN.md](https://github.com/shibukawa/bacon/blob/HEAD/DESIGN.md).

- **ARM64**: guest code runs at EL0; EL1 only holds an exception vector table whose entries
  execute `hvc`.
- **x86-64**: guest code runs at CPL 3 with no ring-0 code at all. EFER.SCE is cleared so
  `syscall` raises `#UD`, and all exception vectors exit to the host. Tested on one AMD Zen 2
  machine so far; see [docs/x64-testing.md](https://github.com/shibukawa/bacon/blob/HEAD/docs/x64-testing.md). On Linux (KVM) a small
  ring-0 stub reports exceptions and system calls instead; see below.
