---
repo: "Dilbert66/esphome-components"
name: "esphome-components"
description: "Various esphome external components for auto loading from yaml configuration files"
readmeQualityOk: true
url: "https://github.com/Dilbert66/esphome-components"
language: "C++"
languages: ["C++", "C"]
languagePcts: [52, 45]
stars: 26
forks: 42
openIssues: 1
closedIssues: 53
watchers: 7
contributors: 11
recentReleases: 0
createdAt: "2023-11-07T14:34:29Z"
lastCommitAt: "2026-12-29T17:49:46Z"
status: "thriving"
tags: ["solo_builder", "fork_magnet"]
healthScore: 96
undervaluedScore: 65
maintainers: ["Dilbert66"]
openGraphImageUrl: "https://opengraph.githubassets.com/7849a919fa1fcee5877cd544ac3673d13f867337583ae348bfc874258b5553c7/Dilbert66/esphome-components"
---

# Custom components for ESPHome

Components to connect an alarm panel to [ESPHome](https://esphome.io), control it from Telegram, and use it from a web page, with or without Home Assistant.

| Component | What it does | ESPHome version | Chips |
|---|---|---|---|
| [`vista_alarm_panel`](#vista-alarm-panel) | Connects to Ademco/Honeywell Vista panels | | ESP32, ESP8266, RP2040 |
| [`dsc_alarm_panel`](#dsc-alarm-panel) | Connects to DSC PowerSeries panels | | ESP32 recommended, ESP8266 and RP2040 also work |
| [`telegram_bot`](#telegram-bot) | Sends messages and receives commands through Telegram | 2026.3.0 or newer | ESP32, or RP2040 with ESPHome 2026.11 or newer |
| [`web_keypad`](#web-keypad) | Web page with a virtual keypad and all your sensors | 2026.8.0 or newer | ESP32 recommended, ESP8266 and RP2040 with fewer open pages |
| `mg_lib` | Network library that `telegram_bot` and `web_keypad` need | | |

**Contents:** [Installation](#installation) · [Upgrading](#upgrading-from-an-earlier-version) · [GPIO sensors](#gpio-sensors-on-the-esp32) · [Vista](#vista-alarm-panel) · [DSC](#dsc-alarm-panel) · [Telegram bot](#telegram-bot) · [Web keypad](#web-keypad) · [License](#license)
