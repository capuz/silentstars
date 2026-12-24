---
repo: "rvdbreemen/OTGW-firmware"
name: "OTGW-firmware"
description: "A ESP8266 devkit firmware for the Nodoshop version of the Opentherm Gateway (OTGW)"
readmeQualityOk: true
url: "https://github.com/rvdbreemen/OTGW-firmware"
language: "Python"
languages: ["Python", "C++"]
languagePcts: [55, 25]
topics: ["otgw", "opentherm-firmware", "otgw-firmware", "esp8266", "mqtt", "opentherm-gateway", "home-automation", "home-assistant", "homeassistant"]
stars: 225
forks: 58
openIssues: 13
closedIssues: 223
watchers: 14
contributors: 21
recentReleases: 0
createdAt: "2020-10-25T19:34:17Z"
lastCommitAt: "2026-12-24T12:33:36Z"
lastReleaseAt: "2021-03-14T14:09:28Z"
status: "thriving"
tags: ["solo_builder", "needs_contributors", "legacy_hero", "community_hub"]
healthScore: 99
undervaluedScore: 41
maintainers: ["rvdbreemen"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/307176956/cbecd100-8125-11eb-97e7-a52c17388f26"
discussionCount: 44
---

# OTGW-firmware v2.0.0

**Which firmware do you need?**

- Your gateway has a **Wemos D1 mini or NodeMCU (ESP8266)**: use the stable 1.x firmware. Take the [latest stable release](https://github.com/rvdbreemen/OTGW-firmware/releases/latest) (currently v1.7.11) and read the [1.x README](https://github.com/rvdbreemen/OTGW-firmware/tree/otgw-1.x.x).
- Your gateway is the **OpenTherm Gateway OTGW32**: firmware 2.0 supports it, as one of the two supported hardware configurations. Read the note on this new device under [Hardware Support](#hardware-support) first.
- Your gateway has a **LOLIN S3 Mini (ESP32-S3)**, or you want to try 2.0.0 (swap the module first, see [Migrating from ESP8266](#migrating-from-esp8266-1x)): read on. 2.0.0 is in beta.
