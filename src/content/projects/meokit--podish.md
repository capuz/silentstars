---
repo: "meokit/podish"
name: "podish"
description: "Linux environment on iOS"
readmeQualityOk: true
url: "https://github.com/meokit/podish"
homepage: "https://podish.meokit.com"
language: "C++"
languages: ["C++", "C#"]
languagePcts: [48, 41]
topics: ["emulator", "ios", "linux"]
stars: 37
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-04-25T15:05:17Z"
lastCommitAt: "2026-12-01T11:55:58Z"
lastReleaseAt: "2026-05-19T16:44:17Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 89
undervaluedScore: 40
maintainers: ["meokit"]
openGraphImageUrl: "https://opengraph.githubassets.com/e603b24c03cd50e1df810e4919eecd86238756b3e40ca4fc7d132052c8aaeecb/meokit/podish"
discussionCount: 2
---

# Podish

Podish runs unmodified 32-bit x86 Linux programs through a C++ CPU interpreter
and a C# Linux compatibility layer. Use the CLI on macOS, Linux, or Windows,
the SwiftUI app on iOS and macOS, or the [browser demo](https://podish.meokit.com).
For iOS sideloading, use the [AltStore feed](https://github.com/meokit/podish-altstore).

Podish emulates the CPU and implements Linux syscalls, processes, signals,
filesystems, and networking in userspace. Give it an IA-32 OCI image or a local
root filesystem to run a shell, compiler, or application.

## Quick Start

### Requirements

- .NET 11 SDK. [global.json](https://github.com/meokit/podish/blob/HEAD/global.json) sets the SDK floor and roll-forward policy.
- CMake 3.20 or newer, Python 3.10 or newer, and a Clang toolchain with C++23 support.
- Rust and Cargo for the native network stack.

On macOS, use the Xcode command-line tools. The Linux CI build uses Clang 20
with libc++ and libc++abi. On Windows x64, install the Visual Studio C++
toolchain with LLVM (`clang-cl`) and CMake tools (Ninja). See the package lists
and commands in the [CI workflow](https://github.com/meokit/podish/blob/HEAD/.github/workflows/ci.yml).
