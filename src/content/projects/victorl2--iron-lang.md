---
repo: "victorl2/iron-lang"
name: "iron-lang"
description: "A general-purpose programming language with explicit memory control, first-class concurrency, an optional borrow checker with readable code."
readmeQualityOk: true
url: "https://github.com/victorl2/iron-lang"
homepage: "https://ironlang.dev"
language: "C"
languages: ["C"]
languagePcts: [66]
topics: ["compiler", "iron", "iron-language", "language", "ironlang", "programming-language"]
stars: 9
forks: 1
openIssues: 627
closedIssues: 1571
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-03-25T14:47:20Z"
lastCommitAt: "2026-12-28T11:18:22Z"
lastReleaseAt: "2026-04-19T01:41:13Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "under_pressure"]
healthScore: 92
undervaluedScore: 63
maintainers: ["victorl2"]
openGraphImageUrl: "https://opengraph.githubassets.com/57b9f35d6bba590470b927502ee1b10f686c70e8a5439157a64638e9d53806cd/victorl2/iron-lang"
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

Pre-built binaries are available for **macOS** (arm64, x86_64), **Linux** (x86_64) and **Windows** (x86_64) on the [releases page](https://github.com/victorl2/iron-lang/releases).
## Why Iron?

- **Performance:** Iron compiles to C and produces native binaries with the runtime statically linked. No tracing garbage collector or Iron VM.

- **Control:** Choose stack allocation, explicit heap lifetimes, or reference-counted shared ownership, with compiler and runtime checks.
