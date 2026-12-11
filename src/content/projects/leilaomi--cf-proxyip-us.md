---
repo: "LeilaoMi/cf-proxyip-us"
name: "cf-proxyip-us"
description: "Cloudflare Worker + DNS-only ProxyIP distribution: single stable primary IP, automatic failover, HMAC authentication, Rate Limit, multi-source aggregation, ASN dispersion"
originalDescription: "Cloudflare Worker + DNS-only ProxyIP 分发：单稳定主 IP、自动 failover、HMAC 认证、Rate Limit、多源聚合、ASN 分散"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/LeilaoMi/cf-proxyip-us"
homepage: "https://list.leilaomi.cc.cd"
language: "Python"
languages: ["Python"]
languagePcts: [85]
topics: ["cloudflare", "proxyip", "vless", "worker"]
stars: 14
forks: 6
openIssues: 1
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-05-27T10:55:08Z"
lastCommitAt: "2026-12-11T19:53:15Z"
status: "thriving"
tags: []
healthScore: 78
undervaluedScore: 44
maintainers: ["github-actions[bot]", "LeilaoMi"]
openGraphImageUrl: "https://opengraph.githubassets.com/73f1f174c49dc95f3e9f3569239b8bbefa1fce6d4ad69bcde6dd65f9cae47ba6/LeilaoMi/cf-proxyip-us"
---

# cf-proxyip-us

Automatically maintains a **US-egress** Cloudflare ProxyIP. GitHub Actions periodically collects third-party ProxyIP candidates, validates them, benchmarks their speed, and ranks them. It then selects **1 stable primary IP** and writes it to the DNS-only domain `proxyip.leilaomi.cc.cd`. Meanwhile, a Worker + KV serves the standby pool and the full report at `list.leilaomi.cc.cd`.

> This document only describes the mechanisms and defaults. It does not hard-code the current IPs, candidate counts, or latencies. For live data, check `/health`, `docs/`, or the Actions logs.

**Contents**: [Quick Start](#快速使用) · [Endpoints](#接口) · [Authentication](#认证) · [How It Works](#工作原理) · [Candidate Sources](#候选来源) · [Candidate Budget](#候选预算) · [Validation](#验证) · [Ranking](#排序与测速四个阶段) · [Primary IP and Failover](#主-ip-与-failover) · [Automation and Deployment](#自动化与部署) · [Configuration](#配置) · [Local Run](#本地运行) · [Known Limitations](#已知限制) · [Troubleshooting](#排障指南) · [Repository Structure](#仓库结构)

## Quick Start

In the ProxyIP field of edgetunnel / VLESS Worker or other clients, enter:

```text
proxyip.leilaomi.cc.cd
```
