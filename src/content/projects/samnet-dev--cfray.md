---
repo: "SamNet-dev/cfray"
name: "cfray"
description: "Cloudflare Config Scanner & Clean IP Finder — Test VLESS/VMess proxy configs for latency & speed + Scan all ~1.5M Cloudflare IPs to find clean, reachable edges"
readmeQualityOk: true
url: "https://github.com/SamNet-dev/cfray"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["cloudflare", "proxy-scanner", "python", "tui", "v2ray", "vless", "vless-ws-tls", "vmess", "xray"]
stars: 318
forks: 43
openIssues: 0
closedIssues: 2
watchers: 4
contributors: 3
recentReleases: 0
createdAt: "2026-02-19T23:33:16Z"
lastCommitAt: "2026-12-27T07:43:05Z"
lastReleaseAt: "2026-06-26T05:50:24Z"
status: "thriving"
tags: ["funded"]
healthScore: 100
undervaluedScore: 17
maintainers: ["SamNet-dev"]
openGraphImageUrl: "https://opengraph.githubassets.com/ef0d2bc63f7be11c2ece13ba1afedb70d29b0c92b7c5ba706a90b86989d9362a/SamNet-dev/cfray"
fundingLinks: ["KO_FI:https://ko-fi.com/samnet", "CUSTOM:https://www.samnet.dev/donate/"]
---

# ⚡ cfray

### Cloudflare Proxy Toolkit

**Scan configs + Find clean IPs + Deploy Xray servers + Pipeline test with DPI bypass + Worker proxy**

[English](#-english) • [فارسی](#-فارسی)

---

## 🇬🇧 English

### 📖 What is cfray?

cfray is a single-file Python proxy toolkit for VLESS/VMess configs behind Cloudflare. What started as an IP scanner is now a full suite:

- **Config Scanner** — test hundreds of IPs for latency + download speed, rank by score, export the best configs
- **Clean IP Finder** — scan all ~1.5M Cloudflare IPv4 addresses to find reachable edge IPs (Mega mode: ~3M probes on 2 ports)
- **Xray Pipeline Test** — 3-stage pipeline that scans IPs, swaps them into your config, and expands with fragment presets + SNI variations to bypass DPI/firewall blocks
- **Deploy Xray Server** — deploy a full xray-core server on any Linux VPS with systemd, TLS certs, REALITY keys, and multi-config support
- **Worker Proxy** — generate a Cloudflare Worker script for a fresh `workers.dev` SNI on any VLESS WebSocket config
- **Connection Manager** — manage inbounds, users, URIs, and uninstall on deployed servers
- **WARP WireGuard Gen** — generate free anonymous Cloudflare WARP+…
