---
repo: "denzilrdz/esp32-s3-adblock"
name: "esp32-s3-adblock"
description: "Pi-hole-style DNS ad blocker for the ESP32-S3 (N16R8). Blocks ads and trackers for your whole network, sends other lookups over encrypted DNS-over-TLS (Cloudflare/Quad9), caches answers in PSRAM and updates its blocklist daily. DNS rewrites, settings backup/restore, scheduled reboots, browser installer, secure dashboard, OTA updates with rollback."
readmeQualityOk: true
url: "https://github.com/denzilrdz/esp32-s3-adblock"
homepage: "https://denzilrdz.github.io/esp32-s3-adblock/"
language: "C++"
languages: ["C++"]
languagePcts: [88]
topics: ["adblock", "dns", "dns-over-tls", "dns-sinkhole", "esp32", "esp32-s3", "iot", "pi-hole", "platformio", "privacy"]
stars: 32
forks: 3
openIssues: 0
closedIssues: 0
watchers: 2
contributors: 2
recentReleases: 10
createdAt: "2026-10-14T13:01:33Z"
lastCommitAt: "2026-12-22T08:54:51Z"
lastReleaseAt: "2026-10-18T16:51:40Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 87
undervaluedScore: 44
maintainers: ["denzilrdz", "dependabot[bot]"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1418930175/bd0271c1-6356-4582-8aeb-1fa1a0997795"
---

# esp32-s3-adblock

**A Pi-hole on a tiny board.** Network-wide ad and tracker blocking with encrypted DNS,
running on a small ESP32-S3 board powered over USB.

[**Install from the browser**](https://denzilrdz.github.io/esp32-s3-adblock/) ·
[Try the dashboard demo](https://denzilrdz.github.io/esp32-s3-adblock/demo/) ·
[Quick start](#quick-start) ·
[Router setup](https://github.com/denzilrdz/esp32-s3-adblock/blob/HEAD/docs/ROUTER_SETUP.md) ·
[How it works](#how-it-works) ·
[Architecture](https://github.com/denzilrdz/esp32-s3-adblock/blob/HEAD/docs/ARCHITECTURE.md) ·
[Write-up on DEV](https://dev.to/denzilrdz/i-built-a-pi-hole-on-an-esp32-s3-with-encrypted-dns-and-ota-rollback-4g3o)

---

It blocks ads, trackers and malware domains for **every device on your network**
(phones, TVs, laptops, no apps to install), sends all other lookups to Cloudflare or
Quad9 **encrypted with DNS-over-TLS** so your ISP can't read them, and **refreshes its
blocklist every day on its own**. No Raspberry Pi, no SD card, no OS to patch.
