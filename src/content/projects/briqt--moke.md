---
repo: "briqt/moke"
name: "moke"
description: "Native Android SSH / mosh terminal with built-in Tailscale, proxies, multiple sessions, tmux, and SFTP. Android 原生 SSH / mosh 终端，内置 Tailscale，支持代理、多会话、tmux 和 SFTP。"
readmeQualityOk: true
url: "https://github.com/briqt/moke"
language: "Kotlin"
languages: ["Kotlin", "Rust"]
languagePcts: [59, 28]
topics: ["android", "android-app", "jetpack-compose", "kotlin", "mosh", "ssh", "ssh-client", "terminal", "terminal-emulator", "tui"]
stars: 173
forks: 17
openIssues: 0
closedIssues: 10
watchers: 1
contributors: 4
recentReleases: 0
createdAt: "2026-07-10T11:20:47Z"
lastCommitAt: "2026-12-18T04:28:35Z"
lastReleaseAt: "2026-07-14T12:26:11Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 98
undervaluedScore: 30
maintainers: ["briqt"]
openGraphImageUrl: "https://opengraph.githubassets.com/e2a806ea78a04ac4c8895323a94ae030117b51db298e16daf8e3d4b7ae355001/briqt/moke"
---

# Moke · 墨客

**Native Android SSH / mosh terminal with built-in Tailscale, proxies, multiple sessions, tmux, and SFTP.**

## Features

- **SSH / mosh / Telnet**: password, SSH key (unified management, on-device generation, and multi-format import) and Tailscale SSH identity authentication, host-key fingerprint confirmation, SSH jump hosts, and per-host startup commands; Telnet support over proxies, built-in Tailscale, and SSH jump hosts with `UTF-8` / `GB18030` encoding selection.
- **Built-in Tailscale**: select visible devices in the app or connect using Tailscale IP addresses and MagicDNS hostnames, with support for official and self-hosted control servers. The userspace client does not use the system VPN slot.
- **Proxies**: HTTP / HTTPS / SOCKS4 / SOCKS5 proxies, selectable per host.
- **Sessions & tmux**: multiple sessions, background connections, remote tmux session management, and port forwarding that listens only on the device's loopback interface.
