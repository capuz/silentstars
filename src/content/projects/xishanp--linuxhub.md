---
repo: "xishanp/Linuxhub"
name: "Linuxhub"
description: "Run an Ubuntu 24.04 GNOME 46 Linux desktop on rootless Android phones without root. Uses Android with Husk's native glibc, non-PRoot and non-VM, near-native performance. HuskWD sends Wayland to SurfaceFlinger (no X11/VNC). Shizuku native app windows, multi-window; hardware bridge for camera, microphone, sensors, and location; USB/LAN H.264 WebCodecs remote desktop. Dimensity GPU acceleration: MediaTek GPU acceleration, Mali PanVK v6–v14 (v9–v13 verified on real devices), Qualcomm Adreno Turnip."
originalDescription: "无root/rootless 安卓手机运行 Ubuntu 24.04 GNOME 46 Linux 桌面：Android，Husk 原生 glibc、非 PRoot/VM、near-native；HuskWD Wayland→SurfaceFlinger（no X11/VNC）。Shizuku native app windows/应用窗口、multi-window；hardware bridge/硬件桥/相机麦克风传感器定位；USB/LAN H.264 WebCodecs remote desktop/远程桌面。天玑 GPU 加速 MediaTek GPU acceleration Mali PanVK v6–v14（v9–v13实机），高通 Qualcomm Adreno Turnip。"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/xishanp/Linuxhub"
language: "C"
languages: ["C"]
languagePcts: [72]
topics: ["ubuntu", "gnome", "remote-desktop", "mediatek", "qualcomm", "vulkan", "wayland", "husk", "huskwd", "android-linux"]
stars: 117
forks: 12
openIssues: 15
closedIssues: 4
watchers: 1
contributors: 1
recentReleases: 5
createdAt: "2026-07-30T06:51:45Z"
lastCommitAt: "2026-12-18T15:08:03Z"
lastReleaseAt: "2026-12-13T14:06:39Z"
status: "thriving"
tags: ["solo_builder", "release_machine", "under_pressure"]
healthScore: 64
undervaluedScore: 29
maintainers: ["xishanp"]
openGraphImageUrl: "https://opengraph.githubassets.com/e90f57774e45d7e85f784542a8120ae7e00bcbc79b822c59ae1b71547f48d231/xishanp/Linuxhub"
discussionCount: 0
---

Native glibc userland (native glibc on Android) · on-device native rendering · runs Android apps in a GNOME window view (Shizuku)<br>
  Camera / microphone / sensor / location / battery hardware bridge · USB / LAN remote desktop<br>
  Deep Dimensity Mali GPU adaptation (widest coverage across the web): universal PanVK covers Mali arch v6–v14, with v9–v13 verified on real devices; also supports Qualcomm Adreno Turnip local GPU

## Two product lines

Both desktop product lines run on the same runtime (Husk 0.0.41 + HuskWD 0.1.9) and are released in parallel. **GNOME is the mainline**: new features land there first, and the KDE version lags one release behind.

| Product line | Desktop | Version | Status |
| --- | --- | --- | --- |
| LinuxHub 2.0 · Myth-Hades | Ubuntu 24.04.4 GNOME desktop (GNOME 46) | versionCode `203` | **Currently released version in this repository** |
| LinuxHub 2.0 · KDE | Ubuntu 26.04 + KDE Plasma (KWin 6.6's Anland backend, consumes HuskWD's dmabuf directly, bypassing DRM) | Version name and versionCode TBD | Gradual rollout testing |
