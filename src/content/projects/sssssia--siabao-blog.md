---
repo: "SSSSSia/SiaBao-blog"
name: "SiaBao-blog"
description: "Minimalist personal blog in Vibe Coding style"
originalDescription: "Vibe Coding极简风格个人博客"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/SSSSSia/SiaBao-blog"
language: "JavaScript"
languages: ["JavaScript", "Python", "CSS"]
languagePcts: [41, 34, 25]
stars: 5
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-02-21T12:41:45Z"
lastCommitAt: "2026-12-27T16:46:15Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 60
undervaluedScore: 26
maintainers: ["SSSSSia"]
openGraphImageUrl: "https://opengraph.githubassets.com/0a8d37e5729a010f73c21e7ea91fea4f508f57eecc4ba5710405dbe17b083772/SSSSSia/SiaBao-blog"
---

# SiaBao Blog

  This project was developed through vibe coding. It is a front-end/back-end separated blog platform built with React 19 + FastAPI, supporting Markdown writing, Docker deployment, and GitHub Actions automation

---

## ✨ Features

### Content Management

- **Article system** - Supports Markdown writing, code highlighting, math formulas (KaTeX), and Mermaid flowchart rendering (with fullscreen view)
- **Categories and tags** - Flexible article categorization and tag management
- **Full-text search** - Quickly search article content
- **Interactive features** - Article likes, view statistics, comment system

### Admin Panel

- **Dashboard** - Data statistics and visualization
- **Article editor** - Markdown editor with live preview
- **Site settings** - Customize site information, logo, and social links
- **Image management** - Drag-and-drop upload, automatic cleanup of unused images

### Featured Functions

- **Knowledge Star Map (Explore)** - A visualization graph based on Canvas + `d3-force`, combining blog tag/category signals with real-time GitHub Trending repositories. Supports zooming, dragging, and hit detection. Optional AI insight generation (SSE streaming)
