---
repo: "solarhell/hot-search-crawler"
name: "hot-search-crawler"
description: "Scrapes Weibo, Douyin, and Xiaohongshu hot lists and outputs unified JSON; publishes real-time snapshots to GitHub Pages every 10 minutes and archives historical data hourly."
originalDescription: "抓取微博、抖音、小红书热榜，输出统一 JSON；每 10 分钟发布实时快照到 GitHub Pages，每小时归档历史数据。"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/solarhell/hot-search-crawler"
homepage: "https://solarhell.github.io/hot-search-crawler/"
language: "Go"
languages: ["Go"]
languagePcts: [92]
topics: ["crawler", "data-archive", "douyin", "golang", "hot-search", "weibo", "xiaohongshu", "cloudflare-workers", "github-actions", "github-pages"]
stars: 12
forks: 5
openIssues: 1
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 2
createdAt: "2026-10-30T01:34:17Z"
lastCommitAt: "2026-12-22T20:24:26Z"
lastReleaseAt: "2026-11-06T01:16:28Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 79
undervaluedScore: 48
maintainers: ["github-actions[bot]", "renovate[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/72857096b5272845c3dd422f50454e67cee2a74e7055dd0f7d89dfa28ddb5947/solarhell/hot-search-crawler"
---

# 热搜爬虫

Scrapes hot lists from **Weibo, Douyin, and Xiaohongshu** and outputs JSON snapshots with a unified structure. The repository includes two publishing pipelines:

- **Real-time**: A built-in Cloudflare Worker triggers a GitHub Actions run every 10 minutes, publishing the latest lists to GitHub Pages.
- **Archive**: Every hour, snapshots, daily reports, and the README are committed back to the repository, so the repository itself serves as a searchable hot search history.

**Real-time JSON**: <https://solarhell.github.io/hot-search-crawler/latest.json>

> Data updated **2026-12-23 04:24** (Asia/Shanghai), showing the top 10 of today's list.
