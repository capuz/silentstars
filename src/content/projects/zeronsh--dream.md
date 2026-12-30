---
repo: "zeronsh/dream"
name: "dream"
description: "The Dream programming language: compiler, backend and standard library"
readmeQualityOk: true
url: "https://github.com/zeronsh/dream"
language: "Rust"
languages: ["Rust"]
languagePcts: [71]
topics: ["compiler", "formal-verification", "programming-language", "systems-programming"]
stars: 5
forks: 1
openIssues: 12
closedIssues: 67
watchers: 0
contributors: 3
recentReleases: 10
createdAt: "2026-12-22T02:03:44Z"
lastCommitAt: "2026-12-30T11:05:54Z"
lastReleaseAt: "2026-12-30T08:52:21Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 87
undervaluedScore: 65
maintainers: ["wingleeio"]
openGraphImageUrl: "https://opengraph.githubassets.com/b4446a1ec59c35c49282af6755faa5b8e35f9854533a5f781093ed60b63c543f/zeronsh/dream"
---

# Dream

A programming language with its own compiler. The goal: software as fast as the hardware allows, and as safe as that speed permits.

**This is an early preview (0.2).** The language still changes, and there will be bugs. Don't build anything on it yet that you can't afford to rewrite.

## Install

Linux (x86-64, ARM64) and macOS (Apple silicon):

```sh
curl -fsSL https://github.com/zeronsh/dream/releases/latest/download/install.sh | sh
```

Windows (x86-64), in PowerShell:

```powershell
irm https://github.com/zeronsh/dream/releases/latest/download/install.ps1 | iex
```

This puts one file, `dream`, into `~/.dream/bin` and adds that folder to your `PATH`. The first run prepares the standard library, which takes a second or two and about 30 MB of disk. To uninstall, delete `~/.dream`.

```sh
dream new hello
cd hello
dream run
```

`dream guide` shows the language in one page, `dream help` lists the commands.
