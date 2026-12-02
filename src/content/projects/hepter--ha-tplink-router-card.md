---
repo: "hepter/ha-tplink-router-card"
name: "ha-tplink-router-card"
description: "Home Assistant Lovelace card for TP-Link client monitoring and router actions with tplink_router, tplink_deco, omada, and tplink_omada support."
readmeQualityOk: true
url: "https://github.com/hepter/ha-tplink-router-card"
language: "TypeScript"
languages: ["TypeScript", "Python"]
languagePcts: [66, 33]
topics: ["custom-card", "dashboard", "device-tracker", "hacs", "home-assistant", "home-automation", "iot", "lovelace", "lovelace-card", "mercusys"]
stars: 21
forks: 3
openIssues: 0
closedIssues: 17
watchers: 1
contributors: 3
recentReleases: 0
createdAt: "2026-02-05T07:58:11Z"
lastCommitAt: "2026-12-02T09:26:08Z"
lastReleaseAt: "2026-08-26T07:01:06Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 94
undervaluedScore: 39
maintainers: ["hepter", "ADNPolymerase"]
openGraphImageUrl: "https://opengraph.githubassets.com/d892c5ebe3ae3c4d63ba822157898aa73031167ca3ef9a10517d10c6d08c6ea1/hepter/ha-tplink-router-card"
---

# HA TP-Link Router Card

A Lovelace card for Home Assistant focused on TP-Link client monitoring and quick router controls.

⭐ Found it useful? Please star the repo to support development and help others discover it.

## ✨ Features

**📊 Rich Data Visualization**
- **Live Client Table:** Real-time mapping directly from router `device_tracker` entities.
- **Access Point Column:** See which mesh node / access point each client is attached to (`tplink_router` EasyMesh, `tplink_deco`, `omada`, `omada_open_api`), with a badge for clients on the main router.
- **Smart Formatting:** Human-readable formatting for traffic, link rates, duration, and signal quality.
- **Colorized Metrics:** Optional color scales for TX/RX and Up/Down speeds for quick visual scanning.
- **Signal Quality:** `omada_open_api` clients get the controller's signal quality percentage as a coloured bar next to RSSI; Omada rows can also show SSID, the connected AP / switch, vendor, per-device client count, CPU / memory load, uplink and a pending firmware update badge.
