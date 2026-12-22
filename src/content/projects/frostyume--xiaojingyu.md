---
repo: "Frostyume/xiaojingyu"
name: "xiaojingyu"
description: "Local-first, security-controlled dual-platform Personal Agent: DSH desktop workbench + QQ long-term companion AI + mobile PWA and governance sovereignty foundation (all running on local SQLite) | Online feature manual linked from the homepage"
originalDescription: "本地优先、可控安全的双端 Personal Agent：DSH 桌面工作台 + QQ 长期陪伴 AI + 手机 PWA 与治理主权底座（全部运行于本机 SQLite）｜在线功能手册见主页链接"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/Frostyume/xiaojingyu"
homepage: "https://frostyume.github.io/xiaojingyu/"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [95]
topics: ["agent", "deepseek-harness", "dsh", "mcp", "nodejs", "onebot", "qq-bot", "snowluma", "ai-companion", "deepseek"]
stars: 37
forks: 3
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 2
recentReleases: 10
createdAt: "2026-10-30T05:08:02Z"
lastCommitAt: "2026-12-22T12:55:05Z"
lastReleaseAt: "2026-11-10T06:17:09Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 88
undervaluedScore: 43
maintainers: ["Frostyume"]
openGraphImageUrl: "https://opengraph.githubassets.com/c2d908cd1e4e812472053d03cc57c7279e5aaba7664a4bfd6fde9d4f22f939f9/Frostyume/xiaojingyu"
---

---

> **v2.3.0** now provides an **All-in-One desktop app**: double-click to launch, and the same application hosts the complete `qq-bridge` engine (SQLite + 13-view running center + life steward), starts and stops the **SnowLuma QQ gateway** with one click, and lets you configure **DeepSeek / OpenAI / local Ollama** directly inside the app. API keys are stored only in the `0600` local key store `state/provider-secrets.json` and hot-reloaded, never in `config.json`. The same UI source (`client.js`) drives the **standalone Web workbench (`npm run standalone` → `/app`)**, the **Tauri 2.0 native desktop shell (`apps/desktop-tauri/`)**, the **DSH desktop plugin (`whale-workspace`)**, the **QQ long-term companion AI**, and the **lightweight mobile PWA companion shell (`/mobile`)**. External writes, the Feishu channel, and personal knowledge base search are all disabled by default (`enabled: false`).
