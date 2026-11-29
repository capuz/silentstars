---
repo: "hb268039591/qq-farm-bot-auto-refresh"
name: "qq-farm-bot-auto-refresh"
description: "QQ Farm merged edition: keeps upstream features, adds WeChat credential renewal, automatic Code refresh, and re-login after disconnection, and supports Docker / NAS deployment."
originalDescription: "QQ 农场合并版：保留上游功能，加入微信凭证续期、自动刷新 Code 与掉线重登，支持 Docker / NAS 部署。"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/hb268039591/qq-farm-bot-auto-refresh"
language: "TypeScript"
languages: ["TypeScript", "Vue"]
languagePcts: [49, 36]
stars: 20
forks: 3
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 20
recentReleases: 0
createdAt: "2026-11-03T04:38:58Z"
lastCommitAt: "2026-11-29T12:22:50Z"
status: "thriving"
tags: []
healthScore: 80
undervaluedScore: 39
maintainers: ["muyuewang", "ccpopy", "liyangpengs"]
openGraphImageUrl: "https://opengraph.githubassets.com/10b8907f5478838303ffe1917e9de27164346826487e190541e106e2f1af15f7/hb268039591/qq-farm-bot-auto-refresh"
---

# QQ Farm Bot · WeChat Auto-Refresh Merged Edition

**2026-11-29: Switched to the new upstream `muyuewang/qq-farm-bot-404`, merged at `162ef2d4`.** This repository continues to keep WeChat auto-refresh, re-login after disconnection, and the independent session host, while also integrating the new settings page, transaction logs, and the “Yam-for-Fortune” hot update. For details and fnOS NAS update steps, see [upstream update notes](https://github.com/hb268039591/qq-farm-bot-auto-refresh/blob/HEAD/上游更新-20261129.md). The older update records below are kept for historical reference.
Upstream is no longer maintained, so maintenance will be ad hoc. It currently supports the farm and the pasture. On 2026.11.27, the new event “Yam-for-Fortune” was added.
- By default, GitHub builds from source using `core/Dockerfile`. After downloading the repository, you can run `docker compose build` directly. The local ZIP defaults to `core/Dockerfile.nas` and precompiled frontend and backend, which reduces NAS build time.
- While running, WeChat accounts renew their credentials every 30 minutes and exchange the code every 60 minutes by default.
