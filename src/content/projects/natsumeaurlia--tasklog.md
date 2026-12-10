---
repo: "natsumeaurlia/Tasklog"
name: "Tasklog"
description: "Self-hosted project management for Cloudflare Workers, D1 and R2: issues, boards, Gantt charts, wiki and files."
originalDescription: "Self-hosted project management for Cloudflare Workers, D1 and R2: issues, boards, Gantt charts, wiki and files."
descriptionLang: "ja"
readmeQualityOk: true
url: "https://github.com/natsumeaurlia/Tasklog"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [95]
stars: 60
forks: 13
openIssues: 3
closedIssues: 8
watchers: 0
contributors: 1
recentReleases: 4
createdAt: "2026-12-07T09:47:44Z"
lastCommitAt: "2026-12-10T18:41:48Z"
lastReleaseAt: "2026-12-09T09:31:39Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 91
undervaluedScore: 40
maintainers: ["natsumeaurlia", "github-actions[bot]", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/3597ffb060ca94c416c0c499614b8de939b0b36a54202d8fc6e9fcb6501153ee/natsumeaurlia/Tasklog"
---

# Tasklog

**A self-hosted project management tool that runs on Cloudflare.**

It is open-source software under the MIT license. In addition to issue tracking, boards, Gantt charts, wiki, and file sharing, it includes GitHub integration, a REST API, a CLI, an MCP server, and an AI assistant.

It uses a lightweight setup that consists only of Cloudflare Workers + D1 + R2. For **$5 per month (Workers Paid plan, or the Free plan for small teams)**, it can run quickly with unlimited users and unlimited projects. The entire app is written in TypeScript and is built, run locally, and deployed with [Void](https://void.cloud) (a Vite plugin). The frontend uses `vite`, `lucide` (icons), `marked`, `dompurify`, and `uqr` (QR codes for two-factor authentication). All views are code-split by route, which reduces the initial JS to **69.5 KB (20.7 KB gzipped)**.

---

## Quick Start

You can deploy to Cloudflare from [`tasklog-cli`](https://www.npmjs.com/package/tasklog-cli) without cloning the repository or building anything. Node.js 22 or later is required (macOS and Linux are supported; on Windows, use WSL).
