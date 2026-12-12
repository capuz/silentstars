---
repo: "davidly/armos"
name: "armos"
description: "Runs Linux Arm64 binaries on other platforms including Windows on AMD64/ARM64, Linux on RISC-V, etc."
readmeQualityOk: true
url: "https://github.com/davidly/armos"
language: "C"
languages: ["C", "C++"]
languagePcts: [44, 44]
stars: 5
forks: 2
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 2
recentReleases: 0
createdAt: "2024-11-15T22:59:06Z"
lastCommitAt: "2026-12-12T18:52:51Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 72
undervaluedScore: 70
maintainers: ["davidly"]
openGraphImageUrl: "https://opengraph.githubassets.com/6f5f8cb5d3dca979a56fbff5e7817a1adfe10aeae2c4e9f8daa73c4ef435bb7d/davidly/armos"
---

# ArmOS
Runs Linux Arm64 binaries on platforms including Windows on x32/AMD64/ARM64, macOS on Apple silicon, Linux on RISC-V64, Arm32, Arm64, AMD64, etc.

ArmOS is a C++ app that can load and run standard/ELF Linux Arm64 binaries on other platforms. It emulates the Arm64 ISA and Linux syscalls sufficiently for many small apps to work.

## Caveats
* Only a subset (perhaps 50%) of Base and SIMD&FP instructions are implemented. Specifically, those instructions the g++, Clang-14, Clang-18, and Rust compilers emit for the test apps in this repo along with their language runtimes. It's not too hard to find new C++ or Rust programs that won't run because the instructions they require aren't implemented.
* Linux emulation is limited to one core with one thread. Syscalls for time, file system, mmap, brk, and other basic services exist, but there is no support for threads, child process creation, networking, and a long list of other basic system services.
* Apps must be linked static; ArmOS doesn't load dependent libraries at runtime. Use -static with ld, clang, or g++. Use -C target-feature=+crt-static for Rust apps.
