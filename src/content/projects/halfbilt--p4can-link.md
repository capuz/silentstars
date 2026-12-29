---
repo: "HalfBilt/P4CAN-Link"
name: "P4CAN-Link"
description: "P4CAN-Fusion: ESP32-P4 + C6 CAN gateway (base firmware features, card-style dashboard, BLE control apps with JSON UI update)"
originalDescription: "P4CAN-Fusion: ESP32-P4 + C6 CAN gateway (base firmware features, card-style dashboard, BLE control apps with JSON UI update)"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/HalfBilt/P4CAN-Link"
language: "C"
languages: ["C", "HTML"]
languagePcts: [44, 37]
stars: 5
forks: 0
openIssues: 2
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 10
createdAt: "2026-12-25T00:07:29Z"
lastCommitAt: "2026-12-29T13:42:32Z"
lastReleaseAt: "2026-12-28T16:21:44Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 70
undervaluedScore: 47
maintainers: ["HalfBilt", "github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/197cb6bee52755fcd34739f3e35228f594b123fc007b2ba13e17df327fd0a48d/HalfBilt/P4CAN-Link"
---

# P4CAN Link

A three-channel native Tesla CAN bus gateway firmware based on **ESP32-P4 + ESP32-C6**, with an onboard web backend and Android / iOS apps. Through `vehicle_profile.h`, it supports seamless runtime switching across the full Model 3 / Model Y lineup (Legacy / Highland / Juniper / Model Y L, compatible with HW3 and HW4).

| Item | Description |
| --- | --- |
| Current version | Firmware `v3.4.0-Link` / App `3.4.0` (Shell `24` / built-in UI `30400`), see [CHANGELOG.md](https://github.com/HalfBilt/P4CAN-Link/blob/HEAD/CHANGELOG.md) |
| Supported vehicles | Model 3 Legacy, Model 3 Highland, Model Y Legacy (HW3 / HW4), Model Y Juniper, Model Y L |
| Hardware platform | Waveshare ESP32-P4-WIFI6 (ESP32-P4 dual-core RISC-V + ESP32-C6 wireless coprocessor, ESP-Hosted SDIO, 32 MB Flash / 32 MB PSRAM, v3.2) |
| Communication link | Wi-Fi AP/STA relay takes priority, with automatic switch to a BLE GATT tunnel on disconnect; three-channel CAN capture supports a 16 MB PSRAM ring buffer and direct `.p4cb` binary output |
| Online demo | https://halfbilt.github.io/P4CAN-Link/demo/ (built-in simulated data) |
