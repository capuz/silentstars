---
repo: "nimaltd/ds18b20"
name: "ds18b20"
description: "Non-Blocking DS18B20 Library for STM32"
readmeQualityOk: true
url: "https://github.com/nimaltd/ds18b20"
homepage: "https://nimaltd.com/libraries/"
language: "C"
languages: ["C"]
languagePcts: [100]
topics: ["ds18b20", "stm32", "hal", "library", "freertos", "stm32f0", "stm32cube", "cubemx", "project", "1wire"]
stars: 183
forks: 46
openIssues: 3
closedIssues: 4
watchers: 10
contributors: 2
recentReleases: 0
createdAt: "2017-05-05T15:49:23Z"
lastCommitAt: "2026-12-14T19:51:37Z"
lastReleaseAt: "2025-10-04T21:43:07Z"
status: "thriving"
tags: ["legacy_hero", "funded"]
healthScore: 71
undervaluedScore: 23
maintainers: ["nimaltd"]
openGraphImageUrl: "https://opengraph.githubassets.com/38d8c5290773a5f59c17ea488c18d78fa7f97614bfe98e212fec477c32e5d1ae/nimaltd/ds18b20"
fundingLinks: ["GITHUB:https://github.com/nimaltd", "KO_FI:https://ko-fi.com/nimaltd"]
---

# 🌡️ ds18b20

A driver for DS18B20 temperature sensors, written in C for the STM32 HAL.

One sensor or many on one pin, read with one call, and every temperature checked before you get it. It works on any STM32 family, bare metal or with FreeRTOS or ThreadX.

---

## ✨ What you get

- `ds18b20_measure()` has every sensor on the bus measure, waits, and reads them
  all. `ds18b20_measure_nb()` does it in the background of your main loop
- One sensor needs no search and no ROM code, and can be swapped for another while
  the program runs
- Many sensors on one pin measure at the same time, so ten of them take 0.9 seconds
  and not eight
- Each sensor has its own error. One that is unplugged does not stop the others
- The well known false 85 degrees of a sensor that lost its supply is reported as an
  error, and a true 85 is not. Some [copies](#%EF%B8%8F-troubleshooting) cannot tell
  the two apart
- Temperatures are whole numbers, 2437 for 24.37 degrees, so nothing needs floating
  point
- The wait follows the resolution of the sensors themselves, 0.1 seconds at 9 bits
  and 0.8 at 12
- No configuration file.
