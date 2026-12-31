---
repo: "42419/douyin-monitor"
name: "douyin-monitor"
description: "Douyin account video monitor: built on Douyin_TikTok_Download_API v5, read-only by default, with push notifications to DingTalk/WeCom/Bark/Server酱/Telegram"
originalDescription: "抖音账号视频监控 —— 基于 Douyin_TikTok_Download_API v5，默认只读，支持钉钉/企业微信/Bark/Server酱/Telegram 推送"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/42419/douyin-monitor"
homepage: "http://dywatch.yunov.top/"
language: "Python"
languages: ["Python"]
languagePcts: [98]
topics: ["dingtalk", "douyin", "monitoring", "notification-service", "telegrambot"]
stars: 5
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-06-11T11:27:53Z"
lastCommitAt: "2026-12-31T11:14:38Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 86
undervaluedScore: 54
maintainers: ["42419", "claude"]
openGraphImageUrl: "https://opengraph.githubassets.com/a2ae3047cba23aa84bf2e34a70bab64f7cd949e0fcaa2af4b9daf16776a7a975/42419/douyin-monitor"
---

# dywatch —— Douyin Account Video Monitor

Monitors multiple Douyin accounts, detecting **new posts** and **removed posts**, and sends notifications via DingTalk / WeCom / Bark / Server酱 / Telegram / generic webhook. It is built on **v5** of [Douyin_TikTok_Download_API](https://github.com/Evil0ctal/Douyin_TikTok_Download_API), but it does only one thing: **watch whether the data has changed**.

> **Full documentation: <https://dywatch.yunov.top>**
> Configuration options, decision rules, capacity estimates, upgrade and troubleshooting details are all on the docs site. Every place below that needs expanding links directly to it, and there is an index of "where to look next" at the end.

```
      Douyin  ←—— signing / identity pool / scheduler / circuit breaker / archive ——  DTK v5
                                                          ↑
                                        HTTP /api/v1 (read-only by default, one API Key)
                                                          ↓
                                   dywatch  ←—— decide → notify → dashboard
```
