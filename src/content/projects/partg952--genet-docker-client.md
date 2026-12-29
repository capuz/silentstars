---
repo: "partg952/Genet-Docker-Client"
name: "Genet-Docker-Client"
description: "Genet is a native, low-latency Docker client written in Rust. It talks directly to dockerd over Unix sockets and renders a live-updating desktop UI with egui"
readmeQualityOk: true
url: "https://github.com/partg952/Genet-Docker-Client"
language: "Rust"
languages: ["Rust"]
languagePcts: [88]
stars: 5
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 2
createdAt: "2026-01-22T19:49:14Z"
lastCommitAt: "2026-12-29T17:06:08Z"
lastReleaseAt: "2026-12-29T15:52:41Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 57
undervaluedScore: 60
maintainers: ["partg952"]
openGraphImageUrl: "https://opengraph.githubassets.com/802f013cd303bc1d4bc3311827cc3469a2ca12f032f84f6b90a4a1d1e63f24e9/partg952/Genet-Docker-Client"
---

# 🐾 Genet: A Lightweight Docker Client Built in Rust

Genet is a native desktop client for Docker Engine on Linux and macOS. Search containers, start or stop them, and watch logs and resource usage side by side. Genet uses Rust and `egui` and connects directly to Docker over a Unix socket.

*Preview with sample containers, logs, and statistics.*

## Install Genet

Install the [v0.1.1 release](https://github.com/partg952/Genet-Docker-Client/releases/tag/v0.1.1) for your account with one command.

```sh
curl -fsSL https://raw.githubusercontent.com/partg952/Genet-Docker-Client/master/install-release.sh | sh
```

The installer chooses the prebuilt binary for Linux x86-64, Apple silicon or Intel Mac. It also installs the app icon and launcher. You need a running Docker Engine and access to its Unix socket to use Genet.

The Linux archive is built on Ubuntu 22.04 and needs glibc 2.35 or newer. On an older distribution the installer builds from source when Cargo and git are installed, and otherwise prints the two commands to run.
