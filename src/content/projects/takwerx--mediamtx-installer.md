---
repo: "takwerx/mediamtx-installer"
name: "mediamtx-installer"
description: "MediaMTX video streaming platform with web-based configuration editor — RTSP/RTMP/HLS/SRT support for ISR drones, cameras, and tactical video feeds"
readmeQualityOk: true
url: "https://github.com/takwerx/mediamtx-installer"
language: "Python"
languages: ["Python"]
languagePcts: [94]
stars: 26
forks: 6
openIssues: 2
closedIssues: 4
watchers: 1
contributors: 5
recentReleases: 0
createdAt: "2026-01-26T20:41:36Z"
lastCommitAt: "2026-12-28T14:30:41Z"
lastReleaseAt: "2026-02-14T07:23:05Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 87
undervaluedScore: 43
maintainers: ["takwerx"]
openGraphImageUrl: "https://opengraph.githubassets.com/34143622e8eabf4e50a30bc86d17707712c6d773170cab04be8ff3d31d079c6c/takwerx/mediamtx-installer"
---

# MediaMTX Streaming Server Installer

**Production-ready MediaMTX streaming server deployment with HTTPS, RTSPS encryption, and web-based configuration editor. Now with native MPEG-TS demuxing — no FFmpeg required for HLS from ATAK/TAKICU/UAS feeds.**

Automated installation, SSL configuration, and streaming management for emergency services and live video operations. Created and maintained by [The TAK Syndicate](https://www.thetaksyndicate.org).

---

## 🚀 Quick Start

**Three scripts to deploy a complete streaming server:**

```bash
# 1. Download scripts
git clone https://github.com/takwerx/mediamtx-installer.git
cd mediamtx-installer
chmod +x ubuntu-22.04/*.sh config-editor/*.sh

# 2. Install MediaMTX
sudo ./ubuntu-22.04/Ubuntu_22.04_MediaMTX_install.sh

# 3. Install Web Configuration Editor
sudo ./config-editor/Install_MediaMTX_Config_Editor.sh

# 4. (Optional) Add HTTPS and RTSPS certificates
sudo ./ubuntu-22.04/Ubuntu_22.04_Install_MediaMTX_Caddy.sh
```

**That's it!** MediaMTX is streaming at `rtsp://YOUR-IP:8554`
