---
repo: "chaichuk/UA-power-outages-monitor"
name: "UA-power-outages-monitor"
description: "Monitor of power outages accros multiple regions in Ukraine"
originalDescription: "Monitor of power outages accros multiple regions in Ukraine"
descriptionLang: "uk"
readmeQualityOk: true
url: "https://github.com/chaichuk/UA-power-outages-monitor"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [100]
stars: 9
forks: 2
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 2
recentReleases: 0
createdAt: "2025-11-27T11:24:06Z"
lastCommitAt: "2026-12-25T03:55:39Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 90
undervaluedScore: 68
maintainers: ["chaichuk", "github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/6f3629c392aae26a8967e48aec0c5bf7990f184d9bc05baa42f981d0deffc165/chaichuk/UA-power-outages-monitor"
postedAt: "2026-12-17T10:34:12.082Z"
---

# 🇺🇦 Power Outages Monitor (Data Aggregator)

This project is an aggregator of data on power outage schedules in Ukraine. It collects data from various sources (DTEK websites, the YASNO API, and official JSON from regional power distribution companies (oblenergo)) and normalizes it into a single format for further use (for example, for the Home Assistant integration [svitlo_live](https://github.com/chaichuk/svitlo_live) and Cloudflare Workers).

## 🌍 Supported Regions and Sources

The script collects data for **17 oblasts** and **2 cities**:

### 🏢 DTEK (Official Website)
- Kyiv Oblast
- Odesa Oblast
- Dnipropetrovsk Oblast

### 💡 YASNO (API)
- City of Kyiv
- City of Dnipro (DnEM)
- City of Dnipro (CEK)
