---
repo: "dyokto/y509"
name: "y509"
description: "TUI for X.509 certificate chains: verifies trust, and catches the missing intermediates and bad ordering that break curl but not browsers"
readmeQualityOk: true
url: "https://github.com/dyokto/y509"
homepage: "https://dyokto.github.io/y509/"
language: "Go"
languages: ["Go"]
languagePcts: [90]
topics: ["bubbletea", "certificates", "charm", "cli", "developer-tools", "golang", "pki", "ssl", "terminal", "tls"]
stars: 44
forks: 4
openIssues: 0
closedIssues: 16
watchers: 2
contributors: 3
recentReleases: 0
createdAt: "2025-05-24T08:40:58Z"
lastCommitAt: "2026-12-27T16:42:54Z"
lastReleaseAt: "2026-04-18T06:53:11Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 99
undervaluedScore: 58
maintainers: ["kanywst", "github-actions[bot]", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/1c85ae1729a40114180684975bc0b764eb3ec533b6f86ebfcdb38858752bedc9/dyokto/y509"
discussionCount: 2
---

# y509

A certificate chain can verify even when the server sends the certificates in the wrong order. y509 is a TUI and CLI for X.509 chains. It checks trust and presentation separately. If a site works in your browser but fails in `curl`, look for a missing intermediate in the chain the server sent. [TLS certificate errors by client](https://github.com/dyokto/y509/blob/HEAD/docs/guide/errors.md) lists the messages.

## Install

```bash
# Homebrew (macOS)
brew install kanywst/tap/y509

# FreeBSD
pkg install y509

# Nix
nix profile install nixpkgs#y509

# Arch Linux (AUR)
yay -S y509-bin

# Go 1.27+
go install github.com/dyokto/y509/cmd/y509@latest
```

```powershell
# Windows
scoop bucket add kanywst https://github.com/kanywst/scoop-bucket
scoop install kanywst/y509

# or
winget install kanywst.y509
```

[docs/guide/install.md](https://github.com/dyokto/y509/blob/HEAD/docs/guide/install.md) covers the module path change from `kanywst/y509`, release binaries and packages, Windows and FreeBSD.

## Try it offline

From a [y509 checkout](https://github.com/dyokto/y509/blob/HEAD/docs/quickstart.md) with Go, Make, y509 and jq installed, compare two copies of the same chain.
