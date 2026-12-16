---
repo: "KristianP26/ble-scale-sync"
name: "ble-scale-sync"
description: "Universal BLE Smart Scale bridge. Captures body composition from Renpho, Xiaomi & 20+ others, syncs to Garmin Connect, Strava, MQTT (Home Assistant), InfluxDB, Webhooks, Ntfy & local files (CSV/JSONL). Headless CLI for Raspberry Pi, Linux, macOS & Windows."
readmeQualityOk: true
url: "https://github.com/KristianP26/ble-scale-sync"
homepage: "https://blescalesync.dev"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [92]
topics: ["garmin", "typescript", "mqtt", "ble", "body-composition", "garmin-connect", "health-data", "home-assistant", "quantified-self", "raspberry-pi"]
stars: 245
forks: 67
openIssues: 6
closedIssues: 197
watchers: 2
contributors: 34
recentReleases: 0
createdAt: "2026-01-13T18:28:18Z"
lastCommitAt: "2026-12-16T14:42:35Z"
lastReleaseAt: "2026-02-24T18:37:38Z"
status: "thriving"
tags: ["solo_builder", "funded"]
healthScore: 99
undervaluedScore: 40
maintainers: ["KristianP26", "dependabot[bot]", "NCC-1031"]
openGraphImageUrl: "https://opengraph.githubassets.com/7bc9b95401e3e246c69b984ec6b23882d33c8b82553afc5d1e7d3f0368df548e/KristianP26/ble-scale-sync"
fundingLinks: ["GITHUB:https://github.com/KristianP26", "BUY_ME_A_COFFEE:https://buymeacoffee.com/kristianp26", "CUSTOM:https://paypal.me/kristianp26"]
---

# BLE Scale Sync

BLE Scale Sync reads weight and body composition from Bluetooth Low Energy smart scales and sends every reading to Garmin Connect, Home Assistant, InfluxDB and other services. It runs on a Raspberry Pi, a Linux server, macOS, Windows or as a Home Assistant add-on, so you do not need the scale's phone app.

[Documentation](https://blescalesync.dev) | [Getting Started](https://blescalesync.dev/guide/getting-started) | [Supported Scales](https://blescalesync.dev/guide/supported-scales) | [Exporters](https://blescalesync.dev/exporters) | [Troubleshooting](https://blescalesync.dev/troubleshooting) | [FAQ](https://blescalesync.dev/faq)

## Install

### Docker (Linux)

Run the setup wizard in the container to write `config.yaml`, then start the container with host networking and the D-Bus socket mounted. Docker needs a Linux host with BlueZ, such as a Raspberry Pi. The commands and a Compose file are in [Getting Started: Docker](https://blescalesync.dev/guide/getting-started#docker).
