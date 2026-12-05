---
repo: "ludvikroed/homely-integration"
name: "homely-integration"
description: "Unofficial Home Assistant integration for Homely alarm system with the Homely API"
readmeQualityOk: true
url: "https://github.com/ludvikroed/homely-integration"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["alarm", "hacs", "home-assistant", "homeassistant-integration", "homely"]
stars: 16
forks: 3
openIssues: 0
closedIssues: 14
watchers: 1
contributors: 5
recentReleases: 0
createdAt: "2026-02-16T09:57:46Z"
lastCommitAt: "2026-12-05T19:38:57Z"
lastReleaseAt: "2026-05-08T09:40:22Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 85
undervaluedScore: 56
maintainers: ["ludvikroed", "Jopinder", "mariusebastian"]
openGraphImageUrl: "https://opengraph.githubassets.com/8c0fe6e4de19aa3b8b57b306bc8f02254fce042c6d6a31bda99cd8fc49c0f5ff/ludvikroed/homely-integration"
---

# Homely Alarm Integration for Home Assistant

Unofficial Home Assistant integration for Homely alarm systems with real-time WebSocket updates and periodic API synchronization.

The integration is read-only. It monitors alarm, lock, sensor, battery, and connection states but cannot arm, disarm, lock, or unlock devices.

See [documentation.md](https://github.com/ludvikroed/homely-integration/blob/HEAD/documentation.md) for runtime behavior, entity details, API limitations, Repairs, reauthentication, and troubleshooting.

## Features

- Live alarm and device-state updates through WebSocket events
- Device discovery and periodic reconciliation through the Homely `/home` API
- Alarm control panel and state-only lock entities
- Automatic sensors based on the features Homely exposes for each device
- Multiple Homely homes, including an **Add all homes** setup option
- Cached state during restarts and temporary API outages
- Diagnostic entities, System Health information, downloadable diagnostics, and Repairs for confirmed stale devices

## Installation

### HACS (recommended)

Make sure [HACS](https://hacs.xyz/) is installed.
