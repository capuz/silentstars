---
repo: "xpenghack/xpeng-mate"
name: "xpeng-mate"
description: "TeslaMate-style local collector for XPeng EVs: telemetry to SQLite, HTML/CSV reports, Home Assistant sensors and explicit owner-only controls."
originalDescription: "TeslaMate-style local collector for XPeng EVs: telemetry to SQLite, HTML/CSV reports, Home Assistant sensors and explicit owner-only controls."
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/xpenghack/xpeng-mate"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["electric-vehicle", "grafana", "home-assistant", "home-automation", "python", "self-hosted", "sqlite", "teslamate", "vehicle-telemetry", "xpeng"]
stars: 12
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 4
createdAt: "2026-10-14T16:19:05Z"
lastCommitAt: "2026-12-29T08:04:55Z"
lastReleaseAt: "2026-12-29T08:06:19Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 78
undervaluedScore: 30
maintainers: ["comicchang"]
openGraphImageUrl: "https://opengraph.githubassets.com/f668ccf34fa2b6123833c8b344cb8c3e7ad57862ab6360acd4b1ac75f595aca1/xpenghack/xpeng-mate"
---

# XPengMate

**XPeng edition of TeslaMate**: a self-hosted platform for XPeng owners that handles telemetry collection, data analysis, and smart home integration. It periodically collects vehicle data from **your own account**, writes the raw JSON to local SQLite, and derives trip, mileage, charging curve, parked power consumption, and energy consumption trend statistics. It generates zero-external-dependency HTML reports in one step, and supports **Docker Compose + Grafana dashboards**, **MQTT state publishing/subscription**, and **Home Assistant integration** (including a local SQLite read-only bridge and offline preview).

> **Unofficial open-source project** (MIT License). It has no affiliation, authorization, or endorsement relationship with XPeng Motors. It is intended only for vehicles and accounts you personally own. See the [Disclaimer](#免责声明).
