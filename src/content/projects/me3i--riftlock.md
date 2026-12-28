---
repo: "me3i/riftlock"
name: "riftlock"
description: "Evidence-oriented Rust security assessment for web applications and BaaS"
readmeQualityOk: true
url: "https://github.com/me3i/riftlock"
language: "Rust"
languages: ["Rust"]
languagePcts: [99]
stars: 7
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 3
createdAt: "2026-11-27T04:54:18Z"
lastCommitAt: "2026-12-28T08:00:10Z"
lastReleaseAt: "2026-12-28T06:48:03Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 88
undervaluedScore: 45
maintainers: ["me3i"]
openGraphImageUrl: "https://opengraph.githubassets.com/241c6631477664fe274dd6a37c0c5992606dc0467f05761676cd2ca8d28156bf/me3i/riftlock"
---

## Install (Linux)

The installer supports Linux x86_64 and aarch64. It downloads the latest musl release binary (Rust is not needed) and verifies it against the release checksum when available. If no release binary is available, it builds from source and may install Rust with rustup.

```sh
curl -fsSL https://raw.githubusercontent.com/me3i/riftlock/main/install.sh | bash
```

By default the installer writes to `/usr/local/bin` and may ask for `sudo`. To install to a writable directory, set `RIFTLOCK_INSTALL_DIR`, for example:

```sh
curl -fsSL https://raw.githubusercontent.com/me3i/riftlock/main/install.sh | env RIFTLOCK_INSTALL_DIR="$HOME/.local/bin" bash
```

## Manual Install

To build from a local clone instead:

```sh
git clone https://github.com/me3i/riftlock.git
cd riftlock
chmod +x install.sh
./install.sh
```

Check `install.sh` for prerequisites on other Linux distributions. The supplied release builds are Linux-only.

## Main features: active depth and godmode

Riftlock exists to go past passive recon. Two settings do the real work:
