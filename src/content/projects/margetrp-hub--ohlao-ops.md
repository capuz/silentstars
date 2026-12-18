---
repo: "margetrp-hub/ohlao-ops"
name: "ohlao-ops"
description: "Full-stack open-source operations workbench for API relay station operators: dual-track cost accounting with immutable daily settlement, upstream model marketplace price comparison and actual-deduction multiplier verification, multiplier guarding and automatic price adjustment, cross-network key pool, unattended intelligent regulation, 8-dimension security protection radar and real-time ECG monitoring | QQ group: 260789529"
originalDescription: "面向 API 中转站长的全栈开源运维工作台：双轨成本核算与不可变日结、上游模型广场比价与实扣倍率核验、倍率守护与自动调价、全网密钥池、无人值守智能调控、8 维安全防护雷达与实时心电图监控｜QQ 群：260789529"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/margetrp-hub/ohlao-ops"
homepage: "https://github.com/margetrp-hub/ohlao-ops"
language: "Go"
languages: ["Go", "TypeScript"]
languagePcts: [55, 44]
topics: ["api-gateway", "docker", "golang", "newapi", "ops", "react", "sub2api", "rate-guard", "liquid-glass", "ops-dashboard"]
stars: 5
forks: 2
openIssues: 11
closedIssues: 0
watchers: 0
contributors: 3
recentReleases: 10
createdAt: "2026-11-29T14:24:18Z"
lastCommitAt: "2026-12-18T05:39:47Z"
lastReleaseAt: "2026-11-30T13:38:17Z"
status: "newborn"
tags: ["hidden_gem", "release_machine"]
healthScore: 78
undervaluedScore: 58
maintainers: ["margetrp-hub", "icysaintdx", "isaint"]
openGraphImageUrl: "https://opengraph.githubassets.com/00abd74c560cfe55c5f224802cb30125b9b52940cdafe332d6cba5b75106100e/margetrp-hub/ohlao-ops"
---

# OPS

Full-stack operations for API relay stations, **dual-track cost accounting**, price risk control, security protection, and unattended regulation workbench (MIT License). It uses a **Go monolithic binary with an embedded React 19 frontend** architecture, has zero Node.js dependency at runtime, runs persistently in the background via multi-architecture Docker images, and is managed cross-platform through a browser.

Supports three operating and pairing modes:
- **Pure upstream standalone mode** (zero gateway dependency, SQLite / PostgreSQL): multi-upstream balance and consumption monitoring, cross-site model marketplace price comparison and anomaly tracking, cross-network key asset inventory, online redemption of card codes, proxy pool and captcha-solving dispatch, multi-channel recharge ledger and alert push.
- **Single NewAPI standalone main site / multi-instance management mode** (zero Sub2API dependency, database-free Admin API or single-site standalone PG): takes over NewAPI as an **independent main/secondary site**, an **upstream channel**, or an **account pool node**. Compatible with NewAPI v0.x and v1.0+ (JWT auto-renewal / access token).
