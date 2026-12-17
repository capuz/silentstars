---
repo: "jovian-zhibai/tvbox-sync-config"
name: "tvbox-sync-config"
description: "TVBox config aggregation, automatically updated daily via GitHub Actions (20 sources, auto-discovery + health checks)"
originalDescription: "影视仓/TVBox 配置聚合，GitHub Actions 每日自动更新（20 源，自动发现 + 健康检查）"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/jovian-zhibai/tvbox-sync-config"
homepage: "https://tvbox.souljian.cn/"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [66]
topics: ["automation", "config-sync", "tvbox"]
stars: 15
forks: 4
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 5
recentReleases: 0
createdAt: "2026-11-26T05:51:10Z"
lastCommitAt: "2026-12-17T10:26:10Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 80
undervaluedScore: 47
maintainers: ["github-actions[bot]", "jovian-zhibai"]
openGraphImageUrl: "https://opengraph.githubassets.com/ec32438a6d3e526eaccc5b0f0070f48cb097380b1cd473a7edd3ff18c5355af5/jovian-zhibai/tvbox-sync-config"
---

# 影视仓配置聚合仓库（TVBox Config Aggregator）

Aggregates a curated set of **20** 影视仓 / TVBox config sources (including single-repo sources such as 高天流云, 老刘备, ttkx, 小马, and 王二小, and multi-repo sources such as 拾光, 小盒子, and 挺好). They are updated automatically on a **GitHub Actions schedule**, and the results are committed back to this repository so that 影视仓, TVBox, OK影视, and other apps can always fetch the latest interfaces.

**Only the top 20 sources are kept:** from the candidate addresses scraped from public aggregator pages, sources are scored by “site count + live-stream count + multi-repo sub-source count,” then deduplicated by content (only one copy is kept when different mirrors share the same config). The 20 highest-scoring sources are kept. The current 20 sources total about 1700 sites and 20 multi-repo sub-sources (these numbers change with upstream; the sites count in `output/all.json` is the authority).
