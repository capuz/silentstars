---
repo: "margetrp-hub/ohlao-ops"
name: "ohlao-ops"
description: "Open-source operations workbench for API relay stations. Supports a single NewAPI, a single Sub2API, and dual main sites, sharing upstream account pools such as NewAPI and Sub2API. Reconciles accounts per site, checks models against independent sources, and supports source scanning, backup access, traffic-scaling approval, rate verification, and real-time alerts. Built with Go + React, deployed with Docker | QQ group 260789529"
originalDescription: "面向 API 中转站的开源运维工作台。支持单 NewAPI、单 Sub2API 和双主站，共享 NewAPI、Sub2API 等上游号池。按站核账、按模型核对独立来源，支持货源扫描、备用接入、放量审批、倍率核验和实时告警。Go + React，Docker 部署｜QQ群 260789529"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/margetrp-hub/ohlao-ops"
homepage: "https://github.com/margetrp-hub/ohlao-ops"
language: "Go"
languages: ["Go", "TypeScript"]
languagePcts: [56, 43]
topics: ["api-gateway", "docker", "golang", "newapi", "ops", "react", "sub2api", "rate-guard", "liquid-glass", "ops-dashboard"]
stars: 6
forks: 3
openIssues: 0
closedIssues: 24
watchers: 0
contributors: 3
recentReleases: 10
createdAt: "2026-11-29T14:24:18Z"
lastCommitAt: "2026-12-20T09:38:36Z"
lastReleaseAt: "2026-11-30T13:38:17Z"
status: "newborn"
tags: ["hidden_gem", "release_machine"]
healthScore: 100
undervaluedScore: 75
maintainers: ["margetrp-hub", "icysaintdx", "isaint"]
openGraphImageUrl: "https://opengraph.githubassets.com/225b39b7f6e9ec0893e38b0e671878a041ed4c16480b45c280aa311cbef60009/margetrp-hub/ohlao-ops"
---

# OHLao OPS · API Relay Station Operations Workbench

**One workbench for managing a single NewAPI, a single Sub2API, or two sites running in parallel.** Operators can review revenue per site, reconcile shared upstream costs, find models that lack backup routes, and onboard new supply sources by sales group.

[Quick Deployment](#快速部署) · [Choosing Main Sites and Pools](#选择主站与号池) · [Connecting Backup Sources](#接入备用货源) · [Per-Site Reconciliation](#分站核账) · [Interface Preview](#界面预览) · [Docs and Changelog](#文档与版本记录)

## Choosing Main Sites and Pools

The **main site** is the customer-facing sales site. It determines where customer billing is read from and which object operations apply to. **Upstream pools** provide model services; a pool can serve one site or be shared by both sites. **OPS channels** store procurement-side upstream accounts, keys, balances, rate, and discount information. Configure these three separately.
