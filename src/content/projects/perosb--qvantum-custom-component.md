---
repo: "perosb/qvantum_custom_component"
name: "qvantum_custom_component"
description: "Qvantum Heat Pump Integration for Home Assistant"
readmeQualityOk: true
url: "https://github.com/perosb/qvantum_custom_component"
homepage: "https://www.qvantum.com/"
language: "Python"
languages: ["Python"]
languagePcts: [98]
topics: ["heatpump", "home-assistant", "qvantum", "energy"]
stars: 11
forks: 3
openIssues: 0
closedIssues: 31
watchers: 1
contributors: 8
recentReleases: 0
createdAt: "2025-03-08T09:34:34Z"
lastCommitAt: "2026-12-15T17:00:03Z"
lastReleaseAt: "2025-03-30T11:09:53Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 100
undervaluedScore: 79
maintainers: ["perosb", "github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/cc5ef837247f5700c4bbbd6ddfc515bf705aecde8d04cc40cb3b1150c87256df/perosb/qvantum_custom_component"
---

## Qvantum Heat Pump Integration for Home Assistant

Connect a Qvantum heat pump to Home Assistant using either the Qvantum cloud API or a direct local Modbus TCP connection.

It has been tested on the **QE** (exhaust air) and **QG** (ground source) families. It uses Qvantum's shared cloud API and Modbus register map and is expected to work with **QA+QH** (air source) where the same metrics and settings exist; the QE-specific architecture in [docs/qe-architecture.md](https://github.com/perosb/qvantum_custom_component/blob/HEAD/docs/qe-architecture.md) does not necessarily apply to other products.

- **Cloud mode (HTTP):** Uses your Qvantum account for live metrics, firmware details, SmartControl, and cloud settings.
- **Local Modbus mode:** Connects directly on your LAN without an account or cloud session, with faster local polling.
