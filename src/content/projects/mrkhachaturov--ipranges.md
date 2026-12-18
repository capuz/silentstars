---
repo: "mrkhachaturov/ipranges"
name: "ipranges"
description: "Continuously-updated public IP ranges for major cloud providers, SaaS services, and bots — one txt file per provider, refreshed every 4 hours via GitHub Actions. Drop-in for firewalls, allowlists, and geo blocks."
readmeQualityOk: true
url: "https://github.com/mrkhachaturov/ipranges"
language: "Shell"
languages: ["Shell", "Python"]
languagePcts: [79, 21]
topics: ["allowlist", "aws", "bingbot", "bot-detection", "cidr", "cloudflare", "firewall", "googlebot", "gptbot", "ip-ranges"]
stars: 12
forks: 2
openIssues: 0
closedIssues: 0
watchers: 2
contributors: 6
recentReleases: 0
createdAt: "2025-06-25T03:02:41Z"
lastCommitAt: "2026-12-18T15:05:05Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 88
undervaluedScore: 64
maintainers: ["mrkhachaturov"]
openGraphImageUrl: "https://opengraph.githubassets.com/011426aa6fef0dd7db1c414c7f7ec1c072c039bd69c21c296c8e9d7f8c79741a/mrkhachaturov/ipranges"
---

# IP Ranges

> Continuously-updated public IP ranges for major cloud providers, services, and apps — one txt file per provider, ready to drop into firewalls, allowlists, or geo blocks.

**51 providers** · **123,392 IPv4 entries** · **270,259 IPv6 entries** · refreshed every 4 hours via GitHub Actions

All addresses come from public sources (vendor-published JSON/TXT or DNS resolution of vendor domains). The lists are committed back to `main` after each refresh, so consumers can pin to either `main` (rolling) or a specific commit (frozen).

## Quick start

Each provider directory contains four files:

| File | Contents |
|---|---|
| `ipv4.txt` | IPv4 CIDRs, one per line |
| `ipv4_merged.txt` | Same list reduced to the smallest equivalent set of CIDRs |
| `ipv6.txt` | IPv6 CIDRs, one per line |
| `ipv6_merged.txt` | Same list reduced |

Fetch them straight from `raw.githubusercontent.com`:

```bash
curl -fsSL https://raw.githubusercontent.com/mrkhachaturov/ipranges/main/cloudflare/ipv4_merged.txt
```
