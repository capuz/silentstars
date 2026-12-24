---
repo: "PinkD/corplink-rs"
name: "corplink-rs"
description: "A Rust implementation of the Feilian client, supporting Linux/Windows10/MacOS"
originalDescription: "使用 rust 实现的飞连客户端"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/PinkD/corplink-rs"
language: "Rust"
languages: ["Rust"]
languagePcts: [97]
topics: ["wireguard", "corplink"]
stars: 450
forks: 96
openIssues: 9
closedIssues: 56
watchers: 4
contributors: 30
recentReleases: 0
createdAt: "2022-03-21T17:35:39Z"
lastCommitAt: "2026-12-24T12:33:34Z"
lastReleaseAt: "2022-11-21T15:49:14Z"
status: "thriving"
tags: []
healthScore: 82
undervaluedScore: 29
maintainers: ["PinkD", "Ben8368", "kfxhjz"]
openGraphImageUrl: "https://opengraph.githubassets.com/2a35e2d378ac90a603c320f75c20562af9c04334ba5125e34849ceb76d5938a0/PinkD/corplink-rs"
---

# corplink-rs

A Rust implementation of the [Feilian][1] client, supporting Linux/Windows10/MacOS

# Installation

## Install from release

Download the installation package from [release](https://github.com/PinkD/corplink-rs/releases) and install it

Currently supported:

- Linux
  - ArchLinux has a separate package
  - Contributions of packaging scripts for other package managers are welcome
- MacOS
- Windows

## Install master/nightly builds

You can download them from [nightly.link](https://nightly.link/PinkD/corplink-rs/workflows/release/master)

## Manual build

### linux/macos

```bash
git clone https://github.com/PinkD/corplink-rs --depth 1
cd corplink-rs
# build libwg
cd libwg
./build.sh
# if you are using Windows, you can clone and build libwg maunally
# ref: wireguard-go/Makefile:libwg

cargo build --release
# install corplink-rs to your PATH
mv target/release/corplink-rs /usr/bin/
```

### windows

**Prerequisites**: Go (≥1.22), GCC (MinGW-w64), make, and Rust (GNU toolchain) are required.

After installing the toolchain, run the following in **PowerShell**:
