---
repo: "Frank-Coding97/uvp-gb28181-sim"
name: "uvp-gb28181-sim"
description: "Open-source GB28181 mobile device simulator supporting GB/T 28181-2016/2022. Built with Kotlin Multiplatform and Compose Multiplatform, it uses a phone to simulate a GB-standard camera for registration, live streaming, playback, PTZ control, alarms, and SIP log integration testing. An Android APK is available for download. iOS currently provides source code build only. Licensed under MIT."
originalDescription: "开源 GB28181 手机模拟器，支持 GB/T 28181-2016/2022。基于 Kotlin Multiplatform 和 Compose Multiplatform，用手机模拟国标摄像机完成注册、点播、回放、云台控制、报警与 SIP 日志联调。Android APK 可下载，iOS 当前提供源码编译，MIT 许可证。"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/Frank-Coding97/uvp-gb28181-sim"
homepage: "https://uvplatform.com/"
language: "Kotlin"
languages: ["Kotlin"]
languagePcts: [98]
topics: ["android", "compose-multiplatform", "gb28181", "gbt28181", "ios", "ip-camera", "kotlin-multiplatform", "simulator", "sip", "video-surveillance"]
stars: 15
forks: 6
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 3
recentReleases: 6
createdAt: "2026-06-11T02:22:25Z"
lastCommitAt: "2026-12-04T04:40:32Z"
lastReleaseAt: "2026-11-03T13:50:55Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 87
undervaluedScore: 56
maintainers: ["MengFanLu1"]
openGraphImageUrl: "https://opengraph.githubassets.com/526c6932420f3432c2555beedfaf6106f4425cc00fcc42f279fd38c84a1b38eb/Frank-Coding97/uvp-gb28181-sim"
---

# UVP GB28181 Sim

**Mobile GB-standard device simulator · Turn your phone into a GB/T 28181 camera (-2022 / -2016 dual versions)**

  &nbsp;·&nbsp;
  &nbsp;·&nbsp;
  &nbsp;·&nbsp;

---

**UVP GB28181 Sim turns Android / iOS phones into a full-featured camera that supports the GB 28181 protocol** (GB/T 28181-2022 / -2016 dual versions). It can register directly with any GB-standard upper-level platform for integration testing, without buying a real camera. The protocol stack is written from scratch in pure Kotlin (full SIP / PS / RTP / MANSCDP suite, with about 1,900+ unit tests), and it streams from the phone's real camera instead of a test pattern.

> Early in a project, when you don't yet have a camera on hand, integration work is nearly impossible to move forward. This simulator was built to solve that pain point: the phone is the device, with zero hardware dependency.

## Quick start (picture in 3 steps)

**Step 1 — Install the app**
