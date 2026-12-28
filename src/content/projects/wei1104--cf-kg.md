---
repo: "wei1104/cf-kg"
name: "cf-kg"
description: "Deploy Kugou Music / Concept Edition daily check-in and coin tasks via Cloudflare"
originalDescription: "通过cloudflare部署酷狗音乐/概念版每日签到,金币任务"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/wei1104/cf-kg"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [82]
stars: 11
forks: 34
openIssues: 0
closedIssues: 2
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-11-17T12:14:38Z"
lastCommitAt: "2026-12-28T12:15:31Z"
status: "thriving"
tags: ["solo_builder", "fork_magnet"]
healthScore: 86
undervaluedScore: 53
maintainers: ["wei1104"]
openGraphImageUrl: "https://opengraph.githubassets.com/83aae8989ab02dce230ba213d84e3c8d299956a02e0f15736ef48359890c4ea2/wei1104/cf-kg"
---

# cf-kg · Kugou Auto Check-in + Coin Tasks + NetEase Cloud Music Free Listening

A personal automation collection running on **Cloudflare Workers**: Kugou Concept Edition VIP, Kugou Music Deluxe VIP, Worker-side coin tasks, and the NetEase Cloud Music “free listening” Cloud Bean task. There is also a separate **Python coin script** that can run on GitHub Actions / locally / Qinglong panel.

| Task line | What it does | Runs on | Account pool (KV / Secret) | Auto-run (Beijing time) |
|---|---|---|---|---|
| Concept VIP | Listen to songs for 1 day + watch 8×30s ads, net **2 days** per day | Workers | `userinfo` / `state` | from 01:10 |
| Deluxe VIP (Kugou Music) | Accumulate 5000 coins over 5 tiers of tasks to redeem **1 day** | Workers | `userinfo_std` / `state_std` (falls back to Concept pool if empty) | from 01:20 |
| Coin tasks (Worker version) | Treasure chest / meal allowance / coin farming / redeem coins for Deluxe VIP | Workers | `coin_state` / `coin_state_std` | from 01:20 (batch A), from 02:40 (batch B) |
