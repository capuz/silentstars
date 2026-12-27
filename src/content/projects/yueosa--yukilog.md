---
repo: "Yueosa/YukiLog"
name: "YukiLog"
description: "Lian's full-stack blog system, written in Rust + HTML/CSS/JS. It implements a homepage, articles, series, categories, tags, friend links, RSS, email subscriptions, comments, an admin panel, and other features."
originalDescription: "Lian的全栈博客系统, 使用Rust + html/css/js 编写，系统实现了 主页，文章，系列，分类，标签，友联，RSS，邮件订阅，评论，管理面板等功能"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/Yueosa/YukiLog"
homepage: "https://blog.yeastar.xin"
language: "JavaScript"
languages: ["JavaScript", "Rust"]
languagePcts: [51, 29]
stars: 8
forks: 2
openIssues: 0
closedIssues: 2
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-01-22T15:16:59Z"
lastCommitAt: "2026-12-27T16:41:02Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 90
undervaluedScore: 77
maintainers: ["Yueosa"]
openGraphImageUrl: "https://opengraph.githubassets.com/e6156a3fce9002622eec4cb472f13dc80869e7a01c44387d745298195a611534/Yueosa/YukiLog"
---

## YukiLog ❄️

**YukiLog** is a full-stack personal blog system built for complete self-control ([blog.yeastar.xin](https://blog.yeastar.xin)).
Rust backend + pure native, zero-build Web Components frontend (`hanakoi/`) + Askama SSR Shujian edition (书简版) + sequentially versioned PostgreSQL. Post content is rendered with the in-house markup language **LianMarkup (`.ly`)**.

> This repository only provides the CMS source code. It does not include any default backgrounds, covers, or image assets. Upload all media the site uses through the admin panel after deployment.

---

## Three-Part Repository Structure

```text
YukiLog/
├── backend/       # Rust backend (Axum API + ?ssr=1 Shujian edition + mailer/admin CLI)
├── database/      # Sequentially versioned SQL migrations (000_base.sql, 001_*.sql…) and migration tool
├── hanakoi/       # Pure native zero-build frontend (HTML + CSS + native ESM JS + <yukilog-*> components)
├── lianmarkup/    # Read-only synced copy of upstream ../LianMarkup
├── ops/           # Local isolated dev scripts, zero-Node packaging, and cloud one-click install / rolling update scripts
└── docs/          # Architecture, API, and operations docs
```

---
