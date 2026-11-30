---
repo: "Blank2007/cuktech-ultra-tray"
name: "cuktech-ultra-tray"
description: "A tiny Windows tool that lives in the system tray. It connects to the Cuktech No. 10 Ultra charger directly over Bluetooth and shows the total output of all four ports on the taskbar. Clicking the tray icon opens voltage, current, and power for each of the four ports, plus the charging mode, and lets you cut power directly. It is a single-file NativeAOT build, 10 MB, and needs no runtime on the target machine. All code was written by AI."
originalDescription: "一个小到常驻托盘的 Windows 工具：蓝牙直连酷态科 10 号 Ultra 充电器，任务栏上直接显示四口总功率，点开看四路电压/电流/功率和充电模式，还能直接断电。单文件 NativeAOT，10 MB，目标机不用装运行时。全部代码由 AI 编写。"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/Blank2007/cuktech-ultra-tray"
language: "C#"
languages: ["C#", "Swift"]
languagePcts: [63, 27]
topics: ["ai-generated", "ble", "bluetooth", "charger", "cuktech", "dotnet", "mi-home", "miot", "power-monitoring", "system-tray"]
stars: 25
forks: 4
openIssues: 1
closedIssues: 3
watchers: 1
contributors: 3
recentReleases: 10
createdAt: "2026-11-18T04:06:32Z"
lastCommitAt: "2026-11-30T14:14:02Z"
lastReleaseAt: "2026-11-25T15:01:55Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 95
undervaluedScore: 47
maintainers: ["Blank2007", "editwe", "a1287448852"]
openGraphImageUrl: "https://opengraph.githubassets.com/d2475ac57a3a1c5ec67aad75f42d50c785b555a8513d7513aa7c38e00e6f3eed/Blank2007/cuktech-ultra-tray"
---

# Cuktech No. 10 Ultra Tray Power Meter: Read Total Power Right on the Taskbar

A small program with only a tray icon. **The little block of numbers on the taskbar is the power meter**, showing live total output from all four ports.
Open the tray panel for a one-screen view of voltage, current, and power for each of the four ports, and cut power directly from there if you want.

* Connects **directly to the charger over Bluetooth BLE** and implements Xiaomi MIoT encrypted authentication itself. No gateway is needed, the Mijia App does not need to run in the background, and it does not go online once connected.
* **Just one exe** (10.7 MB, no .NET install needed on the target machine). Copy it anywhere and double-click for a portable version, or click "Install to this machine" and it installs itself.
* After installation, **upgrades don't require downloading a new installer**. Right-click "Check for updates" and it downloads the update itself, verifies the SHA256, replaces the running copy of itself, and comes back up after a few seconds.
