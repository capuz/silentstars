---
repo: "olegv142/dmmpy"
name: "dmmpy"
description: "A cross-platform tool for recording and plotting digital multimeter data, supporting variety of popular multimeters, FNIRSI USB testers, INA226/228 current and voltage monitors, as well as several ADC boards via USB adapters."
readmeQualityOk: true
url: "https://github.com/olegv142/dmmpy"
language: "Python"
languages: ["Python"]
languagePcts: [99]
topics: ["plotting", "python", "uni-t", "ut61b-plus", "ut61d-plus", "ut61e-plus", "bluetooth", "d-09a", "ut-d07b", "ut60bt"]
stars: 6
forks: 0
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 1
recentReleases: 4
createdAt: "2026-06-11T21:23:01Z"
lastCommitAt: "2026-12-19T16:50:17Z"
lastReleaseAt: "2026-11-18T17:55:28Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 79
undervaluedScore: 54
maintainers: ["olegv142"]
openGraphImageUrl: "https://opengraph.githubassets.com/753033d1fcca3578815fee16d786c461e6abfcb08c682227c1277ff66cfa6d38/olegv142/dmmpy"
---

# A cross-platform tool for recording and plotting digital multimeter and ADC data.

This repository provides simple alternative to vendor data collection programs. It works uniformly on Windows, Linux and MacOS. One can use it either from command line or GUI.
Support for various I2C and SPI ADC makes it a convenient tool for ADC testing and experimenting. Since the code is written in python it may be easily incorporated onto your complex measuring or automation system. The project provides:
 - single CLI tool (**dmm-get**) for data collection and visualization
 - simple GUI frontend application (**dmm-start**) with the same capabilities as CLI tool
 - support for USB and Bluetooth communication channels
 - support for several popular ADC boards with I2C and SPI interface connected via USB adapter
 - collecting data from any number of devices simultaneously
 - ease of adding new multimeter models
 - ease of reuse in other projects
