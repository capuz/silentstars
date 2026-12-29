---
repo: "ticaki/ioBroker.espresense"
name: "ioBroker.espresense"
description: "Connect to ESPresense"
readmeQualityOk: true
url: "https://github.com/ticaki/ioBroker.espresense"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [91]
topics: ["eps32", "iobroker-adapter", "mqtt", "position", "position-tracking"]
stars: 5
forks: 5
openIssues: 0
closedIssues: 32
watchers: 1
contributors: 3
recentReleases: 0
createdAt: "2023-12-18T20:39:56Z"
lastCommitAt: "2026-12-29T11:58:59Z"
lastReleaseAt: "2023-12-30T19:17:52Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "fork_magnet"]
healthScore: 95
undervaluedScore: 96
maintainers: ["ticaki", "github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/236ebbd93a807459532d17d61389c2d87c65c1e8788963ee94779d9d61d842e1/ticaki/ioBroker.espresense"
---

# ioBroker.espresense

**Tests:** 

## ESPresense adapter for ioBroker

This adapter connects ioBroker to [ESPresense](https://espresense.com). ESPresense is firmware for ESP32 boards
("nodes"): each node scans for Bluetooth Low Energy (BLE) devices such as phones, watches and beacons, estimates
their distance from the signal strength (RSSI), and publishes the results via MQTT.

**Hardware:** ordinary ESP32 boards are all you need, e.g. a plain ESP32 dev board for a few euros with the ESPresense
firmware on it. Every board that ESPresense supports works. NSPanels are an optional extra kind of receiver, not a requirement.

The adapter:
