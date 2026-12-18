---
repo: "xiaopeng66/ai-welfare-daily"
name: "ai-welfare-daily"
description: "AI Welfare Daily: automatically aggregates relay-station, public-benefit-station, and quota-welfare posts from linux.sb / baipiao.org / nodeloc.com / vibex.iflow.cn / linux.do, updated hourly, hosted on GitHub Pages"
originalDescription: "AI 福利日报：自动聚合 linux.sb / baipiao.org / nodeloc.com / vibex.iflow.cn / linux.do 五站的中转站·公益站·额度福利帖，每小时更新，GitHub Pages 托管"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/xiaopeng66/ai-welfare-daily"
homepage: "https://xiaopeng66.github.io/ai-welfare-daily/"
language: "Python"
languages: ["Python"]
languagePcts: [77]
topics: ["aggregator", "ai", "freebies", "github-pages", "python", "static-site"]
stars: 9
forks: 2
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-09-28T15:51:09Z"
lastCommitAt: "2026-12-18T09:55:36Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 90
undervaluedScore: 50
maintainers: ["bot"]
openGraphImageUrl: "https://opengraph.githubassets.com/1bf0e8d83f994a6d24e7d914ee8127e385b9fbeeff00278e30e0d18277e64d8b/xiaopeng66/ai-welfare-daily"
---

# AI Welfare Daily

Aggregates **AI relay station / public-benefit station / quota welfare** posts from seven Chinese-language forums. Fetches automatically every hour, deduplicates, tags, and publishes a purely static page to GitHub Pages. No backend, no database, no manual work.

**Live site:** https://xiaopeng66.github.io/ai-welfare-daily/

## Data Sources

| Site | Scope |
|------|----------|
| linux.sb | Homepage, welfare broadcasts, promotions, giveaways, card issuing; collection resumed 2026-11-27 |
| baipiao.org | Latest across the entire site |
| nodeloc.com | Latest across the entire site, giveaway welfare |
| vibex.iflow.cn | Supply station |
| linux.do | Welfare & freebies |
| nextbuf.com | Homepage (all sections mixed; only relative times are available, see below) |
| sb.sb | AI, deals, sharing (publish time taken from the topic page; requires an overseas proxy from this machine) |
