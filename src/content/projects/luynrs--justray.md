---
repo: "luynrs/justray"
name: "justray"
description: "⚡ A modern VPN client that lives in your terminal"
readmeQualityOk: true
url: "https://github.com/luynrs/justray"
language: "Go"
languages: ["Go"]
languagePcts: [97]
topics: ["vless", "sing-box", "tui", "hysteria2", "amneziawg", "anytls", "bubbletea", "clash", "proxy-client", "vpn-client"]
stars: 95
forks: 6
openIssues: 0
closedIssues: 10
watchers: 1
contributors: 4
recentReleases: 0
createdAt: "2026-08-07T14:42:27Z"
lastCommitAt: "2026-12-22T08:54:07Z"
lastReleaseAt: "2026-09-02T16:01:55Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 99
undervaluedScore: 33
maintainers: ["luynrs", "github-actions[bot]", "dependabot[bot]"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1326784335/9001daf7-ed6e-48aa-8a44-53490c3e6ede"
discussionCount: 0
---

A modern VPN client that lives in your terminal

### Features

- **Modern protocols:** VMess, VLESS (including XHTTP), Trojan, WireGuard/AmneziaWG, Shadowsocks, Hysteria 1/2, TUIC, AnyTLS, SOCKS5 and others
- **Flexible:** import subscriptions from raw links or Clash/Mihomo YAML, sing-box or Xray JSON with automatic refresh and a wide range of settings
- **Headless:** the daemon and embedded sing-box core run independently from the TUI, keeping connections alive after you detach
- **Lightweight:** 50 MB binary using about 50 MB of RAM
- **Rule-based routing:** rules for apps, domains, wildcard patterns and GeoIP/GeoSite
- **Cross-platform:** runs in modern terminals on Linux, macOS 13+, and Windows 1803+

### Installation

Using package manager:

```bash
# macOS
brew install luynrs/tap/justray
```

```bash
# Arch Linux
yay -S justray-bin
```

```powershell
# Windows
winget install luynrs.justray
```

Alternatively, with [x-cmd](https://www.x-cmd.com/mod/eget):

```bash
x eget use luynrs/justray
```

Or via script:

```bash
# Linux / macOS
curl -fsSL https://raw.githubusercontent.com/luynrs/justray/main/install.sh | sh
```
