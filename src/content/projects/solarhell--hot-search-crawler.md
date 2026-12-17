---
repo: "solarhell/hot-search-crawler"
name: "hot-search-crawler"
description: "Scrapes hot-search lists from Weibo, Douyin, and Xiaohongshu, outputting unified JSON; publishes real-time snapshots to GitHub Pages every 10 minutes and archives historical data hourly."
originalDescription: "抓取微博、抖音、小红书热榜，输出统一 JSON；每 10 分钟发布实时快照到 GitHub Pages，每小时归档历史数据。"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/solarhell/hot-search-crawler"
homepage: "https://solarhell.github.io/hot-search-crawler/"
language: "Go"
languages: ["Go"]
languagePcts: [92]
topics: ["crawler", "data-archive", "douyin", "golang", "hot-search", "weibo", "xiaohongshu", "cloudflare-workers", "github-actions", "github-pages"]
stars: 10
forks: 5
openIssues: 1
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 2
createdAt: "2026-10-30T01:34:17Z"
lastCommitAt: "2026-12-17T10:24:31Z"
lastReleaseAt: "2026-11-06T01:16:28Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 79
undervaluedScore: 51
maintainers: ["github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/cee2a2a2a69bb491b323e84897a583ddb35a3da24017c0c436b0efc36d0b8cc2/solarhell/hot-search-crawler"
---

# Hot Search Crawler

Scrapes hot-search lists from **Weibo, Douyin, and Xiaohongshu**, outputting JSON snapshots with a unified structure. The repository ships with two publishing pipelines:

- **Real-time**: a Cloudflare Worker built into the repository triggers GitHub Actions every 10 minutes to publish the latest rankings to GitHub Pages.
- **Archive**: every hour, snapshots, daily reports, and the README are committed back to the repository, which itself serves as a searchable hot-search history.

**Real-time JSON**: <https://solarhell.github.io/hot-search-crawler/latest.json>

> Data updated **2026-12-17 18:24** (Asia/Shanghai), showing the top 10 of today's chart.
