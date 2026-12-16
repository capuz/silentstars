---
repo: "kovalang-org/kova"
name: "kova"
description: "The systems language for agent swarms. Build dozens of parallel worktrees in under a second, at a fraction of the RAM and disk. Memory-safe, and as fast as C."
readmeQualityOk: true
url: "https://github.com/kovalang-org/kova"
language: "Zig"
languages: ["Zig"]
languagePcts: [58]
stars: 10
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 1
createdAt: "2026-12-09T09:03:10Z"
lastCommitAt: "2026-12-16T14:41:26Z"
lastReleaseAt: "2026-12-15T03:53:10Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 80
undervaluedScore: 45
maintainers: ["AaronCQL"]
openGraphImageUrl: "https://opengraph.githubassets.com/6d47ad44b71b86424c1749cf114cb3c72b8e2f6631c55fd7789d92574c3734e6/kovalang-org/kova"
---

# Kova

**The systems language for agent swarms. Build dozens of parallel worktrees in under a second, at a fraction of the RAM and disk. Memory-safe, and as fast as C.**

> **Important**
>
> Kova is experimental. The syntax and standard library may change without notice. Currently, only Linux (x86-64, arm64) and macOS (Apple silicon) are supported. See [Status](#status).

## Quick Start

Install the latest release:

```sh
curl -fsSL https://raw.githubusercontent.com/kovalang-org/kova/main/install.sh | sh
```

Then, write and run a program:

```sh
kova init hello && cd hello
kova run    # Hello, Kova!
kova test
```

**For agents**: start at `kova doc`, which contains all the docs necessary to write idiomatic Kova.

## The Problem

Existing languages were built for one person waiting on a single build. A swarm of agents breaks that assumption in three ways:
