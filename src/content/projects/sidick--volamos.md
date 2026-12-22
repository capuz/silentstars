---
repo: "sidick/volamos"
name: "volamos"
description: "API-level AmigaOS runtime in Rust: run classic Amiga m68k CLI binaries directly on macOS, Linux and Windows, no Kickstart ROM required"
readmeQualityOk: true
url: "https://github.com/sidick/volamos"
homepage: "https://sidick.github.io/volamos/"
language: "Rust"
languages: ["Rust"]
languagePcts: [92]
topics: ["amiga", "amigaos", "cli", "emulator", "m68k", "motorola-68000", "retrocomputing", "rust"]
stars: 14
forks: 3
openIssues: 38
closedIssues: 173
watchers: 0
contributors: 5
recentReleases: 3
createdAt: "2026-08-18T10:26:16Z"
lastCommitAt: "2026-12-22T12:59:29Z"
lastReleaseAt: "2026-10-14T13:53:14Z"
status: "thriving"
tags: []
healthScore: 96
undervaluedScore: 58
maintainers: ["sidick", "renovate[bot]", "codewiz"]
openGraphImageUrl: "https://opengraph.githubassets.com/21ef77b9e7a7cdfffd03b66f87db1702a9184554ec1682c0efecd09726cecbfd/sidick/volamos"
---

# volamos

volamos is a Rust-native, Wine-style runtime for classic AmigaOS m68k CLI
binaries. It runs 68k console programs — compilers, assemblers, linkers,
file utilities, and the like — directly on macOS and Linux by emulating the
m68k CPU and reimplementing `exec.library`/`dos.library` calls at the API
boundary on the host OS, rather than emulating an entire Amiga.

There is no full-system emulation and no GUI or custom-chip (graphics,
audio, disk hardware) support: volamos is aimed squarely at running
command-line tools, not games or Workbench applications. It is a spiritual
successor to [`vamos`](https://github.com/cnvogelg/amitools), the Python
implementation of the same idea from the `amitools` package.
