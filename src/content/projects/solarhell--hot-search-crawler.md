---
repo: "solarhell/hot-search-crawler"
name: "hot-search-crawler"
description: "Crawls hot-search lists from Weibo, Douyin, and Xiaohongshu and outputs unified JSON. Publishes real-time snapshots to GitHub Pages every 10 minutes and archives historical data hourly."
originalDescription: "抓取微博、抖音、小红书热榜，输出统一 JSON；每 10 分钟发布实时快照到 GitHub Pages，每小时归档历史数据。"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/solarhell/hot-search-crawler"
homepage: "https://solarhell.github.io/hot-search-crawler/"
language: "Go"
languages: ["Go"]
languagePcts: [91]
topics: ["crawler", "data-archive", "douyin", "golang", "hot-search", "weibo", "xiaohongshu", "cloudflare-workers", "github-actions", "github-pages"]
stars: 6
forks: 5
openIssues: 1
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 2
createdAt: "2026-10-30T01:34:17Z"
lastCommitAt: "2026-12-06T12:24:27Z"
lastReleaseAt: "2026-11-06T01:16:28Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "fork_magnet"]
healthScore: 80
undervaluedScore: 61
maintainers: ["github-actions[bot]", "solarhell", "renovate[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/261435f20bc6f98fb1113aea01e210af6a2a1f9a9bdc42711303d9c814f1380f/solarhell/hot-search-crawler"
---

# Hot Search Crawler

Crawls hot-search lists from **Weibo, Douyin, and Xiaohongshu** and outputs JSON snapshots with a unified structure. The repository includes two publishing pipelines:

- **Real-time**: A Cloudflare Worker built into the repository triggers a GitHub Actions workflow every 10 minutes, which publishes the latest rankings to GitHub Pages.
- **Archive**: Every hour, snapshots, daily reports, and the README are committed back to the repository, so the repository itself serves as a searchable hot-search history.

**Real-time JSON**: <https://solarhell.github.io/hot-search-crawler/latest.json>

> Data updated **2026-12-06 20:24** (Asia/Shanghai), showing the top 10 of today's ranking.
