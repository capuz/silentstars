---
repo: "cc2025cheng/Stop-Manually-Refreshing-AutoDL-GPU"
name: "Stop-Manually-Refreshing-AutoDL-GPU"
description: "AutoDL GPU monitoring and auto power-on: stop manually refreshing to grab GPUs! Set the model (4090, 5090, etc. all work), region, and image and authorize. As soon as an idle card appears, an instance is created and started automatically. Can also clone to a same-region instance to swap cards. Runs locally, free and open source, unofficial tool. AutoDL GPU monitor: auto-create and start an instance when a GPU frees up."
originalDescription: "AutoDL GPU 监控与自动开机：别再手动刷新抢卡了！设好型号（4090、5090 等都可以）、地区和镜像并授权，空卡一出现就自动创建并开机，也能同地区克隆换卡。本地运行，免费开源，非官方工具。AutoDL GPU monitor: auto-create and start an instance when a GPU frees up."
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/cc2025cheng/Stop-Manually-Refreshing-AutoDL-GPU"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [91]
topics: ["autodl", "cuda", "deepseek", "gpu", "gpu-monitoring", "llm", "playwright", "pytorch", "gpu-monitor", "rtx-4090"]
stars: 45
forks: 2
openIssues: 1
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 6
createdAt: "2026-10-30T17:31:34Z"
lastCommitAt: "2026-11-30T12:35:20Z"
lastReleaseAt: "2026-11-30T12:39:00Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 65
undervaluedScore: 13
maintainers: ["cc2025cheng"]
openGraphImageUrl: "https://opengraph.githubassets.com/f68ae30ef8f1652c1c43b3f4d5e19e94195272fe66fef2a089679a86e909d139/cc2025cheng/Stop-Manually-Refreshing-AutoDL-GPU"
---

Monitors AutoDL from your own computer. Set the GPU model, card count, and region. When matching resources appear, you can receive alerts only, or automatically create an instance or clone one in the same region and start it.

## ✨ What it can do

- **New instance**. Continuously monitors inventory based on the model, card count, region, and image you choose. One task can wait for several candidate models at once, and supports V100, A800, and Moore Threads zones. Images can be official, your own, or community images.
- **Same-region clone**. Copies the system disk from a powered-off source instance to a free GPU in the same region. You can switch models, and optionally copy the data disk too. The source instance is always read-only.
- **AI GPU selection (optional)**. Choose a project folder or enter your requirements, and get suggestions using your own DeepSeek Key. The program verifies the model, VRAM, and version requirements. After you confirm, the suggestion can be filled into the task draft.
- **AI customer support (optional)**. Searches project documentation by error code and question, and DeepSeek answers with guide links. You can attach error screenshots.
