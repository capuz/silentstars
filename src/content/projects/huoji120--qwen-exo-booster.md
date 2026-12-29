---
repo: "huoji120/QWEN-EXO-booster"
name: "QWEN-EXO-booster"
description: "QWEN-BASE model-native memory and continuous learning system,base on SGLang"
originalDescription: "QWEN-BASE model-native memory and continuous learning system,base on SGLang"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/huoji120/QWEN-EXO-booster"
language: "Python"
languages: ["Python"]
languagePcts: [62]
topics: ["qwen", "qwen3", "sglang", "qwen3-8-27b"]
stars: 64
forks: 22
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 1719
recentReleases: 1
createdAt: "2026-08-10T10:06:43Z"
lastCommitAt: "2026-12-29T14:32:36Z"
lastReleaseAt: "2026-12-22T12:12:45Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 88
undervaluedScore: 35
maintainers: ["huoji120", "ProChanceB", "wl666-lay"]
openGraphImageUrl: "https://opengraph.githubassets.com/5cbc19302734ccce21151ddf6e407be7679ec90efab480cc5ecd361b97f93d94/huoji120/QWEN-EXO-booster"
---

| 版本 | 适合谁 | 启动后打开 |
| --- | --- | --- |
| [QWEN-EXO 服务器版](#server) | 团队部署、知识库、长期记忆、API 密钥管理与训练 | [管理控制台](http://127.0.0.1:30000/qwen-exo/) |
| [Local 个人版 · cyberduck-mini](#local) | 在个人电脑上运行 IQ3_S + LoRA，接入 Pi、OMP 或自己的应用 | [聊天](http://127.0.0.1:30000/) · [监控](http://127.0.0.1:30000/#monitor) |

Both editions run independently and both provide an OpenAI-compatible API. The default port for both is `30000`. If you start both on the same machine, add `--port 30001` to Local and point your clients to that port as well.

```bash
git clone https://github.com/huoji120/QWEN-EXO-booster.git
cd QWEN-EXO-booster
```

## QWEN-EXO Server Edition

The server edition provides a file knowledge base, on-demand retrieval, work and reflection memory, shared and private permissions, request tracing, and attention diagnostics. The console can manage models, sessions, API keys, and inference settings.

**Server edition base**: [NVIDIA Qwen3.8-Flash-Next NVFP4](https://huggingface.co/nvidia/Qwen3.8-Flash-Next-NVFP4). The server edition uses native LoRA; the `.qxl` files in the personal edition below only apply to the specified IQ3_S base.
