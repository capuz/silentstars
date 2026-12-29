---
repo: "gkismet/antivpn"
name: "antivpn"
description: "One-command self-hosted Hysteria2 + VLESS-Reality node on a fresh VPS. No domain or certificate needed. One-click self-built Hysteria2 / VLESS-Reality node."
originalDescription: "One-command self-hosted Hysteria2 + VLESS-Reality node on a fresh VPS. No domain or certificate needed. 一键自建 Hysteria2 / VLESS-Reality 节点"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/gkismet/antivpn"
homepage: "https://lab.gkismet.com/antivpn/"
language: "PowerShell"
languages: ["PowerShell", "Shell", "Python"]
languagePcts: [36, 30, 20]
topics: ["bbr", "hysteria2", "reality", "residential-ip", "self-hosted", "shell-script", "sing-box", "vless", "vps", "xray"]
stars: 12
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-10-22T14:58:22Z"
lastCommitAt: "2026-12-29T00:16:24Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 80
undervaluedScore: 45
maintainers: ["gkismet"]
openGraphImageUrl: "https://opengraph.githubassets.com/b8358af1d9f599fc168e1ca3838580d6b0c02c32ba8ab978433163ffb05d4b1b/gkismet/antivpn"
---

# AntiVPN: One-Command Self-Hosted Node (Hysteria2 Brutal + VLESS-Reality + BBR)

**Simplified Chinese** | [English](https://github.com/gkismet/antivpn/blob/HEAD/README.en.md)

> One command turns a new VPS into a node for your own use only. No domain to buy and no certificate to configure. When installation finishes, it shows the import links and a QR code. Common clients on Windows, macOS, iOS, and Android all work.
>
> Suitable for people doing foreign trade office work, academic research, and development with AI tools.

---

## ⚡ Quick Start

**1. Prepare an overseas VPS** running **Debian 12 or Ubuntu 22.04 / 24.04**. If you don't have one yet, see [How to choose a VPS](#vps) below.

**2. Log in over SSH** and run this line:

```bash
bash <(curl -fsSL https://raw.githubusercontent.com/gkismet/antivpn/main/install.sh)
```

**3. Import the link shown on screen into your client.** For which of the three links to use, see [this guide](https://lab.gkismet.com/antivpn/hysteria2-vless.html).

The script is a single file and must be run as root. It is recommended to read through [`install.sh`](https://github.com/gkismet/antivpn/blob/HEAD/install.sh) before installing.
