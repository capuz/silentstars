---
repo: "justin0406/raccoon2api-hub"
name: "raccoon2api-hub"
description: "SenseTime Raccoon (Xiaohuanxiong) → OpenAI/Anthropic-compatible gateway: single process, pure standard library, account pool, Anthropic translation layer, image generation/editing, one-command Docker deployment"
originalDescription: "商汤小浣熊（Raccoon）→ OpenAI/Anthropic 兼容网关：单进程纯标准库、账号池、Anthropic 翻译层、生图/改图、Docker 一键部署"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/justin0406/raccoon2api-hub"
language: "Python"
languages: ["Python"]
languagePcts: [91]
stars: 8
forks: 0
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 1
recentReleases: 0
createdAt: "2026-12-10T12:51:39Z"
lastCommitAt: "2026-12-28T14:30:37Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 90
undervaluedScore: 43
maintainers: ["justin0406"]
openGraphImageUrl: "https://opengraph.githubassets.com/5ffb3da48fc4926743ba04a287862d8d2769ad608116606fcef92bf9d51fc118/justin0406/raccoon2api-hub"
---

# raccoon2api-hub

SenseTime Raccoon (Raccoon / 办公小浣熊) → **OpenAI + Anthropic compatible gateway**. Single process, multi-threaded, **depends only on the Python 3.9+ standard library**, zero third-party packages.

Extracted independently from the `wb_raccoon.py` in [niyouqianma/workbuddy2api-hub](https://github.com/niyouqianma/workbuddy2api-hub), and incorporates practices repeatedly validated across 27 similar Raccoon reverse-proxy projects on GitHub (see "Sources" at the end).

---

## Quick Start

```bash
python3 raccoon2api.py --admin-password 你的管理口令 --api-key sk-你的key
# Panel: http://127.0.0.1:8788/
```

Visible on LAN: `python3 raccoon2api.py --lan --admin-password ... --api-key ...`

Docker:

```bash
RACCOON_ADMIN_PASSWORD=你的管理口令 RACCOON_API_KEY=sk-xxx docker compose up -d
# Data is stored in ./data
```

First use: open the panel → "Add" → choose a method to import an account → confirm "Enable" in "Settings".

---
