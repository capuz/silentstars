---
repo: "taokoplay/FishBone"
name: "FishBone"
description: "A multi-project desktop workbench designed for independent developers. Turn inspiration into requirements, schedule with Gantt charts, track bugs and Git commits, and generate changelogs by version. Supports content discovery, app bookmarks, asset management, Obsidian knowledge base, and global search, and can connect to AI assistants via MCP. Project data is stored locally, with support for macOS, Windows, and Linux. Source code is public, free for non-commercial use, and commercial use requires written authorization. Xiaohongshu: https://xhslink.com/o/2Ndj7ntL98l"
originalDescription: "为独立开发者设计的多项目桌面工作台。把灵感转成需求，用甘特图排期，跟踪 Bug 和 Git 提交，按版本生成更新日志。支持内容发现、应用收藏、素材管理、Obsidian 知识库和全局搜索，可通过 MCP 接入 AI 助手。项目数据保存在本地，支持 macOS、Windows 和 Linux。源码公开，非商业使用免费，商用需书面授权。小红书： https://xhslink.com/o/2Ndj7ntL98l"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/taokoplay/FishBone"
homepage: "https://t.me/fishboneapp"
language: "TypeScript"
languages: ["TypeScript", "JavaScript"]
languagePcts: [66, 22]
topics: ["desktop-app", "electron", "markdown", "obsidian", "project-management", "react", "sqlite", "typescript", "ai-agents", "knowledge-base"]
stars: 31
forks: 5
openIssues: 1
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 10
createdAt: "2026-11-27T00:21:48Z"
lastCommitAt: "2026-12-29T08:05:04Z"
lastReleaseAt: "2026-12-02T04:02:22Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 70
undervaluedScore: 39
maintainers: ["kuangtao22"]
openGraphImageUrl: "https://opengraph.githubassets.com/ae86598abd5c6264b4795f1aa9eb975cb19e9bd626ca0caf08544851734c9d2d/taokoplay/FishBone"
---

FishBone is a desktop workbench for **individual developers**. You can turn inspiration into requirements, track BUGs, view Git commits for each project, and then organize completed tasks into release notes. Project data is stored on your local machine, notes stay in your own Obsidian Vault, and you can also have an Agent help organize them through MCP.

## Features

- 🗂 **Multi-project workbench**: Projects are archived by category. Icon, description, and supported devices (iOS / Android / Web / macOS…) can all be configured. Project folders carry a `.fishbone/project.json` marker, so missing or incomplete projects can be detected and repaired.
- 💡 **Inspiration**: Quick notes + monthly calendar + tag filtering. Status is "Stored / Adopted / Abandoned". Unassigned inspirations stay in the global pool, can be moved into the current project with one click, and can be converted into requirements while preserving their provenance.
- ✅ **Requirements / BUGs**: The same table and right-side drawer. Fields cover source, priority / severity, status, category, tags, version, linked inspirations, and attachments. Pagination, sorting, and filtering are all handled at the data layer.
