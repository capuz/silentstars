---
repo: "MuellerA/Led-Clock"
name: "Led-Clock"
description: "Clock with WS2812 LEDs, controlled by a NodeMCU ESP8266 module"
readmeQualityOk: true
url: "https://github.com/MuellerA/Led-Clock"
language: "C"
languages: ["C", "C++"]
languagePcts: [67, 27]
topics: ["clock", "esp8266", "arduino", "ws2812"]
stars: 10
forks: 3
openIssues: 0
closedIssues: 0
watchers: 3
contributors: 1
recentReleases: 0
createdAt: "2018-10-01T13:36:07Z"
lastCommitAt: "2026-12-29T17:04:37Z"
status: "thriving"
tags: ["legacy_hero"]
healthScore: 79
undervaluedScore: 36
maintainers: ["MuellerA"]
openGraphImageUrl: "https://opengraph.githubassets.com/64efe1895dd940346e7671154f0a3a26dfbc55f08a23b52e257bbb9ca9530b10/MuellerA/Led-Clock"
---

# LED Clock

Clock with WS2812 LEDs, controlled by an **ESP32** (e.g. Seeed XIAO ESP32C5, XIAO ESP32S3, or any other ESP32 with WiFi and sufficient flash) running **ESP-IDF 6.1**.

The original NodeMCU v2 / ESP8266 Arduino sketch is preserved as a legacy variant in [source/esp8266-arduino/README.md](https://github.com/MuellerA/Led-Clock/blob/HEAD/source/esp8266-arduino/README.md).

> **Caution**
>
> **DO NOT EXPOSE THE CLOCK TO THE INTERNET**
> The clock stores your WiFi credentials and supports remote updates.

## Features

- Configurable colors for hour, minute, and second
- Automatic brightness control with configurable min/max range
- NTP time synchronization with timezone and DST support
- Manual time setting (persists across soft reboots)
- Manual and automatic time-triggered On/Off
- Modern responsive Web-UI (Dark/Light mode, DE/EN, live clock preview)
- HTTPS enabled by default with automatic HTTP → HTTPS redirect
- OTA firmware updates
- Configurable WiFi regulatory country code

## Setup & Build (ESP-IDF 6.1)

1. Activate your ESP-IDF 6.1 environment and enter `source/esp32-idf/`:
