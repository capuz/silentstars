---
repo: "SamNet-dev/tunnelforge"
name: "tunnelforge"
description: "The ultimate single-file SSH tunnel manager. Full TUI, live dashboard, TLS obfuscation, Telegram bot, kill switch, and more. Zero dependencies."
readmeQualityOk: true
url: "https://github.com/SamNet-dev/tunnelforge"
language: "Shell"
languages: ["Shell"]
languagePcts: [98]
topics: ["autossh", "cli", "port-forwarding", "proxy", "proxy-server", "socks5", "ssh", "ssh-client", "ssh-server", "ssh-tunnel"]
stars: 111
forks: 15
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 1
recentReleases: 0
createdAt: "2026-02-07T16:18:48Z"
lastCommitAt: "2026-12-27T07:43:05Z"
status: "thriving"
tags: ["funded"]
healthScore: 80
undervaluedScore: 16
maintainers: ["SamNet-dev"]
openGraphImageUrl: "https://opengraph.githubassets.com/9b166d81f4d0a13f8e37a07e69476f06534b0ad77a7b65d9d61ea019bfb71ccc/SamNet-dev/tunnelforge"
fundingLinks: ["KO_FI:https://ko-fi.com/samnet", "CUSTOM:https://www.samnet.dev/donate/"]
---

▀▀█▀▀ █  █ █▄ █ █▄ █ █▀▀ █   █▀▀ █▀█ █▀█ █▀▀ █▀▀
    █   █  █ █ ▀█ █ ▀█ █▀▀ █   █▀  █ █ █▀█ █ █ █▀▀
    █    ▀▀  █  █ █  █ ▀▀▀ ▀▀▀ █   ▀▀▀ █ █ ▀▀▀ ▀▀▀

---

## Quick Start

**One-line install:**
```bash
curl -fsSL https://raw.githubusercontent.com/SamNet-dev/tunnelforge/main/tunnelforge.sh -o tunnelforge.sh && sudo bash tunnelforge.sh install
```

**Or clone the repo:**
```bash
git clone https://github.com/SamNet-dev/tunnelforge.git
cd tunnelforge
sudo bash tunnelforge.sh install
```

**Launch the interactive menu:**
```bash
tunnelforge menu
```

**Or use CLI directly:**
```bash
tunnelforge create                  # Create your first tunnel
tunnelforge start my-tunnel         # Start it
tunnelforge dashboard               # Watch it live
```

---

## Why TunnelForge?

Most SSH tunnel tools are either too simple (just a wrapper around `ssh -D`) or too complex (requiring Docker, Go, Python, or a dozen config files). TunnelForge is different:
