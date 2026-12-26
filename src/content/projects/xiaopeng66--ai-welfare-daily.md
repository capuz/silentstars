---
repo: "xiaopeng66/ai-welfare-daily"
name: "ai-welfare-daily"
description: "AI Welfare Daily: automatically aggregates relay station, public-benefit station, and quota perk posts from five sites (linux.sb / baipiao.org / nodeloc.com / vibex.iflow.cn / linux.do), updated hourly and hosted on GitHub Pages"
originalDescription: "AI 福利日报：自动聚合 linux.sb / baipiao.org / nodeloc.com / vibex.iflow.cn / linux.do 五站的中转站·公益站·额度福利帖，每小时更新，GitHub Pages 托管"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/xiaopeng66/ai-welfare-daily"
homepage: "https://xiaopeng66.github.io/ai-welfare-daily/"
language: "Python"
languages: ["Python"]
languagePcts: [77]
topics: ["aggregator", "ai", "freebies", "github-pages", "python", "static-site"]
stars: 10
forks: 2
openIssues: 2
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-09-28T15:51:09Z"
lastCommitAt: "2026-12-26T23:44:39Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 80
undervaluedScore: 42
maintainers: ["bot", "xiaopeng66"]
openGraphImageUrl: "https://opengraph.githubassets.com/88bea592a2a5dcfe97f9ee6ec818233ab17f2db85cbf5d645784900c36931b6e/xiaopeng66/ai-welfare-daily"
---

# AI Welfare Daily

Aggregates **AI relay station / public-benefit station / quota perk** posts from seven Chinese-language forums. It automatically scrapes, deduplicates, and tags them every hour, and publishes the result as a pure static page on GitHub Pages. No backend, no database, no manual work.

**Live site:** https://xiaopeng66.github.io/ai-welfare-daily/

## Data sources

| Site | Scope |
|------|----------|
| linux.sb | Home, welfare broadcasts, promotions, lotteries, card issuing; collection resumed 2026-11-27 |
| baipiao.org | Latest across the whole site |
| nodeloc.com | Latest across the whole site, lottery perks |
| vibex.iflow.cn | Supply station |
| linux.do | Welfare wool (Welfare / 福利羊毛 board) |
| nextbuf.com | Home page (all sections mixed; only relative times are available, see below) |
| sb.sb | AI, deals, sharing (publish time taken from the topic page; requires an overseas proxy from this machine) |
