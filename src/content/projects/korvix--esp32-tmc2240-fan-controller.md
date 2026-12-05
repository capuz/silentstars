---
repo: "Korvix/esp32-tmc2240-fan-controller"
name: "esp32-tmc2240-fan-controller"
description: "Smart PWM cooling-fan controller (ESP32-C3) for TMC2240 stepper drivers on Klipper/Moonraker printers. Web UI, live charts, OTA, 1-click web installer."
readmeQualityOk: true
url: "https://github.com/Korvix/esp32-tmc2240-fan-controller"
homepage: "https://korvix.github.io/esp32-tmc2240-fan-controller/"
language: "C++"
languages: ["C++"]
languagePcts: [99]
stars: 6
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 1
createdAt: "2026-06-26T09:46:18Z"
lastCommitAt: "2026-12-05T19:36:53Z"
lastReleaseAt: "2026-12-05T19:40:13Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 55
undervaluedScore: 17
maintainers: ["Korvix"]
openGraphImageUrl: "https://opengraph.githubassets.com/298e14a860c493cde1e02a59e790e11e39ce204c2d3168deff289c14260f80a6/Korvix/esp32-tmc2240-fan-controller"
---

# TMC2240 Fan Controller (ESP32-C3)

Smart cooling-fan controller for **TMC2240 stepper drivers** on Klipper / Moonraker 3D
printers (built for the **Snapmaker U1**, works on any printer exposing the drivers over
Moonraker).

It runs on a tiny **ESP32-C3 Super Mini** and drives a 4-pin PWM fan (e.g. **Noctua
NF-A6x25 5V PWM**). It reads the driver temperatures from Moonraker and uses a smooth
**PI controller** to hold the drivers at a target temperature — instead of letting them
spike to ~90 °C and instead of crude on/off blasting. When the printer isn't printing, the
fan stays off.

Everything is configured from a built-in **web interface** (English / Polish, three
difficulty levels) with live charts, contextual help, a manual fan test, and over-the-air
firmware updates.

> ⚡ **Easiest install:** open the **[web installer](https://korvix.github.io/esp32-tmc2240-fan-controller/)**
> in Chrome or Edge and click *Install* — no software needed. (Details below.)

---
