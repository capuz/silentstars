---
repo: "victorl2/iron-lang"
name: "iron-lang"
description: "A general-purpose native programming language with explicit memory control, first-class concurrency, and readable code."
readmeQualityOk: true
url: "https://github.com/victorl2/iron-lang"
homepage: "https://ironlang.dev"
language: "C"
languages: ["C"]
languagePcts: [70]
topics: ["compiler", "iron", "iron-language", "language", "ironlang", "programming-language"]
stars: 9
forks: 1
openIssues: 368
closedIssues: 1081
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-03-25T14:47:20Z"
lastCommitAt: "2026-12-18T09:22:51Z"
lastReleaseAt: "2026-04-19T01:41:13Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "under_pressure"]
healthScore: 95
undervaluedScore: 62
maintainers: ["victorl2"]
openGraphImageUrl: "https://opengraph.githubassets.com/86ee3e715b66bc9b8c681a420eb06d6995dd358941c8c0f788ac04e0daa4fdb9/victorl2/iron-lang"
---

# The Iron Programming Language

**Native performance. Explicit control. Readable code.**

[Iron] is a general-purpose native programming language for command-line tools,
network services, data processing, simulations, and games. It combines explicit
memory management and first-class concurrency with a clear, strongly typed syntax.

This repository contains the compiler, standard library, and documentation.

> **Alpha** — early release, expect breaking changes.

[Iron]: https://github.com/victorl2/iron-lang

## Install

```sh
curl --proto '=https' --tlsv1.2 -sSfL https://ironlang.dev/install.sh | sh
```

On Windows, in PowerShell:

```powershell
irm https://ironlang.dev/install.ps1 | iex
```

Pre-built binaries are available for **macOS** (arm64, x86_64), **Linux** (x86_64) and **Windows** (x86_64) on the [releases page](https://github.com/victorl2/iron-lang/releases). Iron compiles programs with its own pinned C toolchain, downloaded on first use. The system provides the C library: the C library development package on Linux and the Xcode command line tools on macOS; the Windows archive carries the runtime, so neither Visual Studio nor its Build Tools is needed.
