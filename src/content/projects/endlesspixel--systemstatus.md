---
repo: "EndlessPixel/SystemStatus"
name: "SystemStatus"
description: "Lightweight system hardware monitoring tool | Real-time monitoring of CPU/memory/disk/GPU (Intel integrated graphics + NVIDIA discrete graphics) | FastAPI + ECharts | Cached instant startup | Cross-platform"
originalDescription: "轻量级系统硬件监控工具 | 实时监控CPU/内存/硬盘/显卡（Intel核显+NVIDIA独显）| FastAPI + ECharts | 缓存秒开 | 跨平台"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/EndlessPixel/SystemStatus"
language: "JavaScript"
languages: ["JavaScript", "Python"]
languagePcts: [55, 37]
topics: ["cpu-monitor", "echarts", "fastapi", "hardware-monitor", "linux", "memory-monitor", "python3", "system-monitor", "windows", "endlesspixel-studio"]
stars: 5
forks: 1
openIssues: 0
closedIssues: 1
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-01-10T00:17:44Z"
lastCommitAt: "2026-12-05T12:28:39Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 95
undervaluedScore: 59
maintainers: ["EndlessPixel", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/05ea9f66908b71d4740900f9d74ca4ccae108679a9e2f9cbd3b4e7f97177483b/EndlessPixel/SystemStatus"
---

# SystemStatus

---

## 🤔 What is it? Who is it for?

**SystemStatus** is a lightweight system monitoring tool based on **FastAPI + ECharts**, designed for the following scenarios:

| Good fit if you... | ❌ Not a good fit if you... |
|---|---|
| Have a remote Windows / Linux server and don't want to install RDP / VNC | Need Kubernetes / cluster-level monitoring (use Prometheus) |
| Use Docker / NAS (Synology / Unraid / TrueNAS) and want to run monitoring with one command | Need extreme performance or single-binary deployment (use btop / htop) |
| Want to check server status anytime from a phone browser | Only use it locally and already have Task Manager / Activity Monitor |
| Need Intel integrated GPU usage monitoring (exclusive support) | |
| Want the UI and docs fully in Chinese, ready to use out of the box | |

> 💡 **One-line positioning:** A Docker-based system monitoring dashboard designed for "non-ops personnel" that starts with a single command.

---

## 🐳 One-Click Docker Deployment (Recommended)

### Quick Start

```bash
docker pull systemmini/systemstatus

docker run -d \
  --name systemstatus \
  -p 8001:8001 \
  --privileged \
  systemmini/systemstatus
```
