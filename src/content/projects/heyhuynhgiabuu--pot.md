---
repo: "heyhuynhgiabuu/pot"
name: "pot"
description: "Pot — a self-hosted team of personal AI bots, each in its own Linux micro-VM"
readmeQualityOk: true
url: "https://github.com/heyhuynhgiabuu/pot"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [97]
topics: ["agents", "ai", "microvm", "react", "sandbox", "self-hosted", "typescript"]
stars: 5
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 2
createdAt: "2026-12-09T17:11:44Z"
lastCommitAt: "2026-12-10T15:57:00Z"
lastReleaseAt: "2026-12-10T09:06:42Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 90
undervaluedScore: 29
maintainers: ["heyhuynhgiabuu", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/07bf9dd783d04cb4f3e7cbf6f27e1ad133f44202412a980a3a4f5b3414be414f/heyhuynhgiabuu/pot"
---

# Pot

**A self-hosted team of personal AI bots, each running in its own Linux micro-VM.**

Every bot has its own role, memory, conversation, workspace, and isolated Gondolin Linux VM. You run Pot on your own machine and talk to your bots in the browser — on desktop or on your phone.

Built on [`@earendil-works/pi-durable`](https://github.com/earendil-works/pi) (durable conversations that survive crashes), `pi-env` + [`gondolin`](https://github.com/earendil-works/gondolin) (one micro-VM per bot), and React.

**Release:** `v0.1.1` (Public Preview, MIT License). The UI supports **English** and **Tiếng Việt** in Settings › General › Appearance. *Pot* is the product name and CLI launcher (`~/.local/bin/pot`); the internal package name and environment variables remain `pi-bot` (`PI_BOT_*`).

## Supported Platforms

Pot requires **Node.js `>=24`** and one of:

- **macOS Apple Silicon (`arm64`)** — uses `krun` micro-VMs out of the box
- **Linux `x64`** — with read-write `/dev/kvm` + glibc 2.36+ (`krun`), or QEMU 7.2+
- **Linux `arm64`** — with QEMU 7.2+

> **Windows is not supported yet.** To try Pot on Windows, run it inside WSL2 (Linux) or on a macOS/Linux host.
