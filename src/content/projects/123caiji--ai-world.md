---
repo: "123caiji/ai-world"
name: "ai-world"
description: "AI 大世界 (AI Big World) · Real-time AI Intelligence Hub: news, papers, new models, GitHub star surges, DSH plugins. 61 data sources are scanned automatically every 165 minutes (self-healing chain, no manual work needed), and every item comes with verifiable sources."
originalDescription: "AI 大世界 · 实时 AI 情报站：新闻/论文/新模型/GitHub 涨星/DSH 插件，61 个数据源每 165 分钟自动扫描（自愈链，无需人管），每条都带可核验来源"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/123caiji/ai-world"
homepage: "https://123caiji.github.io/ai-world/"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [77]
topics: ["ai", "ai-news", "automation", "deepseek-harness", "github-pages", "intelligence", "llm", "news-aggregator", "rss", "osint"]
stars: 5
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-10-29T15:10:59Z"
lastCommitAt: "2026-12-29T17:36:23Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 80
undervaluedScore: 51
maintainers: ["123caiji"]
openGraphImageUrl: "https://opengraph.githubassets.com/90a9efc0c4bd1ae908c0ff9ff40ee5f969b3503d6a03d339bc38a42dbb753054/123caiji/ai-world"
---

# AI 大世界 (AI Big World) · Real-Time AI Intelligence Hub

**Collects a batch every 165 minutes** of AI news, arXiv papers, new models, new GitHub repositories, star growth, and Releases, plus the DSH plugin ecosystem. It runs as a self-healing chain in GitHub Actions: each run queues the next run itself, and the window fires on schedule by itself. An hourly watchdog serves as a backstop. No manual intervention is involved.<br />
**Every intelligence item carries verifiable evidence**: the fetch endpoint, fetch time, HTTP status, and location within the response.

---

## What is this

An AI intelligence radar that **runs entirely on GitHub Actions**. It has no servers, no third-party API keys, and no paid data sources. Everything comes from public interfaces.

Every 165 minutes it does four things (collection window plus self-healing chain mechanism, see 'Scheduling and Deployment' below):
