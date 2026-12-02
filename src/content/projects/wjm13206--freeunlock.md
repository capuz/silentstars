---
repo: "wjm13206/FreeUnlock"
name: "FreeUnlock"
description: "Disable Android's restriction that requires unlocking the screen with a password every 72 hours"
originalDescription: "禁用Android每72小时必须使用密码解锁屏幕的限制"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/wjm13206/FreeUnlock"
language: "Kotlin"
languages: ["Kotlin"]
languagePcts: [100]
stars: 20
forks: 2
openIssues: 0
closedIssues: 2
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-06-19T16:49:35Z"
lastCommitAt: "2026-12-01T23:51:54Z"
lastReleaseAt: "2026-08-24T16:08:42Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 90
undervaluedScore: 26
maintainers: ["wjm13206", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/05b514e7d8c48899065fa068ea84091266a95502eb3dd994c2427ee883b437e3/wjm13206/FreeUnlock"
---

## 功能
Disable the Android restriction that requires unlocking the screen with a password every 72 hours.

## 使用方式
1. Install a framework that supports the Modern Xposed API (such as Lsposed)
2. Download the latest Release APK from [Github Release](https://github.com/wjm13206/FreeUnlock/releases/latest)
3. Install the APK
4. Open the Xposed manager, enable the module, and **check the System Framework (package name android) as the scope**
5. Restart the device
6. Done

After restarting, the first time you unlock the device with a password, you can see a log entry output by the module in the Lsposed manager's logs.

## 支持的 Android 版本
Unclear, please test on your own device (maybe all Android versions that enforce the every-72-hours password unlock requirement are supported?)
Devices confirmed to work:
- moto edge 30 neo (Lineageos | Android 17 | self-modified 7.2 kernel)
- Realme Neo 7 Turbo (Coloros 17 | Android 17 | official system)
