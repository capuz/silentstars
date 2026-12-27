---
repo: "MarineYachtRadar/mayara-server"
name: "mayara-server"
description: "Marine Yacht Radar - Server"
readmeQualityOk: true
url: "https://github.com/MarineYachtRadar/mayara-server"
language: "Rust"
languages: ["Rust"]
languagePcts: [83]
stars: 56
forks: 22
openIssues: 17
closedIssues: 161
watchers: 4
contributors: 17
recentReleases: 0
createdAt: "2025-12-17T00:13:58Z"
lastCommitAt: "2026-12-27T15:40:18Z"
lastReleaseAt: "2026-05-25T18:41:58Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 97
undervaluedScore: 53
maintainers: ["keesverruijt", "dependabot[bot]", "negrusti"]
openGraphImageUrl: "https://opengraph.githubassets.com/18d92866e1ae95661a45f8885f278fb746288c32433de38add27d85eeaf1e4ce/MarineYachtRadar/mayara-server"
---

# Mayara

**Ma**rine **Ya**cht **Ra**dar server — unlocking the capabilities of marine yacht radars through open protocols.

Mayara translates proprietary radar network protocols into a well-described, open API based on the [Signal K](https://signalk.org) marine data standard. Your software communicates with Mayara over HTTP and WebSocket to control radars and receive spoke data, without needing to understand the vendor-specific wire formats. Mayara works alongside the brand's own MFD — it does not replace it.

## Features

- Classic PPI radar display (built-in reference GUI)
- Radar control: power, range, gain, sea/rain clutter, filters, modes
- Spoke data streaming via WebSocket
- ARPA target tracking with CPA/TCPA
- AIS integration
- Dual-range support (where the radar supports it)
- Doppler (Navico HALO, Garmin Fantom, Raymarine Quantum 2, Furuno DRS NXT)

Mayara can serve multiple clients simultaneously — PPI displays, chart applications with radar overlay, or autonomous navigation systems that act on the radar image.

## Clients

Besides Mayara's own GUI, these applications use it for radar support:
