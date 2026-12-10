---
repo: "xiaopeng66/ai-welfare-daily"
name: "ai-welfare-daily"
description: "AI Welfare Daily: automatically aggregates relay station, free-access station, and quota welfare posts from five sites (linux.sb / baipiao.org / nodeloc.com / vibex.iflow.cn / linux.do), updated hourly, hosted on GitHub Pages"
originalDescription: "AI 福利日报：自动聚合 linux.sb / baipiao.org / nodeloc.com / vibex.iflow.cn / linux.do 五站的中转站·公益站·额度福利帖，每小时更新，GitHub Pages 托管"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/xiaopeng66/ai-welfare-daily"
homepage: "https://xiaopeng66.github.io/ai-welfare-daily/"
language: "Python"
languages: ["Python"]
languagePcts: [76]
topics: ["aggregator", "ai", "freebies", "github-pages", "python", "static-site"]
stars: 8
forks: 2
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-09-28T15:51:09Z"
lastCommitAt: "2026-12-10T15:51:32Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 90
undervaluedScore: 52
maintainers: ["bot"]
openGraphImageUrl: "https://opengraph.githubassets.com/7e65672e9a9145e127c8a5f527473427dd5ca3d4fd803638ab2c4fd8ed9da1f4/xiaopeng66/ai-welfare-daily"
---

# AI 福利日报

Aggregates **AI relay stations / free-access stations / quota welfare** posts from seven Chinese-language forums. Scraped, deduplicated, and tagged automatically every hour, then published as a pure static page to GitHub Pages. No backend, no database, no manual work.

**Live site:** https://xiaopeng66.github.io/ai-welfare-daily/

## 数据源

| 站点 | 抓取范围 |
|------|----------|
| linux.sb | 首页、福利放送、推广、抽奖、发卡；2026-11-27 恢复采集 |
| baipiao.org | 全站最新 |
| nodeloc.com | 全站最新、抽奖福利 |
| vibex.iflow.cn | 补给站 |
| linux.do | 福利羊毛 |
| nextbuf.com | 首页（全部板块混排；只能取到相对时间，见下） |
| sb.sb | AI、优惠、分享（发布时间取自主题页；本机需走境外代理） |

> nextbuf.com 的列表与主题页都只有相对时间（"17天前"、"31分钟前"），没有绝对发布时间，
> 它的 `created_at` 是按抓取时刻倒推的估算值（归整到本小时 / 当天 / 当月 1 号），
> 因此不会标为「发布时间已核实」，同一批帖的时间精度也只到这些桶。
>
> sb.sb 的列表行时间是「最后回复」，不能当发布时间；`fetch_sb()` 只为过闸门的
> 候选逐条请求主题页，取楼主头部的 `.post-time`（与页面 JSON-LD 的
> `datePublished` 一致）。大陆直连会拿到区域封锁页（HTTP 200），所以本机腿依赖
> FlClash；GitHub runner 侧已恢复采集（`SB_ENABLED=1`），被区域封锁时保留旧数据，见 RULES.md。
