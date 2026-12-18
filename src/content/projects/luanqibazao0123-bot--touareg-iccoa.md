---
repo: "luanqibazao0123-bot/touareg-iccoa"
name: "touareg-iccoa"
description: "Native wired ICCOA CarLink for VW Touareg CR7 (MH2p / QNX 6.6) - C11 Tegra K1 HW decode, 4-bus audio & Java 1.4 OSGi bridge"
originalDescription: "Native wired ICCOA CarLink for VW Touareg CR7 (MH2p / QNX 6.6) - C11 Tegra K1 HW decode, 4-bus audio & Java 1.4 OSGi bridge"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/luanqibazao0123-bot/touareg-iccoa"
language: "C"
languages: ["C"]
languagePcts: [88]
topics: ["automotive", "carlink", "iccoa", "mh2p", "qnx", "usb-aoa", "vw-touareg"]
stars: 5
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 3
createdAt: "2026-12-11T14:02:30Z"
lastCommitAt: "2026-12-18T09:53:36Z"
lastReleaseAt: "2026-12-18T09:59:09Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 79
undervaluedScore: 32
maintainers: ["luanqibazao0123-bot"]
openGraphImageUrl: "https://opengraph.githubassets.com/6e0128c4f6d9ca039e457e784329cea2717d52442cb2e92a55617c8fabca59f0/luanqibazao0123-bot/touareg-iccoa"
---

# Touareg ICCOA CarLink

**Native wired + wireless dual-mode ICCOA CarLink solution for the factory head unit of the Volkswagen Touareg CR7 (MH2p / QNX 6.6)**. No external CarLink/CarPlay adapter box is needed. Android phones that support the ICCOA CarLink protocol connect through the head unit's factory USB port (wired USB AOA direct connection), or wirelessly via a **Realtek RTL8761B Bluetooth dongle for BLE handshake + the head unit's 5GHz Wi-Fi** for screen projection. On the 15-inch factory center screen it delivers **60fps/30fps hardware-decoded projection, multi-touch, steering-wheel button linkage, 48kHz stereo audio and full-duplex calling**, while fully preserving factory Apple CarPlay.

> **Standalone clean edition**: this project contains only the **ICCOA CarLink native daemon (`touareg_iccoacd`) and the OSGi bridge plugin (`VWICCOABridge.jar`)**. It includes a built-in local DSI audio focus service (`127.0.0.1:6035`), works out of the box, and does not depend on any third-party head unit extension plugins.

---
