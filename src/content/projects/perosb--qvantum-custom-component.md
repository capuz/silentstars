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
closedIssues: 33
watchers: 1
contributors: 8
recentReleases: 10
createdAt: "2025-03-08T09:34:34Z"
lastCommitAt: "2026-12-31T11:24:30Z"
lastReleaseAt: "2026-12-31T11:01:27Z"
status: "thriving"
tags: ["hidden_gem", "release_machine"]
healthScore: 100
undervaluedScore: 86
maintainers: ["perosb", "github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/cc5ef837247f5700c4bbbd6ddfc515bf705aecde8d04cc40cb3b1150c87256df/perosb/qvantum_custom_component"
---

## Qvantum Heat Pump Integration for Home Assistant

Connect a Qvantum heat pump to Home Assistant using either the Qvantum cloud API or a direct local Modbus TCP connection.

Tested on **QE** (exhaust air) and **QG** (ground source). It uses Qvantum's shared cloud API and Modbus register map and is expected to work with **QA+QH** (air source) where the same metrics and settings exist; the QE-specific details in [docs/qe-architecture.md](https://github.com/perosb/qvantum_custom_component/blob/HEAD/docs/qe-architecture.md) do not necessarily apply to other models.

- **Cloud mode (HTTP):** Uses your Qvantum account for live metrics, firmware details, SmartControl and cloud settings.
- **Local Modbus mode:** Connects directly on your LAN without an account or cloud session, with faster local polling.

### Installation

Requires Home Assistant **2026.9** or newer.

1. **HACS (recommended):** Search for **Qvantum Heat Pump** and install it.
2. **Manual:** Extract the latest release to `custom_components/qvantum/`.
3. **Add the integration:** **Settings → Devices & Services → Add Integration → Qvantum Heat Pump**, then choose **Qvantum cloud (HTTP)** or **Local Modbus (offline)**.
