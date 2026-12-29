---
repo: "0xAHA/Growatt_ModbusTCP"
name: "Growatt_ModbusTCP"
description: "Growatt Solar Inverter Modbus TCP integration for Home Assistant"
readmeQualityOk: true
url: "https://github.com/0xAHA/Growatt_ModbusTCP"
language: "Python"
languages: ["Python"]
languagePcts: [98]
topics: ["growatt", "inverter", "modbus", "rs485", "solar"]
stars: 85
forks: 31
openIssues: 11
closedIssues: 322
watchers: 1
contributors: 16
recentReleases: 0
createdAt: "2025-09-27T00:40:54Z"
lastCommitAt: "2026-12-29T22:52:16Z"
lastReleaseAt: "2026-01-02T05:57:48Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "funded"]
healthScore: 99
undervaluedScore: 51
maintainers: ["0xAHA", "l4m4re", "RcRaCk2k"]
openGraphImageUrl: "https://opengraph.githubassets.com/6c6753ee20510b7544a7cb8796ce729939c026e57e6c52445dcffb6271393e02/0xAHA/Growatt_ModbusTCP"
fundingLinks: ["BUY_ME_A_COFFEE:https://buymeacoffee.com/0xAHA"]
---

# Growatt Modbus Integration for Home Assistant ☀️

A native Home Assistant integration for Growatt solar inverters using **direct Modbus RTU/TCP communication**. Real-time data straight from your inverter — no cloud, no ShineWiFi, no dependency on Growatt's servers.

## 📖 [Full documentation → https://0xaha.github.io/Growatt_ModbusTCP/](https://0xaha.github.io/Growatt_ModbusTCP/)

The documentation site covers supported models, sensor reference, inverter controls, energy dashboard setup, troubleshooting, and developer guides.

---

## Installation

### Home Assistant Marketplace (Recommended)

Open the integration's page in the Home Assistant Marketplace with the button above and click **Install**, then restart Home Assistant.

### Manual

1. Download the [latest release](https://github.com/0xAHA/Growatt_ModbusTCP/releases) and extract
2. Copy `growatt_modbus/` into `config/custom_components/`
3. Restart Home Assistant and add via **Settings** → **Devices & Services**

---

## Setup

Once installed and Home Assistant has restarted, go to **Settings** → **Devices & Services** → **Add Integration** and search **"Growatt Modbus"**.
