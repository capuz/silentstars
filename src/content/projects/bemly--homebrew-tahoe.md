---
repo: "Bemly/homebrew-tahoe"
name: "homebrew-tahoe"
description: "Personal Homebrew tap for macOS 26 (Tahoe) x86_64 (Intel)"
readmeQualityOk: true
url: "https://github.com/Bemly/homebrew-tahoe"
homepage: "http://brew.bemly.moe/"
language: "Ruby"
languages: ["Ruby", "Swift"]
languagePcts: [56, 26]
topics: ["brew", "brew-tap", "brewing-software", "homebrew", "homebrew-cask", "homebrew-formula", "homebrew-tap", "intel", "tahoe", "tahoe-hackintosh"]
stars: 5
forks: 0
openIssues: 0
closedIssues: 5
watchers: 0
contributors: 2
recentReleases: 5
createdAt: "2026-09-02T12:26:37Z"
lastCommitAt: "2026-12-07T12:29:15Z"
lastReleaseAt: "2026-11-13T18:17:45Z"
status: "thriving"
tags: ["hidden_gem", "release_machine"]
healthScore: 90
undervaluedScore: 68
maintainers: ["github-actions[bot]", "Bemly"]
openGraphImageUrl: "https://opengraph.githubassets.com/47f8f5d8ee89e9b695d76d30283dde3db04bb3574a924ff8b7b4ff8b01b8b224/Bemly/homebrew-tahoe"
---

# bemly/tahoe

English | [中文说明](https://github.com/Bemly/homebrew-tahoe/blob/HEAD/README.zh.md)

A third-party Homebrew tap that provides directly installable software for
**Intel (x86_64) Macs running macOS 26 (Tahoe)**.

## Why

Starting with macOS 26, Homebrew no longer builds `x86_64` bottles. In practice the
number of `x86_64_tahoe` bottles in `homebrew/core` is 0, so software like
`gh` and `node` would otherwise require compiling from source on Intel Macs.

This tap prioritizes upstream **official macOS amd64 prebuilt packages** (no recompilation);
for source-only software and the same-name runtime dependency stack,
it compiles them once on a `macos-26-intel` CI runner and distributes all bottles via **GHCR**
(`ghcr.io/v2/bemly/tahoe`) so users never compile locally. Desktop apps and input methods are
delivered as **casks** mirrored to this repository's GitHub Releases.

## Requirements

- CPU: **Intel (x86_64)** — do NOT use on Apple Silicon (use `homebrew/core` instead).
- OS: **macOS 26 (Tahoe)** or later.

Formulae enforce this with `depends_on arch: :x86_64` and `depends_on macos: :tahoe`;
installation is rejected outright if requirements are not met.
