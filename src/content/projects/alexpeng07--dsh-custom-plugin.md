---
repo: "AlexPeng07/dsh-custom-plugin"
name: "dsh-custom-plugin"
description: "dsh-custom-plugin is an enhancement plugin built for DeepSeek Harness (DSH). It provides background weather effects and glassmorphism, timeline tracks, project folders, a prompt library, conversation export, Mermaid chart rendering, quote replies, a balance query, and a daily token usage panel, among other convenience features."
originalDescription: "dsh-custom-plugin是一个为 DeepSeek Harness (DSH) 打造的增强插件。提供：背景天气特效/玻璃拟态、时间线轨道、项目文件夹、提示词库、对话导出、Mermaid 图表渲染、引用回复、余额查询与每日 Token 用量面板等多种便利功能"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/AlexPeng07/dsh-custom-plugin"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [90]
topics: ["cordis", "deepseek-harness", "dsh", "dsh-plugin"]
stars: 10
forks: 1
openIssues: 7
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-08-22T15:47:07Z"
lastCommitAt: "2026-12-20T08:41:06Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 58
undervaluedScore: 36
maintainers: ["AlexPeng07", "traeagent"]
openGraphImageUrl: "https://opengraph.githubassets.com/0a3945a3f43b506cceba9c3df7288f4ed5db2296c4a2d090e333992cc5eb8cd4/AlexPeng07/dsh-custom-plugin"
---

# dsh-custom-plugin

English | [中文](https://github.com/AlexPeng07/dsh-custom-plugin/blob/HEAD/README.zh.md)

Custom convenience suite for the DeepSeek Harness (DSH) Web GUI: personalization, weather FX, background motion, advanced material, project folders, enhanced prompts, conversation export/search, Mermaid rendering, 7/30/90-day usage analytics, budget and key-free local backups, plus a Ctrl/Cmd+K command palette.

The plugin is dual-face: the host half (`src/`) owns the state document, registers the `/api/custom-plugin` routes and the `custom_plugin_status` agent tool; the browser half (`src/client/`) injects its UI through eight injections into seven official slots and talks to the host over same-origin fetch. Mounted through the official profile mechanism — no DSH source changes.

## Selected screenshots

Weather FX is shown in dark mode. Usage history, backup-import previews, session search, and the command palette are dynamic views of the same panel; open them inside DSH to inspect the live UI — no additional fixed screenshots are included.
