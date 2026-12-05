---
repo: "txchen/govault"
name: "govault"
description: "Fast, lightweight, zero-CGO native desktop client for Vaultwarden/Bitwarden in Go and NSGo"
readmeQualityOk: true
url: "https://github.com/txchen/govault"
language: "Go"
languages: ["Go"]
languagePcts: [99]
stars: 346
forks: 24
openIssues: 1
closedIssues: 17
watchers: 0
contributors: 7
recentReleases: 10
createdAt: "2026-11-20T17:59:55Z"
lastCommitAt: "2026-12-05T19:38:03Z"
lastReleaseAt: "2026-11-22T00:12:35Z"
status: "newborn"
tags: ["solo_builder", "release_machine"]
healthScore: 99
undervaluedScore: 30
maintainers: ["txchen", "ghoker143", "OnurrUgur"]
openGraphImageUrl: "https://opengraph.githubassets.com/350502d86404fdcf01e237bb45f6d6e976c5e32b9fa787c71c6c4b7f1f5d6389/txchen/govault"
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
curl -fsSL https://raw.githubusercontent.com/txchen/govault/v0.9.5/scripts/install-linux.sh | sh
```

The script detects your distribution and installs:

- the `.pkg.tar.gz` package with `pacman` on Arch, Manjaro and EndeavourOS,
- the `.deb` package with `apt` on Debian, Ubuntu and derivatives,
- the `.AppImage` everywhere else (Fedora, openSUSE and others), with a launcher entry and icon.
