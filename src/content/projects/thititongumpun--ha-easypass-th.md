---
repo: "thititongumpun/ha-easypass-th"
name: "ha-easypass-th"
description: "Home Assistant custom integration for Thailand Easy Pass (EXAT): card balance, transactions and monthly spend as sensors, multi-card support"
readmeQualityOk: true
url: "https://github.com/thititongumpun/ha-easypass-th"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["easy-pass", "easypass", "exat", "hacs", "home-assistant", "home-assistant-custom-component", "home-assistant-integration", "homeassistant", "python", "thailand"]
stars: 8
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 4
recentReleases: 3
createdAt: "2026-05-11T04:56:36Z"
lastCommitAt: "2026-12-19T09:35:16Z"
lastReleaseAt: "2026-12-19T09:35:29Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 77
undervaluedScore: 33
maintainers: ["thititongumpun"]
openGraphImageUrl: "https://opengraph.githubassets.com/9901e8ad33b3e7e0bc09a0482bc5447564a18c1400e43d2f1ce7d020d531841b/thititongumpun/ha-easypass-th"
---

# Thailand Easy Pass — Home Assistant Integration

Monitor your **Thailand Easy Pass** (การทางพิเศษแห่งประเทศไทย) toll card balance, transaction history, and reward points directly in Home Assistant.  
Supports **multiple cards** on a single account — each card appears as its own device.

---

## What's new in 1.0.8

| # | Change | Details |
|---|--------|---------|
| 1 | **Card Status sensor** | `easy_pass_card_status` shows the portal's card status (e.g. บัตรพร้อมใช้งาน); example automation alerts when it changes |
| 2 | **Auto Top-up sensor** | `easy_pass_auto_top_up` shows the auto top-up value the portal shows (0 = off) |
