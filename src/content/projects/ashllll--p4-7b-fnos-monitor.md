---
repo: "ashllll/p4-7b-fnos-monitor"
name: "p4-7b-fnos-monitor"
description: "Feiniu fnOS monitoring panel for an ESP32-P4 7-inch touchscreen, with a read-only NAS collector and a Feiniu app package (per-channel temperature and device names, pairable)"
originalDescription: "ESP32-P4 7 英寸触摸屏的飞牛 fnOS 监控面板 + NAS 只读采集端 + 飞牛应用包（逐路温度/设备名，可配对）"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/ashllll/p4-7b-fnos-monitor"
language: "C"
languages: ["C"]
languagePcts: [96]
topics: ["embedded-ui", "esp32-p4", "fnos", "lvgl", "nas-monitor"]
stars: 7
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 6
createdAt: "2026-10-06T09:36:17Z"
lastCommitAt: "2026-12-16T09:07:17Z"
lastReleaseAt: "2026-12-15T00:32:23Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 88
undervaluedScore: 55
maintainers: ["ashllll"]
openGraphImageUrl: "https://opengraph.githubassets.com/4515483886d0a6cb460e5ea2fc4871a417407cab2b58f68caf8117d6c287520f/ashllll/p4-7b-fnos-monitor"
---

# fnOS Monitor · Feiniu NAS Monitor Screen

Use a **Waveshare ESP32-P4-WIFI6-Touch-LCD-7B** as an always-on display for the load, network speed, capacity, and temperature of your Feiniu NAS. The "Feiniu Monitor" app on the NAS handles data collection. The dev board reads the data over Wi-Fi and draws six pages locally with LVGL. Day-to-day viewing requires no browser, and you don't need to give the NAS administrator password to the dev board.

[Download Feiniu Monitor FPK](https://github.com/ashllll/p4-7b-fnos-monitor/blob/HEAD/nas/fpk/nasscreencompanion.fpk?raw=1) · [Download dev board firmware](https://github.com/ashllll/p4-7b-fnos-monitor/releases/latest) · [Quick start](#快速开始) · [Screenshots](#界面预览) · [Build from source](#从源码构建) · [FAQ](#常见问题)

[Host preview tool](https://github.com/ashllll/p4-7b-fnos-monitor/blob/HEAD/tools/preview/README.md) used the firmware's LVGL UI code and the default `michka` theme to generate the images on this page. The sample data is simulated. Wi-Fi status and NAS online status can change independently.
