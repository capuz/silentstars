---
repo: "xkeyC/pico-connect-linux"
name: "pico-connect-linux"
description: "Open-source PICO Connect (v20.6.7) for Linux — primarily built for PICO Space Pro (DP-VR Direct Mode, SteamVR, Hand/Face/Eye Tracking, Wayland PCH & Virtual Display)"
readmeQualityOk: true
url: "https://github.com/xkeyC/pico-connect-linux"
language: "Rust"
languages: ["Rust", "C++"]
languagePcts: [64, 35]
topics: ["eyetracking", "facetracking", "hand-tracking", "kde-plasma", "linux", "nixos", "nvenc", "openvr", "openxr", "pcvr"]
stars: 13
forks: 3
openIssues: 0
closedIssues: 3
watchers: 0
contributors: 3
recentReleases: 0
createdAt: "2026-12-04T07:54:24Z"
lastCommitAt: "2026-12-07T14:06:29Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 100
undervaluedScore: 50
maintainers: ["xkeyC", "stevessr"]
openGraphImageUrl: "https://opengraph.githubassets.com/6d7ec846378828884008ccc57dd2c330648f338042f5930e616105b62eeeb49b/xkeyC/pico-connect-linux"
---

# pico-connect-linux

**English** | [简体中文](https://github.com/xkeyC/pico-connect-linux/blob/HEAD/README_ZH.md)

pico-connect-linux is an open-source, unofficial Linux implementation of the PICO Connect PC application.
It is developed and tested primarily on **PICO Space Pro** and is compatible with other headsets that support PICO Connect.

- Desktop streaming with virtual displays and keyboard & mouse sharing (PCH)
- SteamVR streaming with controllers and hand tracking, with bare-hand gestures (left palm-up pinch opens the
  Dashboard, steady pinch clicks, fist as grip) and One Euro hand smoothing
- Face and eye tracking with built-in VRCFaceTracking output (for VRChat)
- **DP-VR**: uncompressed, low-latency video over DisplayPort (PICO Space Pro)
- Bilingual (English / Chinese) GUI and a command-line server

No PICO account sign-in is required; all communication stays on the local network.
