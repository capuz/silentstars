---
repo: "yangyongyongyong/GeelyPassiveKey"
name: "GeelyPassiveKey"
description: "Reverse-engineering knowledge base for Geely Galaxy & vivo Wallet Bluetooth car keys + \"Galaxy Passive Key\" Android app (unlocks when you approach with the screen off / locks when you leave)"
originalDescription: "吉利银河 & vivo 钱包蓝牙车钥匙逆向工程知识库 + 「银河无感钥匙」Android App（息屏靠近解锁 / 离开上锁）"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/yangyongyongyong/GeelyPassiveKey"
language: "Java"
languages: ["Java"]
languagePcts: [96]
topics: ["android", "ble", "car-key", "geely", "reverse-engineering", "passive-key"]
stars: 26
forks: 8
openIssues: 1
closedIssues: 1
watchers: 0
contributors: 3
recentReleases: 10
createdAt: "2026-11-06T13:41:44Z"
lastCommitAt: "2026-11-28T12:07:13Z"
lastReleaseAt: "2026-11-23T12:23:32Z"
status: "thriving"
tags: ["release_machine"]
healthScore: 79
undervaluedScore: 39
maintainers: ["yyyy9527", "yangyongyongyong"]
openGraphImageUrl: "https://opengraph.githubassets.com/a28dfbdf1fd87b9027a61d658c815f7871390165b9cd033c1a7c12c615746577/yangyongyongyong/GeelyPassiveKey"
---

Reworks Geely Galaxy's 'approach to unlock / move away to lock' feature: **the phone itself decides whether you are approaching or leaving, then connects the Galaxy App's Bluetooth key for you and unlocks the car.**

The 'passive entry' switch in the car's infotainment system can stay off. This App does not depend on it.

[⬇️ Download APK](https://github.com/yangyongyongyong/GeelyPassiveKey/releases/latest) · [v4.0 Design Notes](https://github.com/yangyongyongyong/GeelyPassiveKey/blob/HEAD/docs/36_minimal_generic_passive_key.md) · [Reverse-Engineering Knowledge Base](https://github.com/yangyongyongyong/GeelyPassiveKey/blob/HEAD/docs/)

> At a glance: scan for this car → connection trigger → Galaxy authentication → approach unlock → confirm departure and lock. The connection trigger threshold is not the same as the approach unlock threshold.
