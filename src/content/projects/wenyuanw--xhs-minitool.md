---
repo: "wenyuanw/xhs-minitool"
name: "xhs-minitool"
description: "Scaffolding and demo collection for Xiaohongshu mini tools, generating Xiaohongshu mini tools with one command."
originalDescription: "小红书小工具脚手架与 demo 集合，一键生成小红书小工具。"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/wenyuanw/xhs-minitool"
homepage: "https://xhs-minitool.wenyuanw.me"
language: "JavaScript"
languages: ["JavaScript", "Python"]
languagePcts: [47, 33]
stars: 32
forks: 4
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 3
recentReleases: 0
createdAt: "2026-07-15T13:17:22Z"
lastCommitAt: "2026-12-29T18:01:54Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 82
undervaluedScore: 35
maintainers: ["wenyuanw", "cursoragent", "web-flow"]
openGraphImageUrl: "https://opengraph.githubassets.com/45dbea7839837aefae87be1382a1afbc557dd26405fb433c4a7cd42ee7817907/wenyuanw/xhs-minitool"
---

# XHS MiniTool

Helps you build Xiaohongshu mini tools from scratch: create a project with one command, write the pages on your computer, then package them as a zip and upload it to the [creator service platform](https://creator.xiaohongshu.com/new/red-app).

A Xiaohongshu mini tool is an **offline mini web page** that runs inside the App. Pages, scripts, styles, and images are all packed into the same zip. The web page cannot connect directly to the external network; cloud storage, AI, and other services are accessed through interfaces the platform opens. This repository provides:

- Scaffolding `create-xhs-minitool`: the entry point for creating standalone projects
- Packaging and validation tools: organize Vite build output into a zip that the container can load
- Example mini tools in `apps/`, and the documentation site [xhs-minitool.wenyuanw.me](https://xhs-minitool.wenyuanw.me)

- Official website (docs + examples): https://xhs-minitool.wenyuanw.me
- Scaffolding npm: https://www.npmjs.com/package/create-xhs-minitool
- Source code: https://github.com/wenyuanw/xhs-minitool
