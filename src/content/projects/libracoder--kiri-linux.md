---
repo: "libracoder/kiri-linux"
name: "kiri-linux"
description: "Immutable, API-driven Linux OS and Fleet control plane written in Rust"
readmeQualityOk: true
url: "https://github.com/libracoder/kiri-linux"
language: "Rust"
languages: ["Rust"]
languagePcts: [65]
stars: 5
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 4
createdAt: "2026-12-13T12:45:34Z"
lastCommitAt: "2026-12-16T16:47:19Z"
lastReleaseAt: "2026-12-16T06:33:52Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 80
undervaluedScore: 58
maintainers: ["libracoder"]
openGraphImageUrl: "https://opengraph.githubassets.com/f06a190100c842cd39c789079e47c6e78e4ccdc0f2645717cfe76c4f6cb11238/libracoder/kiri-linux"
---

# Kiri Linux

**An immutable, API-driven Linux operating system written in Rust for containers, Kubernetes, and fleets. Zero SSH, zero systemd, zero configuration drift.**

> **Status: Public Beta (`v0.2.0-beta.4`).** Ready for staging, homelab, bare-metal labs, CI runners, and evaluation. See the [Production Roadmap](#production-roadmap-v10) before running mission-critical production workloads.

---

## Why Kiri Linux

Most container OSes force a trade-off: either run a full mutable distro with SSH and package drift, or lock yourself into Kubernetes just to boot a server. Kiri Linux gives you one tiny immutable OS that runs **standalone containers** (Kiri CRI + Docker Engine API, zero kubelet) or **3-node HA Kubernetes** (`k3s` + embedded etcd over encrypted WireGuard `wg0`), managed entirely over mTLS `:7443` and a built-in Fleet control plane.
