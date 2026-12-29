---
repo: "Dilbert66/esphome-dsckeybus"
name: "esphome-dsckeybus"
description: "Esphome custom configuration for interfacing to a DSC POWERSERIES alarm system"
readmeQualityOk: true
url: "https://github.com/Dilbert66/esphome-dsckeybus"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [77]
stars: 310
forks: 51
openIssues: 2
closedIssues: 119
watchers: 27
contributors: 6
recentReleases: 0
createdAt: "2020-07-19T18:36:25Z"
lastCommitAt: "2026-12-29T17:49:43Z"
status: "thriving"
tags: ["solo_builder", "legacy_hero", "community_hub"]
healthScore: 88
undervaluedScore: 30
maintainers: ["Dilbert66"]
openGraphImageUrl: "https://opengraph.githubassets.com/45c44b46e667d79ba413c535f4b6f356f24ea0b23881ed6db097da94185b3f64/Dilbert66/esphome-dsckeybus"
discussionCount: 81
---

# DSCKeyBus ESPHOME custom component to interface to a DSC POWERSERIES alarm system.

If you like this project and wish to supplement my coffee intake, please click the button below to donate! Thank you!

This is an implementation of an ESPHOME custom component to interface directly to a [DSC POWERSERIES] (https://www.dsc.com/dsc-security-products/g/PowerSeries/4)  alarm system using the keybus interface and  very inexpensive ESP32 or ESP8266 modules.  Dsc Classic series is not currently supported.  

**NOTE:** An ESP32 is recommended. The ESP8266 will also work, but it has much less memory, which limits what else you can run on it, and it supports up to 4 partitions instead of 8.

Using a heavily modified DSC keybus interface library from https://github.com/taligentx/dscKeybusInterface, it provides full read and write control of the alarm system. The idea and yaml code is based on the DIY example at: https://github.com/Margriko/Paradox-ESPHome.

## Optional add-ons

These work with this project and are in my [esphome-components](https://github.com/Dilbert66/esphome-components) repository:
