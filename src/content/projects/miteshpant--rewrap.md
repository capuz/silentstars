---
repo: "miteshpant/rewrap"
name: "rewrap"
description: "encryption that upgrades itself"
readmeQualityOk: true
url: "https://github.com/miteshpant/rewrap"
language: "Go"
languages: ["Go"]
languagePcts: [85]
stars: 28
forks: 0
openIssues: 0
closedIssues: 6
watchers: 0
contributors: 2
recentReleases: 10
createdAt: "2026-12-04T13:15:18Z"
lastCommitAt: "2026-12-20T14:51:33Z"
lastReleaseAt: "2026-12-15T04:02:07Z"
status: "newborn"
tags: ["hidden_gem", "funded", "release_machine"]
healthScore: 99
undervaluedScore: 47
maintainers: ["miteshpant", "claude"]
openGraphImageUrl: "https://opengraph.githubassets.com/dab0cdeca4483f49a371109633af606079181e409a488df28f61e2cc172b3527/miteshpant/rewrap"
fundingLinks: ["GITHUB:https://github.com/miteshpant"]
---

# Rewrap

**Find the encryption a quantum computer will break, and fix it. Free.**

Rewrap finds the cryptography that a quantum computer will break (RSA and
elliptic-curve keys, old ciphers) in your files, buckets, websites, servers,
code and cloud accounts, tells you what to fix first, and upgrades what it
can. Scanning is read-only: no keys needed, nothing decrypted, nothing
uploaded.

## 1. Install

| Your machine | Install |
| --- | --- |
| macOS | `brew install miteshpant/tap/rewrap` |
| Linux | `brew install miteshpant/tap/rewrap`, or `curl -fsSL https://miteshpant.github.io/rewrap/install.sh \| sh` (no Homebrew), or the `.deb` / `.rpm` from a [release](https://github.com/miteshpant/rewrap/releases) |
| Windows | The `.msi` installer (x64), or `rewrap_<version>_windows_amd64.zip` / `arm64.zip` with `rewrap.exe` inside, from a [release](https://github.com/miteshpant/rewrap/releases) |
| Any, with Docker | `docker run --rm -v "$PWD:/data" ghcr.io/miteshpant/rewrap scan /data` |
| Any, with Go | `go install github.com/miteshpant/rewrap/cmd/rewrap@latest` |
| GitHub Actions | `uses: miteshpant/rewrap@…`: see [In GitHub Actions](#in-github-actions) below |
