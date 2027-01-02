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
stars: 10
forks: 2
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 2
recentReleases: 0
createdAt: "2025-11-27T11:24:06Z"
lastCommitAt: "2027-01-02T10:45:39Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 90
undervaluedScore: 67
maintainers: ["chaichuk", "github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/2c6bba4b1ee220f4ccf6b9ecac168c1468a121566fa4da1dd1771d79e4ed3ddf/chaichuk/UA-power-outages-monitor"
postedAt: "2026-12-17T10:34:12.082Z"
---

# 🇺🇦 Power Outages Monitor (Data Aggregator)

This project is an aggregator of data on electricity outage schedules in Ukraine. It collects data from various sources (DTEK websites, YASNO API, official JSON from regional electricity distribution companies (oblenergo)) and normalizes it into a single format for further use (for example, for the Home Assistant integration [svitlo_live](https://github.com/chaichuk/svitlo_live) and Cloudflare Workers).

## 🌍 Supported Regions and Sources

The script collects data for **17 oblasts** and **2 cities**:

### 🏢 DTEK (Official website)
- Kyiv Oblast
- Odesa Oblast
- Dnipropetrovsk Oblast

### 💡 YASNO (API + DTEK fallback during emergency outages)
- City of Kyiv (fallback to the scheduled timetable from `dtek-kem.com.ua`, when Yasno returns `EmergencyShutdowns`)
- City of Dnipro (DnEM) (fallback to the scheduled timetable from `dtek-dnem.com.ua`, when Yasno returns `EmergencyShutdowns`)
- City of Dnipro (CEK)
