---
repo: "xishanp/Linuxhub"
name: "Linuxhub"
description: "Near-native performance without root: an ARM64 Android phone runs an Ubuntu 24.04 + GNOME 46 desktop directly. Android native apps can enter GNOME as standalone windows, with audio and clipboard working normally. Real glibc userspace; apt, compilation, and VS Code / Claude Code all work. Adreno / Mali rendering is local and native, not a virtual machine or streaming. Limitations such as 4K hardware decoding, browser DRM/GPU, and the Chromium sandbox are common ceilings of the Android non-root platform, not unique to this project."
originalDescription: "无 root，也能接近原生性能开销：ARM64 Android 手机直接运行 Ubuntu 24.04 + GNOME 46 桌面。Android 原生应用可作为独立窗口进入 GNOME，音频与剪贴板正常可用。真 glibc 用户态，apt、编译、VS Code / Claude Code 可用；Adreno / Mali 本地原生渲染，不是虚拟机或串流。4K 硬解、浏览器 DRM/GPU、Chromium 沙箱等限制是 Android 无 root 平台的共同上限，不是本项目独有。"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/xishanp/Linuxhub"
language: "C"
languages: ["C"]
languagePcts: [73]
topics: ["android", "arm64", "linux-desktop", "ubuntu", "gnome", "gpu", "linuxhub", "mesa", "remote-desktop", "linux"]
stars: 109
forks: 12
openIssues: 14
closedIssues: 4
watchers: 1
contributors: 1
recentReleases: 5
createdAt: "2026-07-30T06:51:45Z"
lastCommitAt: "2026-12-15T09:55:42Z"
lastReleaseAt: "2026-12-13T14:06:39Z"
status: "thriving"
tags: ["solo_builder", "release_machine", "under_pressure"]
healthScore: 64
undervaluedScore: 30
maintainers: ["xishanp"]
openGraphImageUrl: "https://opengraph.githubassets.com/3a161d7b2553670f762ba596355265502b28c3dcc777685e4e0923b642b3c6f2/xishanp/Linuxhub"
discussionCount: 0
---

Genuine glibc userspace · Official GNOME 46 · Native rendering on the phone, no streaming · Adreno / Mali GPU<br>
  Standalone windows for Android native apps (general capability) · Audio and clipboard work normally<br>
  Deep adaptation for Dimensity Mali GPUs, with the broadest coverage online: built-in universal PanVK, driver covers Mali arch v6–v14; Mali-G77, G610, G615, G720, G925 (v9–v13) confirmed on real devices to enter the GNOME desktop normally.

  Ubuntu 24.04.4 · GNOME 46 · Husk 0.0.41 · HuskWD · Adreno / Mali · Android native app windows · USB / LAN remote desktop

## Two product lines

One runtime (Husk 0.0.41 + HuskWD 0.1.9), with two desktop product lines released in parallel. **GNOME is the main line**; new features land there first, and the KDE version lags one release behind.

| Product line | Desktop | Version | Status |
| --- | --- | --- | --- |
| LinuxHub 2.0 · Myth-Hades | Ubuntu 24.04.4 + GNOME 46 | versionCode `203` | **This repository's current release** |
| LinuxHub 2.0 · KDE | Ubuntu 26.04 + KDE Plasma (KWin 6.6's Anland backend, consuming HuskWD's dmabuf directly, not via DRM) | Version name and versionCode TBD | Gray-scale testing |
