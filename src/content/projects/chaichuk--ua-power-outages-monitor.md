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
stars: 7
forks: 0
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 2
recentReleases: 0
createdAt: "2025-11-27T11:24:06Z"
lastCommitAt: "2026-12-07T14:05:43Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 90
undervaluedScore: 65
maintainers: ["chaichuk", "github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/94e537005641136bec5cdb34032262fdba9fb2e902dd9ef285e71dc526ce7bad/chaichuk/UA-power-outages-monitor"
---

# 🇺🇦 Power Outages Monitor (Data Aggregator)

This project is an aggregator of data on power outage schedules in Ukraine. It collects data from different sources (DTEK website, YASNO API, official JSON from regional power distribution companies (обленерго)) and normalizes it into a single format for further use (for example, for the Home Assistant integration [svitlo_live](https://github.com/chaichuk/svitlo_live) and Cloudflare Workers).

## 🌍 Supported Regions and Sources

The script collects data for **15 oblasts** and **2 cities**:

### 🏢 DTEK (Official website)
- Kyiv Oblast
- Odesa Oblast
- Dnipropetrovsk Oblast

### 💡 YASNO (API)
- city of Kyiv
- city of Dnipro (ДнЕМ)
- city of Dnipro (ЦЕК)

### 📂 GitHub / Oblenergo (JSON)
- Lviv Oblast
- Poltava Oblast
- Cherkasy Oblast
- Chernihiv Oblast
- Kharkiv Oblast
- Khmelnytskyi Oblast
- Ivano-Frankivsk Oblast
- Rivne Oblast
- Ternopil Oblast
- Zakarpattia Oblast
- Zaporizhzhia Oblast
- Zhytomyr Oblast
- Chernivtsi Oblast (Telegram web)
