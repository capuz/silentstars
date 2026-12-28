---
repo: "IT-and-MORE-Systems/simplego-phone"
name: "simplego-phone"
description: "Part of the SimpleGo security suite. SimpleX protocol client in C for the SimpleGo Phone (ESP32-P4). Beta."
readmeQualityOk: true
url: "https://github.com/IT-and-MORE-Systems/simplego-phone"
homepage: "https://simplego.dev"
language: "C"
languages: ["C"]
languagePcts: [98]
topics: ["e2ee", "embedded-security", "encrypted-messenger", "end-to-end-encryption", "esp32", "freertos", "privacy", "simplex", "simplego", "iot-device"]
stars: 13
forks: 1
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 3
recentReleases: 1
createdAt: "2026-02-26T10:05:44Z"
lastCommitAt: "2026-12-28T11:28:58Z"
lastReleaseAt: "2026-12-05T09:35:06Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 90
undervaluedScore: 60
maintainers: ["saschadaemgen"]
openGraphImageUrl: "https://opengraph.githubassets.com/c0f0d1fe3dabffd6151a97640ec95e602fa2e1754e81103dc3c980f0dfbf93a8/IT-and-MORE-Systems/simplego-phone"
---

Encrypted messaging on dedicated hardware, without a smartphone.

---

## What SimpleGo Phone is

SimpleGo Phone is a native C client for the SimpleX Messaging Protocol on a microcontroller. It is beta software. The firmware is made for one device; support for a second board is in development:

| Device | Chip | Firmware |
|:-------|:-----|:---------|
| **SimpleGo Phone** (board Guition JC4880P443C_I_W, 480x800 touch screen) | ESP32-P4, Wi-Fi through an ESP32-C6 | [`devices/esp32p4_jc4880`](https://github.com/IT-and-MORE-Systems/simplego-phone/blob/HEAD/devices/esp32p4_jc4880) |
| Waveshare ESP32-P4-WIFI6-Touch-LCD-4.3 (the board SimpleGo Phone moves to; in development, runs since Phone 36: chat, files, Tor in test builds) | ESP32-P4, Wi-Fi through an ESP32-C6, 32 MB flash | [`devices/esp32p4_ws43`](https://github.com/IT-and-MORE-Systems/simplego-phone/blob/HEAD/devices/esp32p4_ws43) |

Messages are encrypted end to end, including the post-quantum key exchange. The normal builds have **no Tor**: the relay sees the device's IP address. Secure boot, flash encryption and signed updates are designed but **not active**.
