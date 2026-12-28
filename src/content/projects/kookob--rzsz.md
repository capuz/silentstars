---
repo: "kookob/rzsz"
name: "rzsz"
description: "Modern rz/sz in Rust — single binary, drop-in lrzsz replacement"
readmeQualityOk: true
url: "https://github.com/kookob/rzsz"
language: "Rust"
languages: ["Rust"]
languagePcts: [79]
topics: ["cli", "file-transfer", "lrzsz", "rust", "rz", "serial", "ssh", "static-binary", "sz", "terminal"]
stars: 20
forks: 3
openIssues: 0
closedIssues: 1
watchers: 1
contributors: 4
recentReleases: 4
createdAt: "2026-04-17T00:04:29Z"
lastCommitAt: "2026-12-28T07:56:55Z"
lastReleaseAt: "2026-12-28T05:16:00Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 88
undervaluedScore: 57
maintainers: ["kookob", "michaelw", "yabu76"]
openGraphImageUrl: "https://opengraph.githubassets.com/322f8feebfea8bef9400caaf5349ef710a9b2c40cd6d1231c7c1c3fbb45ced26/kookob/rzsz"
---

# rzsz

A modern Rust rewrite of the classic [lrzsz](https://ohse.de/uwe/software/lrzsz.html) file transfer tool. Transfer files over terminal connections using ZModem, XModem, and YModem protocols.

**[中文文档](https://github.com/kookob/rzsz/blob/HEAD/README_CN.md)**

## Features

- **Single binary** — One `zz` binary (449KB static), all commands via symlinks
- **Drop-in replacement** — Works as `rz`, `sz`, `rrz`, `rsz` via argv[0] detection
- **Smart mode** — `zz file` sends, `zz` receives, no separate commands needed
- **ZModem** — CRC-16/32, adaptive block sizing, multi-file batch, crash recovery
- **XModem** — 128B/1K blocks, CRC-16 and checksum modes
- **YModem** — Batch transfer with file headers, size tracking
- **Secure** — Restricted mode by default, path traversal protection, filename sanitization
- **Terminal compatible** — Works with Xshell, SecureCRT, ShellRS, MobaXterm; iTerm2 needs [some setup](#iterm2)
- **Zero dependencies** — Static musl build, runs on any Linux (x86_64, aarch64)

## Quick Start

### One-line install (recommended)

```bash
curl -fsSL "https://raw.githubusercontent.com/kookob/rzsz/main/install.sh?t=$(date +%s)" | sudo bash
```
