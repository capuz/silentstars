---
repo: "Ybucaille/nativ64"
name: "nativ64"
description: "Windows host APIs reimplemented natively on Linux, so Xbox Series games run without Wine or Proton. Rust, base-agnostic, function by function."
readmeQualityOk: true
url: "https://github.com/Ybucaille/nativ64"
language: "Rust"
languages: ["Rust"]
languagePcts: [99]
topics: ["compatibility-layer", "crt", "emulation", "ffi", "futex", "game-preservation", "gaming", "good-first-issue", "hle", "linux"]
stars: 18
forks: 3
openIssues: 5
closedIssues: 10
watchers: 1
contributors: 3
recentReleases: 0
createdAt: "2026-11-24T00:57:47Z"
lastCommitAt: "2026-12-14T10:02:47Z"
status: "thriving"
tags: ["solo_builder", "needs_contributors"]
healthScore: 93
undervaluedScore: 42
maintainers: ["Ybucaille"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1469487181/cd226a25-782f-4c52-b9f3-3e8328c2b3b9"
discussionCount: 0
---

# nativ64

**Xbox Series games on Linux, natively: no Wine, no Proton, function by function.**

> **Legal, read first.** nativ64 ships no game files, no console system files and nothing
> extracted from them, and never will. You must own a legitimate copy of any title you run
> and dump it yourself. The project does not name any specific game or publisher, in the
> repository or in issues and pull requests, and asks contributors to do the same. See
> [Official repository, forks and legal](#official-repository-forks-and-legal) and
> [Legal and contributions](#legal-and-contributions).

Compatibility layers and recompilers already run Xbox Series code on a Windows PC.
Underneath, they all lean on the same thing: hundreds of Windows APIs borrowed from the
host (`kernel32`, `ntdll`, the C runtime, threads, files, sockets...). nativ64 rewrites
those APIs natively on Linux, as a standalone library that any of these projects can
load through a thin adapter.
