---
repo: "LeilaoMi/AutoMergePublicNodes-Optimized"
name: "AutoMergePublicNodes-Optimized"
description: "Automatically aggregates public proxy nodes, uses sing-box real connection tests to screen verified subscriptions, and outputs multi-format Clash/sing-box/V2Ray subscriptions with a health report"
originalDescription: "自动聚合公开代理节点，使用 sing-box 真测筛选 verified 订阅，输出 Clash/sing-box/V2Ray 多格式并带健康报告"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/LeilaoMi/AutoMergePublicNodes-Optimized"
homepage: "https://github.com/LeilaoMi/AutoMergePublicNodes-Optimized"
language: "Python"
languages: ["Python"]
languagePcts: [97]
topics: ["auto-update", "clash", "free-nodes", "hysteria2", "karing", "proxy", "sing-box", "subscription", "trojan", "v2ray"]
stars: 63
forks: 19
openIssues: 0
closedIssues: 18
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-05-17T21:45:33Z"
lastCommitAt: "2026-12-18T05:43:02Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 99
undervaluedScore: 43
maintainers: ["actions-user", "LeilaoMi", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/647ebb6dca78478dfe5ca662c957019acd5a5b23a15a5cacc61639906ca2935d/LeilaoMi/AutoMergePublicNodes-Optimized"
---

# AutoMergePublicNodes-Optimized

Periodically collects nodes from public subscription sources, runs a real proxy connection test on each one with sing-box, then checks whether they can connect from mainland China using a probe, and finally outputs subscriptions that can be imported directly into clients. The cron job is set to run every 6 hours, but GitHub Actions scheduled runs have platform delays. In practice, the median interval is about 13 hours, so it usually updates 1 to 2 times per day.

> For learning and research only. Public node sources are of unknown origin, may disappear at any time, and may log traffic. Do not use them to log into important accounts or transmit sensitive information, and assess the compliance risks yourself.

---
