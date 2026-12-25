---
repo: "sjm42/esp32temp"
name: "esp32temp"
description: "Temperature measurement with ESP32 and DS18b20 sensor(s)"
readmeQualityOk: true
url: "https://github.com/sjm42/esp32temp"
language: "Rust"
languages: ["Rust"]
languagePcts: [86]
stars: 7
forks: 3
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 2
recentReleases: 0
createdAt: "2024-01-21T10:31:40Z"
lastCommitAt: "2026-12-25T10:59:31Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 89
undervaluedScore: 69
maintainers: ["sjm42"]
openGraphImageUrl: "https://opengraph.githubassets.com/8efab4fc0835b2680cb069bad77d9d6e37f1aa5c223f71a87ef035cc7272eace/sjm42/esp32temp"
---

# esp32temp

Temperatures from wired and wireless sensors, on an ESP32-C3 or ESP32:

- **DS18B20** 1-Wire sensors on any free pin
- **Auriol 4-LD5210** temperature and humidity sensors, received with a CC1101 433 MHz radio

Both are optional. Readings are available on a web page, over a REST API, by MQTT (plain or TLS 1.3) with Home Assistant
discovery, and over the ESPHome native API.

Version 3 joins two projects: esp32temp 2 for the wired sensors, and esp32auriol for the radio and everything else.

## Hardware

A board with 4 MB flash:
