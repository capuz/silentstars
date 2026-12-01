---
repo: "Gabrielfch/taskbar-battery-widget"
name: "taskbar-battery-widget"
description: "Windows 11 taskbar widget that shows the battery level of your Bluetooth and 2.4 GHz wireless devices (Logitech, Razer, HyperX, DualSense...)"
readmeQualityOk: true
url: "https://github.com/Gabrielfch/taskbar-battery-widget"
language: "Python"
languages: ["Python"]
languagePcts: [99]
topics: ["battery", "bluetooth", "hid", "logitech", "pyside6", "razer", "taskbar", "windows", "windows-11"]
stars: 5
forks: 3
openIssues: 0
closedIssues: 5
watchers: 0
contributors: 4
recentReleases: 10
createdAt: "2026-11-10T21:32:34Z"
lastCommitAt: "2026-12-01T12:00:53Z"
lastReleaseAt: "2026-11-15T01:14:27Z"
status: "newborn"
tags: ["hidden_gem", "funded", "release_machine"]
healthScore: 100
undervaluedScore: 74
maintainers: ["Gabrielfch", "claude", "Lucrilhas"]
openGraphImageUrl: "https://opengraph.githubassets.com/558f7b6b1b85eaac98f87608ca07cbb9e35823e2488cd04949ebd0d31949095f/Gabrielfch/taskbar-battery-widget"
fundingLinks: ["CUSTOM:https://paypal.me/GabrielFChiarello"]
discussionCount: 1
---

# Taskbar Battery Widget

A Windows 11 taskbar widget that shows the battery level of your wireless devices, right next to the
notification area. Spec in `docs/spec.md`.

**[Download the latest release](https://github.com/Gabrielfch/taskbar-battery-widget/releases/latest)**

⭐ **If you like the project, please [give it a star](https://github.com/Gabrielfch/taskbar-battery-widget)**: it helps other people find it and keeps it growing.

## Download & install
Get one of these from the [Releases page](https://github.com/Gabrielfch/taskbar-battery-widget/releases/latest):
- `TaskbarBatteryWidget-Setup-x.y.z.exe`: per-user installer (no admin rights), optional start with Windows.
- `TaskbarBatteryWidget-portable-x.y.z.exe`: single file, no installation; just run it.

The builds are unsigned, so Windows SmartScreen may warn. Choose **More info -> Run anyway**.

Verify the download against `SHA256SUMS.txt` from the same release:
```powershell
Get-FileHash .\TaskbarBatteryWidget-Setup-x.y.z.exe -Algorithm SHA256
```
The hash printed must match the line for that file in `SHA256SUMS.txt`.
