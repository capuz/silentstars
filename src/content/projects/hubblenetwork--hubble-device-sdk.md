---
repo: "HubbleNetwork/hubble-device-sdk"
name: "hubble-device-sdk"
description: "Start building devices to connect to the Hubble Network"
readmeQualityOk: true
url: "https://github.com/HubbleNetwork/hubble-device-sdk"
homepage: "https://hubble.com"
language: "C"
languages: ["C"]
languagePcts: [81]
topics: ["bluetooth", "network", "satellite", "tracking"]
stars: 50
forks: 36
openIssues: 1
closedIssues: 2
watchers: 2
contributors: 14
recentReleases: 0
createdAt: "2025-06-26T19:25:11Z"
lastCommitAt: "2026-12-29T00:10:34Z"
lastReleaseAt: "2026-09-18T20:03:37Z"
status: "thriving"
tags: ["hidden_gem", "fork_magnet"]
healthScore: 91
undervaluedScore: 60
maintainers: ["HongNguyen635", "ceolin", "Micahscope"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1009224151/bffef157-5137-4cbd-bad5-086e3193f85b"
discussionCount: 1
---

# Hubble Device SDK

Add global connectivity to your device using its Bluetooth® chip.

## What This Does

The SDK encodes your data into Bluetooth Low Energy (BLE) advertisements that use the Hubble Service UUID. Hubble's Terrestrial Network of 90M+ gateways pick up these packets and deliver your custom payload and device location data to your backend via API.

For devices beyond terrestrial coverage, the SDK can also send custom encrypted payloads directly to Hubble's Satellite Network on supported radios.

No cellular modem. No SIM card. No gateway hardware to deploy. Just integrate the **Hubble Device SDK** with your firmware.

## Supported Platforms

Works with any Bluetooth LE 5.0+ chip — including hardware from Texas Instruments, Nordic, Silicon Labs, Espressif, InPlay, and any other BLE-compliant silicon.

→ [Full MCU / SoC compatibility list](https://hubble.com/docs/compatibility)

## Quick Start

**Fastest path:** follow the [Dash Quick Start](https://hubble.com/docs/guides/dashboard/dash-quick-start) in your Hubble Dashboard for a supported developer kit. You'll have your first "device" transmitting on Terrestrial Network in minutes.
