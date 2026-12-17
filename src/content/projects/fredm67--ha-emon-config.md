---
repo: "FredM67/ha-emon-config"
name: "ha-emon-config"
description: "Home Assistant integration for configuring OpenEnergyMonitor devices (emonTx, emonPi) via ESPHome serial bridge"
readmeQualityOk: true
url: "https://github.com/FredM67/ha-emon-config"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [74]
topics: ["hacs", "home-assistant", "homeassistant-integration", "openenergymonitor", "emonpi", "emontx"]
stars: 6
forks: 2
openIssues: 1
closedIssues: 22
watchers: 1
contributors: 4
recentReleases: 0
createdAt: "2025-12-13T22:41:54Z"
lastCommitAt: "2026-12-17T10:48:18Z"
lastReleaseAt: "2026-03-26T17:19:37Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "funded"]
healthScore: 92
undervaluedScore: 56
maintainers: ["FredM67", "reedy", "frenck"]
openGraphImageUrl: "https://opengraph.githubassets.com/c08f50d12be94e6ade055ef6d7226a6b320aec09f895b25d08f5c55f5830ddb4/FredM67/ha-emon-config"
fundingLinks: ["BUY_ME_A_COFFEE:https://buymeacoffee.com/FredM67", "CUSTOM:https://www.paypal.com/donate/?business=CHGDDS5VQUJFN&no_recurring=0&item_name=Support+emonPi%2FTx+Configuration+for+Home+Assistant&currency_code=EUR"]
discussionCount: 1
---

# emonPi/Tx Configuration for Home Assistant

A Home Assistant integration that provides a web-based configuration interface for OpenEnergyMonitor emonPi/Tx devices connected via an ESP32 serial bridge running ESPHome.

## Features

- **Device Configuration**: Full configuration interface for CT calibration, voltage calibration, radio settings, and more
- **Friendly Channel Names**: Add custom names to CT, Voltage, OPA, and Temperature channels for easier identification
  - Names are stored per-device in Home Assistant
  - Export/Import names as JSON for backup or migration
- **Multi-device Support**: Switch between multiple emonPi/Tx devices from a dropdown selector
- **Batch Configuration**: Edit multiple settings and apply them all at once with the floating Apply/Discard bar
- **Serial Terminal**: Send commands and receive responses from your emonTx device
  - Autoscroll toggle, copy to clipboard, download log, clear terminal
  - Resizable terminal window
  - Quick command buttons for common operations
- **Live Data Display**: View real-time power and energy readings from all channels
  - Data grouped by type (Voltage, Power, Energy, Temperature, Pulse)
  - Inactive channels…
