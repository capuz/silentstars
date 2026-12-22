---
repo: "tfohlmeister/berbel-remote"
name: "berbel-remote"
description: "ESP32-based BLE emulator for the Berbel BFB 6bT, 8bT and 7bT remote controls, with Home Assistant MQTT integration"
readmeQualityOk: true
url: "https://github.com/tfohlmeister/berbel-remote"
language: "C++"
languages: ["C++"]
languagePcts: [82]
topics: ["ble", "esp32", "home-assistant", "iot", "mqtt", "nimble", "reverse-engineering", "berbel", "kitchen-hood", "bfb-6bt"]
stars: 17
forks: 5
openIssues: 2
closedIssues: 3
watchers: 5
contributors: 2
recentReleases: 0
createdAt: "2026-01-03T11:09:53Z"
lastCommitAt: "2026-12-22T10:36:42Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 84
undervaluedScore: 31
maintainers: ["tfohlmeister"]
openGraphImageUrl: "https://opengraph.githubassets.com/25e3b8a338c781c4950c2942ff4c13b8e51c55387beeda0d3632d438a2800a49/tfohlmeister/berbel-remote"
---

# Berbel Remote Emulator - BFB 5, 6bT, 8bT and 7bT over BLE

ESP32-based emulator for the Berbel BLE remote controls, with full Home Assistant
integration via MQTT. One build flag picks which remote to be:

| Profile | Remote | Keys | Reaches |
|---|---|---|---|
| `REMOTE_BFB_5` | **BFB 5** (Model 751A) | 13 | ~2018 hoods (e.g. Skyline Edge BDL-115-SKE-2-W), pure BLE HID keyboard |
| `REMOTE_BFB_6BT` | **BFB 6bT** (Art. 1090045) | 13 | hoods with berbel Connect 2.0, from Nov 2020 |
| `REMOTE_BFB_8BT` | **BFB 8bT** (Art. 1090093) | 13 | the same hoods; the 6bT's replacement |
| `REMOTE_BFB_7BT` | **BFB 7bT** (Art. 1090084) | 19 | Skyline Edge Base and Play |

All four remotes were read out key by key over BLE, so the codes here are
measured rather than inferred. Developed and tested against a Berbel Skyline
Frame; BFB 5 (Model 751A) protocol, original-remote bridge, and local Web UI
reverse engineered and contributed by [@derFrink](https://github.com/derFrink)
([Berbel-Bridge-32](https://github.com/derFrink/Berbel-Bridge-32)) on a 2018
Skyline Edge.
