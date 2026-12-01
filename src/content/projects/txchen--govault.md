---
repo: "txchen/govault"
name: "govault"
description: "Fast, lightweight, zero-CGO native desktop client for Vaultwarden/Bitwarden in Go and NSGo"
readmeQualityOk: true
url: "https://github.com/txchen/govault"
language: "Go"
languages: ["Go"]
languagePcts: [99]
stars: 327
forks: 24
openIssues: 4
closedIssues: 11
watchers: 0
contributors: 7
recentReleases: 10
createdAt: "2026-11-20T17:59:55Z"
lastCommitAt: "2026-12-01T21:51:18Z"
lastReleaseAt: "2026-11-22T00:12:35Z"
status: "newborn"
tags: ["solo_builder", "release_machine"]
healthScore: 89
undervaluedScore: 28
maintainers: ["txchen", "OnurrUgur", "ghoker143"]
openGraphImageUrl: "https://opengraph.githubassets.com/dcc157c258bad630a8c5010a588fac409cf8a1498e6b07d608273736ba3d16be/txchen/govault"
---

A small, fast, native desktop client for <a href="https://github.com/dani-garcia/vaultwarden">Vaultwarden</a> and Bitwarden-compatible servers.

## Install

### macOS (13 or later, Apple silicon and Intel)

With [Homebrew](https://brew.sh) (recommended):

```sh
brew install --cask txchen/tap/govault
```

Or download `govault-<version>-macos-arm64.dmg` (Apple silicon) or `govault-<version>-macos-x64.dmg` (Intel) from [Releases](https://github.com/txchen/govault/releases/latest). The app is signed with a Developer ID and notarized by Apple. It updates itself; you can also choose **GoVault → Check for Updates…** at any time, even before signing in.

### Linux (x86_64 and arm64)

```sh
curl -fsSL https://raw.githubusercontent.com/txchen/govault/v0.9.2/scripts/install-linux.sh | sh
```

The script detects your distribution and installs:

- the `.pkg.tar.gz` package with `pacman` on Arch, Manjaro and EndeavourOS,
- the `.deb` package with `apt` on Debian, Ubuntu and derivatives,
- the `.AppImage` everywhere else (Fedora, openSUSE and others), with a launcher entry and icon.
