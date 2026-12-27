---
repo: "yuanshuai2017/OpenUSB4"
name: "OpenUSB4"
description: "A USB4 driver for Tigerlake to Patherlake on Hackintosh Tahoe"
readmeQualityOk: true
url: "https://github.com/yuanshuai2017/OpenUSB4"
language: "C++"
languages: ["C++"]
languagePcts: [99]
stars: 18
forks: 3
openIssues: 2
closedIssues: 1
watchers: 0
contributors: 4
recentReleases: 4
createdAt: "2026-12-12T11:15:21Z"
lastCommitAt: "2026-12-27T15:39:47Z"
lastReleaseAt: "2026-12-27T14:21:13Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 79
undervaluedScore: 45
maintainers: ["yuanshuai2017", "qqaoshi888"]
openGraphImageUrl: "https://opengraph.githubassets.com/fc5211be78e36bd5d23e2b7035f9f167909e25b0ac29d436cb1f0bd686202de0/yuanshuai2017/OpenUSB4"
---

If it works for you, a ⭐ on [GitHub](https://github.com/yuanshuai2017/OpenUSB4) helps other Intel users find it.

---

OpenUSB4 is a native macOS Software Connection Manager (SW CM) and Firmware ICM kernel driver for Intel integrated Thunderbolt 4 / USB4 controllers and discrete Intel Maple Ridge (`JHL8540` / `JHL8340`) controllers. On integrated platforms no DSDT or `SSDT-XOSI` edits are required — it negotiates ACPI `_PS0`/`_OSC`, establishes 40 Gb/s dual-lane PCIe tunnels, publishes native System Information topology (including read-only USB4 DROM vendor/model details), and registers macOS's built-in Thunderbolt Bridge (`bridge0`).
