---
repo: "tinkerologie/philips-airctrl"
name: "philips-airctrl"
description: "Async Python library and CLI for controlling Philips air purifiers over encrypted CoAP"
readmeQualityOk: true
url: "https://github.com/tinkerologie/philips-airctrl"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["home-assistant", "iot", "philips-air-purifiers", "python"]
stars: 5
forks: 2
openIssues: 1
closedIssues: 8
watchers: 0
contributors: 4
recentReleases: 5
createdAt: "2025-06-09T04:42:52Z"
lastCommitAt: "2026-12-17T22:56:31Z"
lastReleaseAt: "2026-12-17T22:56:35Z"
status: "thriving"
tags: ["hidden_gem", "funded", "release_machine"]
healthScore: 88
undervaluedScore: 94
maintainers: ["dependabot[bot]", "ruaan-deysel", "mbreitkreuz"]
openGraphImageUrl: "https://opengraph.githubassets.com/297812e6830fbd5ed05a522ee2bba475edfe8d748378321d14078320c45cdece/tinkerologie/philips-airctrl"
fundingLinks: ["GITHUB:https://github.com/ruaan-deysel", "BUY_ME_A_COFFEE:https://buymeacoffee.com/MrD3y5eL"]
---

# philips-airctrl

Async Python library and CLI for controlling Philips air purifiers over encrypted CoAP. Includes network discovery, device data extraction, and an interactive setup wizard for collecting device information to help expand Home Assistant integration support.

## Features

- **Device Discovery** -- Scan your local network to find Philips air purifiers automatically
- **Device Data Extraction** -- Read 70+ data points including sensors, controls, and capabilities
- **Interactive Setup Wizard** -- Guided collection of device info for sharing with integration developers
- **Multiple Export Formats** -- JSON and YAML output
- **Async/Await** -- Built on `aiocoap` with full async support
- **Encrypted CoAP** -- AES-CBC encrypted communication with the device
- **Real-time Monitoring** -- Observe device status changes as they happen

## Supported Devices

Tested with:

- Philips AC4220/12
- Other Philips air purifiers using the CoAP protocol

## Installation

### From Source

```bash
git clone https://github.com/tinkerologie/philips-airctrl.git
cd philips-airctrl
uv sync
```
