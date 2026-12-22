---
repo: "Kaiser-DMr/p4can-firmware-ban-reboot-fix"
name: "p4can-firmware-ban-reboot-fix"
description: "P4CAN Firmware · Ban Reboot Fix | Ban/TLSSC restore reboot fix for P4-CAN Universal 3.35.3 (CN/EN · REV1.X & REV3.X) + headlight & rear-fog strobe"
originalDescription: "P4CAN 固件 · 封禁重启修复 | Ban/TLSSC restore reboot fix for P4-CAN Universal 3.35.3 (CN/EN · REV1.X & REV3.X) + headlight & rear-fog strobe"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/Kaiser-DMr/p4can-firmware-ban-reboot-fix"
language: "C"
languages: ["C", "HTML"]
languagePcts: [46, 38]
topics: ["can-bus", "esp32-p4", "firmware", "strobe", "tesla", "p4can", "tlscc"]
stars: 26
forks: 5
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 8
createdAt: "2026-12-02T10:07:57Z"
lastCommitAt: "2026-12-22T12:45:37Z"
lastReleaseAt: "2026-12-07T08:17:39Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 77
undervaluedScore: 31
maintainers: ["Kaiser-DMr"]
openGraphImageUrl: "https://opengraph.githubassets.com/7329ff608f1a7b53eb12a1a5476508245e34c7ba0e8e7154fd18c26032a01213/Kaiser-DMr/p4can-firmware-ban-reboot-fix"
---

# P4CAN Firmware · Ban Reboot Fix

**Ban / TLSSC Restore Reboot Fix — P4-CAN Universal v3.35.3 firmware builds**

> After enabling "Ban Vehicle" or "Restore TLSSC", the head unit no longer reboots repeatedly, and you no longer need to manually restart it every time.
> Rebuilt from the P4-CAN Universal **v3.35.3** source code, with front and rear light strobe included (triggered with one tap in the App), and compatible with the **P4CAN Companion** App.

---

## Table of Contents

- [What is this](#这是什么)
- [Download](#下载)
- [Symptoms](#问题现象)
- [Root cause](#根因)
- [Fix contents](#修复内容)
- [Usage steps](#使用步骤)
- [Status interpretation](#状态判读)
- [Version comparison](#版本对照)
- [Flashing](#刷写)
- [Building from source](#从源码编译)
- [Repository structure](#仓库结构)
- [Known limitations](#已知限制)
- [English](#english)

---

## What is this

This repository does only one thing: **fix the issue where the head unit repeatedly reboots after enabling Ban / restoring TLSSC on P4-CAN firmware**. It also keeps the finished OTA packages, source code, and documentation together here, instead of mixing them into the App repository's Releases.
