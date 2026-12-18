---
repo: "tuct/levoit"
name: "levoit"
description: "Local ESPHome firmware for Levoit air purifiers and humidifiers (Core, Vital, Everest, OasisMist, Superior…) and Philips: no cloud, native Home Assistant"
readmeQualityOk: true
url: "https://github.com/tuct/levoit"
homepage: "https://tuct.github.io/levoit/"
language: "C++"
languages: ["C++", "Python"]
languagePcts: [74, 22]
topics: ["esphome", "homeassistant", "levoit", "air-purifier", "air-quality", "custom-firmware", "esp32", "esphome-component", "home-assistant", "humidifier"]
stars: 166
forks: 34
openIssues: 6
closedIssues: 46
watchers: 0
contributors: 18
recentReleases: 5
createdAt: "2025-12-20T12:58:22Z"
lastCommitAt: "2026-12-18T09:58:51Z"
lastReleaseAt: "2026-11-22T21:56:23Z"
status: "thriving"
tags: ["solo_builder", "funded", "release_machine"]
healthScore: 97
undervaluedScore: 48
maintainers: ["tuct", "baudneo"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1120081483/1e7f0509-e809-495b-b940-2036a3400a63"
fundingLinks: ["KO_FI:https://ko-fi.com/tuctus"]
discussionCount: 14
---

# Levoit ESPHome

**Local firmware for Levoit air purifiers and humidifiers.**<br>
No cloud, native Home Assistant, and the features of the stock app.

[Devices](#devices) · [Get started](#get-started) · [Home Assistant](#home-assistant) · [Matter](#matter-and-apple-home) · [Components](#components) · [Contributing](#contributing)

## Why

I like Wi-Fi air purifiers, but not that they all depend on a cloud service.
Most of them have an ESP32 for Wi-Fi and a separate MCU that runs the purifier
(fan, sensors, auto mode). The ESP32 and the MCU connect over UART. This project
replaces the ESP32 firmware with ESPHome. ESPHome uses the MCU protocol, so the
purifier works without the vendor app.

- **No cloud.** The device talks to Home Assistant over the local ESPHome API. No VeSync account.
- **The stock features.** Speeds, modes, sensors, filter life, display and child lock, if the model has them.
- **Updates from Home Assistant.** The [Levoit ESPHome](#home-assistant) integration installs new releases for you.
- **Reversible.** Back up the stock firmware before you flash. Or leave the original ESP in place and add your own.
