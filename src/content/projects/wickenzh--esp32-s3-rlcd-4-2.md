---
repo: "wickenzh/ESP32-S3-RLCD-4.2"
name: "ESP32-S3-RLCD-4.2"
description: "Multifunctional Low-Power Weather Clock Based on the Waveshare RLCD Board"
originalDescription: "使用微雪 RLCD 开发板制作的多功能低功耗天气时钟/Multifunctional Low-Power Weather Clock Based on the Waveshare RLCD Board"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/wickenzh/ESP32-S3-RLCD-4.2"
language: "C"
languages: ["C"]
languagePcts: [86]
stars: 84
forks: 31
openIssues: 0
closedIssues: 9
watchers: 2
contributors: 1
recentReleases: 0
createdAt: "2026-06-14T01:00:13Z"
lastCommitAt: "2026-12-17T11:24:13Z"
lastReleaseAt: "2026-06-14T01:21:56Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 88
undervaluedScore: 37
maintainers: ["github-actions[bot]", "wickenzh"]
openGraphImageUrl: "https://opengraph.githubassets.com/1ea267a156ec1cbef7d0863ea43d31890c3bf0c1c3d25fb1daa72f8891f14403/wickenzh/ESP32-S3-RLCD-4.2"
---

# ESP32-S3 RLCD 4.2 Weather Clock

> **Language:** Simplified Chinese (current) · [English](https://github.com/wickenzh/ESP32-S3-RLCD-4.2/blob/HEAD/README_EN.md) · [Traditional Chinese](https://github.com/wickenzh/ESP32-S3-RLCD-4.2/blob/HEAD/README_zh_TW.md) · [Japanese](https://github.com/wickenzh/ESP32-S3-RLCD-4.2/blob/HEAD/README_JA.md)

This is a low-power weather clock firmware project based on the **ESP32-S3** and a **4.2-inch RLCD screen**. It integrates an always-on display, local temperature and humidity, networked weather, calendar, image display, audio alerts, Xiaozhi AI, and OTA updates into a single desktop device.

## Quick Links

**The UI is mainly developed with LVGL.** Page layouts, text, menus, and status controls are managed by LVGL. Large clock digits, images, and charts are implemented with LVGL Canvas and custom drawing. The underlying RLCD driver handles monochrome output and prioritizes partial refresh, balancing display quality and low power consumption.
