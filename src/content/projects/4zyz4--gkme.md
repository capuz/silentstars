---
repo: "4zyz4/GKME"
name: "GKME"
description: "Turn your Android phone into a virtual gamepad — or a virtual keyboard and mouse! Supports WiFi LAN, direct USB, and direct Bluetooth connections.把你的 Android 手机模拟为虚拟手柄！也可以是虚拟键盘、鼠标！支持 WiFi 局域网、USB 直连与蓝牙直连。"
readmeQualityOk: true
url: "https://github.com/4zyz4/GKME"
homepage: "https://gkme.databk.top"
language: "Kotlin"
languages: ["Kotlin", "C"]
languagePcts: [44, 35]
topics: ["android", "android-app", "bluetooth", "gamepad", "hid", "adb", "bluetooth-hid", "dualsense", "gamepad-emulator", "haptics"]
stars: 68
forks: 3
openIssues: 2
closedIssues: 1
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-06-14T01:22:41Z"
lastCommitAt: "2026-11-28T12:06:23Z"
lastReleaseAt: "2026-07-26T04:43:03Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 86
undervaluedScore: 30
maintainers: ["4zyz4"]
openGraphImageUrl: "https://opengraph.githubassets.com/5385f7ea7079708448cf9d02719e289e12034d11a8c4fb5ca077acfefcd89cbd/4zyz4/GKME"
discussionCount: 0
---

also. <strong>G</strong>eneral <strong>K</strong>ey <strong>M</strong>apping <strong>E</strong>ngine

Turn your Android phone into a virtual gamepad — or a virtual keyboard and mouse! Supports WiFi LAN, direct USB, and direct Bluetooth connections.

- 💬 QQ group: **639317971**
- 🌐 Official website: [gkme.databk.top](https://gkme.databk.top)
- 📖 Internal developer architecture docs are in [`docs/`](https://github.com/4zyz4/GKME/blob/HEAD/docs/README.md) (protocol, transport, input, UI, haptics, controlled side, native, etc.)

## Table of Contents

- [Core Concepts](#core-concepts)
- [Features](#features)
- [Quick Start](#quick-start)
- [Download & Build](#download--build)
- [System Requirements](#system-requirements)
- [License](#license)
- [Acknowledgements](#acknowledgements)

---

## Core Concepts

GKME organizes its functionality along two dimensions: the **connection method** determines how input reaches the target device, and the **working mode** determines the role the phone plays in the link.
