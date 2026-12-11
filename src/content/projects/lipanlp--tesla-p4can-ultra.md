---
repo: "lipanlp/Tesla-P4CAN-Ultra"
name: "Tesla-P4CAN-Ultra"
description: "Tesla ESP32-P4 Three-Channel Native CAN Enhanced Firmware (Freedom404) — High-priority 0x331 no-reboot · Unlimited-distance summon · Pro Kickdown (floor-the-pedal) full throttle · Dual-loop battery health SoH dashboard · Short and long pull high-beam flashing · Wi-Fi sleep · Chinese-language CAN packet capture"
originalDescription: "Tesla ESP32-P4 三路原生 CAN 增强固件 (Freedom404) — 高优 0x331 免重启 · 无限距离召唤 · Pro Kickdown 地板电 · 双环电池健康 SoH 看板 · 短拉+长拉远光频闪 · Wi-Fi 休眠 · 中文 CAN 抓包"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/lipanlp/Tesla-P4CAN-Ultra"
language: "C"
languages: ["C", "HTML"]
languagePcts: [47, 33]
topics: ["bms", "can-bus", "esp32-p4", "model-3", "model-y", "ota", "tesla", "freedom404"]
stars: 20
forks: 5
openIssues: 1
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-12-06T05:46:37Z"
lastCommitAt: "2026-12-11T19:57:33Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 69
undervaluedScore: 13
maintainers: ["lipanlp"]
openGraphImageUrl: "https://opengraph.githubassets.com/6151e56204f631a2f61b1793b2b2cb1e43e5cb4fd45bb50ad97f75fda34547ee/lipanlp/Tesla-P4CAN-Ultra"
---

# Tesla-P4CAN-Ultra (`v3.46.0-Ultra`)

> **Freedom404** · Developer: **lipanlp**
> Tesla vehicle-control and driver-assistance enhancement firmware based on ESP32-P4 + 3× SN65HVD230 (native triple TWAI CAN).

---

## Core Features and Enhancements in This Release (v3.46.0-Ultra)

1. **Ultra-exclusive enhancement suite (v3.46.0-Ultra · Multi-protocol Bluetooth ambient lighting & P-gear anti-reboot hardening)**
   - **Smart CAN-linked Bluetooth ambient lighting (supports all LED BLE + LED DMX models)** (`ultra_ambient_ble.h`): ESP32-P4/C5 acts as a BLE central and connects directly to third-party in-car ambient lights: **LED BLE / XCP (`7E ... EF`)**, **LED DMX 00/01/03 (`7B FF ... BF`)** and **LED DMX 02/04 (`7B ... BF`)** (`0xFFE0/0xFFE1` and `0xFFF0/0xFFF3`). The protocol is auto-detected by device name, with manual switching supported. The web UI offers a 16-million-color palette, 7 curated themes, brightness/flow-mode/speed settings with NVS power-loss memory, and a one-click 'Temporarily Release Bluetooth' function.
