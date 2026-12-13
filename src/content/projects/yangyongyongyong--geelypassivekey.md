---
repo: "yangyongyongyong/GeelyPassiveKey"
name: "GeelyPassiveKey"
description: "Reverse-engineering knowledge base for Geely Galaxy & vivo Wallet Bluetooth car keys + 'Galaxy Passive Key' Android App (unlocks when you approach with the screen off, locks when you leave)"
originalDescription: "吉利银河 & vivo 钱包蓝牙车钥匙逆向工程知识库 + 「银河无感钥匙」Android App（息屏靠近解锁 / 离开上锁）"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/yangyongyongyong/GeelyPassiveKey"
language: "Java"
languages: ["Java"]
languagePcts: [96]
topics: ["android", "ble", "car-key", "geely", "reverse-engineering", "passive-key"]
stars: 39
forks: 13
openIssues: 1
closedIssues: 2
watchers: 0
contributors: 3
recentReleases: 10
createdAt: "2026-11-06T13:41:44Z"
lastCommitAt: "2026-12-13T18:14:46Z"
lastReleaseAt: "2026-11-23T12:23:32Z"
status: "thriving"
tags: ["solo_builder", "release_machine"]
healthScore: 82
undervaluedScore: 44
maintainers: ["yyyy9527", "yangyongyongyong"]
openGraphImageUrl: "https://opengraph.githubassets.com/04b1a20292577ed1b30d28aaca6807537db61113ac6dae3aba4ab56f60b88233/yangyongyongyong/GeelyPassiveKey"
---

# 银河无感钥匙 · GeelyPassiveKey

Rebuilds Geely Galaxy's 'unlock on approach / lock on leaving' feature: **the phone itself decides whether you are approaching or leaving, then connects the Galaxy App's Bluetooth key for you and unlocks the car.**

The 'passive entry' switch in the car's infotainment system can stay off; this App does not depend on it.

[⬇️ Download APK](https://github.com/yangyongyongyong/GeelyPassiveKey/releases/latest) · [v4.0 design notes](https://github.com/yangyongyongyong/GeelyPassiveKey/blob/HEAD/docs/36_minimal_generic_passive_key.md) · [Reverse-engineering knowledge base](https://github.com/yangyongyongyong/GeelyPassiveKey/blob/HEAD/docs/)

> At a glance: scan for this car → connection trigger → Galaxy authentication → approach unlock → confirm lock on leaving. The connection-trigger threshold is not the same as the approach-unlock threshold.
