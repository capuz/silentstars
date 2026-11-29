---
repo: "CatEacc/vps-singbox-runbook"
name: "vps-singbox-runbook"
description: "sing-box v1.14.4 production-grade zero-warning one-click deployment (LXC/Docker compatible): supports VLESS REALITY Vision, CF preferred IPs, Hy2 pinSHA256, SS-2022 residential relay, SOCKS5/HTTP residential split routing, WHOIS/RDAP health check, and Clash/Loon export"
originalDescription: "sing-box v1.14.4 生产级零警告一键部署（兼容 LXC/Docker）：支持 VLESS REALITY Vision、CF 优选、Hy2 pinSHA256、SS-2022 家宽中转、SOCKS5/HTTP 住宅分流、WHOIS/RDAP 体检与 Clash/Loon 导出"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/CatEacc/vps-singbox-runbook"
homepage: "https://t.me/CatCryptoMaster"
language: "Shell"
languages: ["Shell"]
languagePcts: [100]
topics: ["bbr", "cloudflare", "hysteria2", "linux", "reality", "runbook", "shadowsocks", "shell", "sing-box", "singbox"]
stars: 35
forks: 9
openIssues: 1
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 8
createdAt: "2026-11-23T15:15:30Z"
lastCommitAt: "2026-11-29T12:22:37Z"
lastReleaseAt: "2026-11-29T04:40:16Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 80
undervaluedScore: 34
maintainers: ["CatEacc"]
openGraphImageUrl: "https://opengraph.githubassets.com/6acc84e8488e9d95861bcbdb9f28e94f0fac4a68732f40f3a4dd4c8b4f1ac1df/CatEacc/vps-singbox-runbook"
---

> - **Zero-deprecation, zero-warning commitment**: all server and client JSON pass strict validation in CI via the official `sing-box v1.14.4 check -c`; no panel, no redundant Docker overhead, stable on startup.
> - **Purely open source and auditable**: 100% plaintext scripts; built-in host `nftables` plus proxy routing dual-layer blocking of outbound `TCP 25`, memory-tiered buffers to prevent OOM, and LXC/Docker container fault tolerance.

---

## One-click for beginners (seven-mode interactive menu, single process, very low memory)

On a new machine, run the command below as `root`, then choose `1`–`7` at the prompt (fully aligned with the `vps-xray-runbook` deployment scheme; **no resident panel, only ~20MB of memory**; runs `sing-box check` strict validation automatically before startup):

```bash
bash <(curl -fsSL https://raw.githubusercontent.com/CatEacc/vps-singbox-runbook/main/singbox.sh)
```
