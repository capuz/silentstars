---
repo: "SamNet-dev/torware"
name: "torware"
description: "One-click Tor Bridge/Relay node setup with live TUI dashboard, Snowflake proxy, and Telegram notifications"
readmeQualityOk: true
url: "https://github.com/SamNet-dev/torware"
language: "Shell"
languages: ["Shell"]
languagePcts: [100]
topics: ["bash", "censorship", "docker", "linux", "privacy", "snowflake", "telegram", "tor", "tor-bridge", "tor-relay"]
stars: 96
forks: 8
openIssues: 0
closedIssues: 7
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-01-31T08:49:25Z"
lastCommitAt: "2026-12-27T07:43:05Z"
lastReleaseAt: "2026-02-03T19:34:41Z"
status: "thriving"
tags: ["hidden_gem", "funded"]
healthScore: 90
undervaluedScore: 21
maintainers: ["SamNet-dev"]
openGraphImageUrl: "https://opengraph.githubassets.com/5dbe3a3d039da9c0e061f1b28b506a026f90e1bc9e57e3444d0a6da7d116c284/SamNet-dev/torware"
fundingLinks: ["KO_FI:https://ko-fi.com/samnet", "CUSTOM:https://www.samnet.dev/donate/"]
---

# Torware

One-click Tor Bridge/Relay node setup and management tool with live TUI dashboard, Snowflake proxy, Lantern Unbounded proxy, and Telegram notifications.

## Screenshots

| Main Menu | Live Dashboard | Settings |
|:---------:|:--------------:|:--------:|
|  |  |  |

## Quick Install

```bash
curl -sL https://raw.githubusercontent.com/SamNet-dev/torware/main/torware.sh | sudo bash
```

That's it. The installer will:
- Detect your OS (Ubuntu, Debian, Fedora, CentOS, Arch, Alpine, etc.)
- Install Docker if not already present
- Walk you through an interactive setup wizard
- Start your Tor relay in Docker with auto-restart on boot

## Features

### Relay Types
- **Bridge (obfs4)** — Hidden entry point for censored users. IP not publicly listed. Safest option. *(Default)*
- **Middle Relay** — Routes encrypted traffic within the Tor network. IP is publicly listed but no exit traffic.
- **Exit Relay** — Final hop to the internet. Requires understanding of legal implications. Full warning and confirmation during setup.
