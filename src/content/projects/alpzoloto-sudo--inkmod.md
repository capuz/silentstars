---
repo: "alpzoloto-sudo/inkmod"
name: "inkmod"
description: "inkMOD — open-source custom firmware for Xteink X4/X3 with FB2, FB2.ZIP, EPUB, Russian/Ukrainian localization, dictionaries and reading enhancements."
readmeQualityOk: true
url: "https://github.com/alpzoloto-sudo/inkmod"
homepage: "https://t.me/inkmodx4"
language: "C++"
languages: ["C++", "C"]
languagePcts: [60, 33]
topics: ["e-reader", "ebook-reader", "epub", "esp32-c3", "fb2", "firmware", "xteink", "xteink-x3", "xteink-x4", "inkmod"]
stars: 77
forks: 4
openIssues: 0
closedIssues: 28
watchers: 3
contributors: 1
recentReleases: 0
createdAt: "2026-08-01T08:55:48Z"
lastCommitAt: "2026-12-22T12:47:26Z"
lastReleaseAt: "2026-08-29T19:48:36Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "funded"]
healthScore: 97
undervaluedScore: 36
maintainers: ["alpzoloto-sudo"]
openGraphImageUrl: "https://opengraph.githubassets.com/3d3ff886bd062fed724ea7c2bc46722f60930c0e957f5a707880e74879d5d2fb/alpzoloto-sudo/inkmod"
fundingLinks: ["CUSTOM:https://send.monobank.ua/jar/4XoCLB4XaL"]
---

src="assets/inkmod-logo-light.png" width="300">

Open-source custom firmware for <b>Xteink X3, X4 and X4 Pro</b>

FB2 / FB2.ZIP / EPUB · dictionaries · custom fonts · OPDS · statistics · web tools · touch support on X4 Pro

> **Warning**
>
> Installing custom firmware always carries risk. Use the firmware image for the **correct device family**, keep a known-good recovery image, and do not erase factory calibration/NVS unless a recovery procedure explicitly requires it. The project and its contributors are not responsible for damaged or unusable devices.

## Supported devices

| Device | MCU | Main input | Hardware notes | Release image |
| --- | --- | --- | --- | --- |
| **Xteink X3** | ESP32-C3 | Physical buttons | Hardware RTC; supported display revisions | `firmware-x3x4-vX.Y.Z.bin` |
| **Xteink X4** | ESP32-C3 | Physical buttons | Supported SSD1677 / UC8179 / UC8279 revisions | `firmware-x3x4-vX.Y.Z.bin` |
| **Xteink X4 Pro** | ESP32-S3 + PSRAM | Capacitive touch + Home key | GT911 touch, warm/cold frontlight, USB mass-storage support | `firmware-x4pro-vX.Y.Z.bin` |
