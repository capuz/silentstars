---
repo: "SonghaiFan/frankie-poker"
name: "frankie-poker"
description: "A Texas Hold’em playground for language-model opponents, editable strategies and key-free local practice."
readmeQualityOk: true
url: "https://github.com/SonghaiFan/frankie-poker"
homepage: "https://songhaifan.github.io/frankie-poker/"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [91]
topics: ["ai-agents", "llm", "openrouter", "poker", "react", "texas-holdem", "frankie", "typescript", "frankie-series"]
stars: 15
forks: 5
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2025-12-21T00:46:51Z"
lastCommitAt: "2026-12-01T23:55:39Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 80
undervaluedScore: 64
maintainers: ["SonghaiFan", "claude"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1120325154/b87f1382-d674-45f3-9856-a221fb910bb4"
---

## Quick Start / 本地运行

Requires Node.js 22+ and npm. **Local Practice** runs offline with no API key. For OpenRouter model venues or headless CLI tournaments, copy [`.env.example`](https://github.com/SonghaiFan/frankie-poker/blob/HEAD/.env.example) to `.env.local` and set `OPENROUTER_API_KEY` (local development only—never deploy a build containing an embedded key).

需要 Node.js 22+ 与 npm。**Local Practice** 可完全离线运行，无需 API key。如需连接 OpenRouter 模型场馆或运行命令行锦标赛，请复制 [`.env.example`](https://github.com/SonghaiFan/frankie-poker/blob/HEAD/.env.example) 为 `.env.local` 并填入 `OPENROUTER_API_KEY`（仅限本地开发，切勿部署包含内嵌密钥的构建产物）。

```sh
git clone https://github.com/SonghaiFan/frankie-poker.git
cd frankie-poker
npm ci
npm run dev
```

## Architecture & Structure / 技术栈与目录结构

Built with **React 19**, **TypeScript**, **Vite 6**, **Tailwind CSS 4**, **Framer Motion**, **Matter.js**, **Lucide React**, and **LobeHub Icons**.

基于 **React 19**、**TypeScript**、**Vite 6**、**Tailwind CSS 4**、**Framer Motion**、**Matter.js**、**Lucide React** 与 **LobeHub Icons** 构建。
