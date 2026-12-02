---
repo: "cyberjunky/home-assistant-bitaxe_monitor"
name: "home-assistant-bitaxe_monitor"
description: "The Bitaxe monitor integration allows you to expose data from Bitaxe solo miners to Home Assistant."
readmeQualityOk: true
url: "https://github.com/cyberjunky/home-assistant-bitaxe_monitor"
language: "Python"
languages: ["Python"]
languagePcts: [97]
topics: ["bitaxe-miner", "crypto", "home-assistant", "home-assistant-integration"]
stars: 9
forks: 1
openIssues: 0
closedIssues: 6
watchers: 0
contributors: 2
recentReleases: 7
createdAt: "2026-01-30T14:33:06Z"
lastCommitAt: "2026-12-02T08:54:00Z"
lastReleaseAt: "2026-12-02T08:30:22Z"
status: "thriving"
tags: ["hidden_gem", "funded", "release_machine"]
healthScore: 91
undervaluedScore: 72
maintainers: ["dependabot[bot]", "cyberjunky"]
openGraphImageUrl: "https://opengraph.githubassets.com/fd2b3adaa945c39cf305f9336ecd1eae213cf5741411219a98ada6cf42fb9d01/cyberjunky/home-assistant-bitaxe_monitor"
fundingLinks: ["GITHUB:https://github.com/cyberjunky"]
---

# Bitaxe Monitor Integration

A Home Assistant custom integration to monitor your [Bitaxe](https://bitaxe.org/) Bitcoin mining devices. Track hash rates, temperatures, power consumption, shares, and more – all from your Home Assistant dashboard!

## About Bitaxe

Bitaxe is an open-source ASIC Bitcoin miner designed for solo mining. This integration connects to your Bitaxe device's [AxeOS API](https://osmu.wiki/bitaxe/api/) to provide real-time monitoring and statistics.

## Features

- **Easy Setup**: GUI-based configuration through Home Assistant's UI
- **Real-time Monitoring**: Track all key mining metrics
- **Power Metrics**: Power consumption, input voltage, current, and ASIC voltage
- **Thermal Monitoring**: ASIC temperature, VR temperature, and individual ASIC temps (multi-ASIC units)
- **Performance Stats**: Hash rate (instant, 1m, 1h, 1d averages), frequency, and efficiency (J/TH)
- **Mining Progress**: Shares accepted/rejected, best difficulty, blocks found
- **Device Health**: Fan speed/RPM, WiFi signal strength, uptime
- **Auto-discovery**: Automatically detects ASIC model and firmware version
