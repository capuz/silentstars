---
repo: "FBSeletronica/ESPNowProtocol"
name: "ESPNowProtocol"
description: "ESPNowProtocol is a lightweight and scalable communication layer built on top of ESP-NOW for ESP32."
readmeQualityOk: true
url: "https://github.com/FBSeletronica/ESPNowProtocol"
language: "C++"
languages: ["C++"]
languagePcts: [97]
topics: ["arduino", "arduino-library", "esp-now", "esp32", "iot", "wireless-communication"]
stars: 14
forks: 0
openIssues: 0
closedIssues: 3
watchers: 0
contributors: 1
recentReleases: 3
createdAt: "2026-04-14T02:50:22Z"
lastCommitAt: "2026-12-22T20:23:33Z"
lastReleaseAt: "2026-12-22T18:11:42Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 100
undervaluedScore: 52
maintainers: ["FBSeletronica"]
openGraphImageUrl: "https://opengraph.githubassets.com/ee3e8cd46e885a9b10763a23796ec3877a973e975117b3c40fa85e037ff081fe/FBSeletronica/ESPNowProtocol"
---

# ESPNowProtocol

ESPNowProtocol is an Arduino library for exchanging messages between ESP32 boards
over ESP-NOW, without a router. It adds to ESP-NOW what most projects end up
needing: node ids, confirmed delivery, peer discovery and link diagnostics.

⭐ If this library helped you, consider giving it a star!

## ✨ Features

- Messages of up to 244 bytes, with any content
- Reliable delivery with ACK, retry and a non-blocking queue
- Delivery callback (delivered or failed)
- Node ids instead of MAC addresses, and broadcast to every node
- Automatic peer discovery
- Peer status callback (online or offline)
- RSSI and link quality of each peer
- Detection of two devices using the same node id

Typical uses are sensor networks, remote controls and data exchange between boards.
