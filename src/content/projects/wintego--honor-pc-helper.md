---
repo: "Wintego/Honor-PC-Helper"
name: "Honor-PC-Helper"
description: "Open-source alternative to HONOR PC Manager: tray app for MagicBook hardware - charge limit, keyboard backlight, performance mode, touchpad haptics and edge gestures - plus driver/BIOS updates from HONOR catalogs. Portable exe, no telemetry."
readmeQualityOk: true
url: "https://github.com/Wintego/Honor-PC-Helper"
language: "C#"
languages: ["C#"]
languagePcts: [100]
topics: ["acpi", "battery", "charge-limit", "csharp", "dotnet", "driver-updater", "hardware-control", "honor", "honor-magicbook", "honor-magicbook-pro-14"]
stars: 56
forks: 9
openIssues: 2
closedIssues: 17
watchers: 0
contributors: 3
recentReleases: 0
createdAt: "2026-06-24T10:37:30Z"
lastCommitAt: "2026-12-10T15:55:48Z"
lastReleaseAt: "2026-08-10T12:42:27Z"
status: "thriving"
tags: []
healthScore: 90
undervaluedScore: 32
maintainers: ["Wintego", "rd-zzzz"]
openGraphImageUrl: "https://opengraph.githubassets.com/bedc4710922e4ef679f042750d2bc461bfb0977fa02f915b00ac188a486f7729/Wintego/Honor-PC-Helper"
---

# Honor PC Helper — HONOR MagicBook hardware control for Windows

[Русский](https://github.com/Wintego/Honor-PC-Helper/blob/HEAD/README.ru.md) | [中文](https://github.com/Wintego/Honor-PC-Helper/blob/HEAD/README.zh.md)

**Honor PC Helper** controls HONOR laptop hardware from the Windows tray: battery charge limit, keyboard backlight, performance mode, display refresh rate, touchpad haptics and edge gestures, the microphone and camera function keys, and driver updates from HONOR's catalogs. It drives the HONOR BIOS WMI interface directly, so HONOR PC Manager does not have to be installed or running.

One portable `.exe` (~49 MB, self-contained): no installer, no service, no telemetry. The only background network request is the app's own update check against GitHub Releases — 2 minutes after start, then every 6 hours. HONOR's driver catalogs are queried only while **Drivers** is open.
