---
repo: "celobytes/DaUmBlock"
name: "DaUmBlock"
description: "Whole-home ad blocking and parental controls with encrypted DNS, powered by the ESP32"
readmeQualityOk: true
url: "https://github.com/celobytes/DaUmBlock"
language: "C"
languages: ["C", "C++"]
languagePcts: [60, 39]
stars: 142
forks: 34
openIssues: 1
closedIssues: 0
watchers: 4
contributors: 1
recentReleases: 0
createdAt: "2026-12-07T15:27:50Z"
lastCommitAt: "2026-12-15T16:58:05Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 58
undervaluedScore: 5
maintainers: ["celobytes"]
openGraphImageUrl: "https://opengraph.githubassets.com/deed163bda518205930ea39045a036ddedb1792279dfb3470b25a46dcfa337b3/celobytes/DaUmBlock"
---

Flash any Wi-Fi ESP32 board (4 MB+ Flash) straight from Chrome or Edge in 15 seconds, plug it into a phone charger or your router's USB port, and filter ads and trackers for every device at home.

---

## Why ESP32

If you only want a quiet, set-and-forget DNS ad blocker for your home network, a full Linux single-board computer is often overkill.

| | DáUmBlock (ESP32) | Raspberry Pi (Pi-hole / AdGuard Home) |
| :--- | :--- | :--- |
| **Hardware cost** | ~\$3–\$6 | ~\$45–\$80 (board + SD card + power supply) |
| **Power draw** | ~0.5 W (runs off your router's USB port) | ~3–5 W |
| **Initial setup** | ~2 minutes via Web Installer, no coding | OS image, SSH, Linux packages |
| **Maintenance** | Automatic background list sync, no OS updates | Periodic Linux and SD card maintenance |
| **Blocklist capacity** | Up to 96,000 domains on 4 MB Flash | Practically unlimited |

---

## How it works

Every device on your network sends DNS queries to the ESP32 on port `53`. Blocked domains are answered immediately with `0.0.0.0` using a 16 KB in-RAM Bloom filter backed by sorted 64-bit hashes on LittleFS flash. Clean queries are forwarded over encrypted DNS-over-HTTPS (DoH).

---
