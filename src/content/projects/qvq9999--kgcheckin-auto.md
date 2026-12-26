---
repo: "qvq9999/kgcheckin-auto"
name: "kgcheckin-auto"
description: "Kugou Concept VIP auto check-in + coin claiming via Cloudflare Worker scheduled trigger, with a web console for QR-code login to add accounts and view each account's check-in status and VIP expiry"
originalDescription: "酷狗概念 VIP 自动签到+领金币 Cloudflare Worker 定时触发 + 网页控制台扫码加号、查看各账号签到状态与 VIP 到期"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/qvq9999/kgcheckin-auto"
homepage: "https://kugou.de5.net"
language: "HTML"
languages: ["HTML", "JavaScript"]
languagePcts: [50, 50]
topics: ["auto-checkin", "cloudflare-kv", "cloudflare-workers", "kugou", "kugou-music"]
stars: 6
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-12-18T06:59:28Z"
lastCommitAt: "2026-12-26T10:30:41Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 79
undervaluedScore: 44
maintainers: ["qvq9999"]
openGraphImageUrl: "https://opengraph.githubassets.com/c2e179beab761b620dc7c3905d19a969ac44a7b53f952ce3f409b1075b3a2083/qvq9999/kgcheckin-auto"
---

# Kugou Concept Edition · Auto Check-in

Daily automatic check-in for Kugou Concept VIP (listening to songs + claiming via watching ads) and automatic coin claiming (Standard or Aggressive mode, selected per account). **The entire pipeline runs only on Cloudflare**: the Worker schedules itself, holds the encrypted login credentials itself, performs check-ins and claims coins itself, plus a web console usable from both phone and computer.

- Personal demo site: **<https://kugou.de5.net>** (you can scan the QR code directly to try it; you're also welcome to deploy your own Cloudflare instance by following "Deploy your own instance")
- Current version: `2026-12-26-i` (format is "the actual date the code was changed + same-day sequence number", not a planned date)
- Runtime dependencies: one Worker (`web/src`), one static web page (`web/public`), one Cloudflare Cron (every minute), one D1 database (state layer), one KV namespace (sessions / rate limiting / announcements). No GitHub Actions, no PAT, no keep-alive.
