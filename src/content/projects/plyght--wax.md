---
repo: "plyght/wax"
name: "wax"
description: "wax is a fast Homebrew-compatible package manager, built in Rust."
readmeQualityOk: true
url: "https://github.com/plyght/wax"
language: "Rust"
languages: ["Rust"]
languagePcts: [100]
topics: ["brew", "homebrew", "linux", "mac", "macos", "package-manager", "rust"]
stars: 27
forks: 3
openIssues: 0
closedIssues: 5
watchers: 0
contributors: 7
recentReleases: 0
createdAt: "2026-01-08T19:38:36Z"
lastCommitAt: "2026-12-13T17:27:52Z"
lastReleaseAt: "2026-03-11T17:02:40Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 95
undervaluedScore: 57
maintainers: ["undivisible", "EightB1ts", "ampagent"]
openGraphImageUrl: "https://opengraph.githubassets.com/283437a3bcf87528a1b1c6e7c4042b4340e73758bf2853608d26648dacf33732/plyght/wax"
---

# Wax

**Fast, Homebrew-compatible package manager — instant search, parallel installs.**

A fast, modern package manager that leverages Homebrew's ecosystem without the overhead. Built in Rust for speed and reliability, wax provides 16-20x faster search operations and parallel installation workflows while maintaining full compatibility with Homebrew formulae and bottles.

## Quick Start

**Install (Linux and macOS):**

```bash
curl -fsSL https://raw.githubusercontent.com/plyght/wax/master/install.sh | bash
```

**Then run:**

```bash
wax update            # fetch the formula/cask index
wax search nginx      # search formulae and casks
wax install tree      # install a package
```

Windows one-liner, Cargo, and source builds are covered in [Installation](#installation).

## Overview

Wax reimagines package management by replacing Homebrew's git-based tap system with direct JSON API access and parallel async operations. It reads from the same bottle CDN and formula definitions but executes operations through a compiled binary with modern concurrency primitives. The result is a package manager that feels instant for read operations and maximizes throughput for installations.
