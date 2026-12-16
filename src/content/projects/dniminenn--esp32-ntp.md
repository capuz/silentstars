---
repo: "dniminenn/esp32-ntp"
name: "esp32-ntp"
description: "GPS-disciplined Stratum 1 NTP server and PTP grandmaster on a bare-metal ESP32, hardware timestamps both ways"
readmeQualityOk: true
url: "https://github.com/dniminenn/esp32-ntp"
language: "C"
languages: ["C"]
languagePcts: [91]
topics: ["esp32", "iot", "max7219", "ntp", "pps", "precision-time", "w5500", "wiznet", "gps-pps", "w5k"]
stars: 15
forks: 6
openIssues: 0
closedIssues: 2
watchers: 1
contributors: 5
recentReleases: 0
createdAt: "2026-03-04T06:05:13Z"
lastCommitAt: "2026-12-16T01:07:18Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 96
undervaluedScore: 62
maintainers: ["dniminenn", "Bestivus", "v0x3ll3m0n"]
openGraphImageUrl: "https://opengraph.githubassets.com/e3bfcee55ae0bc136ddd0588fb5e3f745f232a5d3fe712de0fc741db1faa6a37/dniminenn/esp32-ntp"
---

# esp32-ntp: a GPS Stratum 1 NTP server and PTP grandmaster on a bare ESP32

An ESP32, a GPS module with a PPS output and a WIZnet W5500, serving Stratum 1 NTP over
Ethernet and, if switched on, PTP as a grandmaster. The firmware is bare metal: no ESP-IDF,
no RTOS and no interrupts in the application, only one polling loop running from internal
RAM. Every timestamp it serves is a hardware capture.

The earlier ESP-IDF firmware, with its settings page, Wi-Fi and ESP32-S3 support, is on the
[`legacy` branch](https://github.com/dniminenn/esp32-ntp/tree/legacy). This one does less
and keeps better time.

**Writeup of the original build:** [Building a GPS stratum 1 NTP server on an ESP32](https://dnim.dev/blog/esp32-stratum-1-ntp)

**Side project:** [esp32p4-ptp](https://github.com/dniminenn/esp32p4-ptp), a test of the same
idea on the ESP32-P4, whose Ethernet MAC has its own IEEE 1588 clock that stamps every frame.
It is not a one-to-one port. Measured side by side by the same observer, this ESP32 with its
MCPWM capture was just as tight (10 ns scatter of one-minute means, against 15 ns), for less
money.
