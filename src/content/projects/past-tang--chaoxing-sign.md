---
repo: "Past-Tang/chaoxing-sign"
name: "chaoxing-sign"
description: "Chaoxing auto sign-in tool | WeChat push notifications | Dual-interface anti-throttling | Specified courses"
originalDescription: "学习通自动签到工具 | 微信推送 | 双接口防频繁 | 指定课程"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/Past-Tang/chaoxing-sign"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["automation", "chaoxing", "pushplus", "python"]
stars: 28
forks: 7
openIssues: 4
closedIssues: 1
watchers: 1
contributors: 1
recentReleases: 0
createdAt: "2022-02-26T09:09:17Z"
lastCommitAt: "2026-12-01T11:56:48Z"
lastReleaseAt: "2022-03-01T08:07:07Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 74
undervaluedScore: 25
maintainers: ["Past-Tang"]
openGraphImageUrl: "https://opengraph.githubassets.com/b6496aec2a2ddee36a53718794e800d1a8074281aeed6e77af81eeb652aace98/Past-Tang/chaoxing-sign"
---

# Chaoxing Auto-Sign

**Automatic sign-in tool for Chaoxing (学习通) · Dual App/Web APIs to avoid rate limiting · Cookie persistence · PushPlus WeChat notifications**

---

> **Note**
>
> **This repository has been archived and is no longer maintained.** It is kept only as a learning reference for Python network automation, dual-interface fault tolerance, and cookie lifecycle management.

## Core Features

- **Automatic sign-in**: Periodically polls course activities and completes sign-in tasks automatically when they are found.
- **Dual-interface fault tolerance**: When the App API triggers a rate limit, it automatically falls back to parsing via the Web API to keep things stable.
- **Cookie persistence**: Logs in automatically and caches cookies to `cookie.txt`, then re-authenticates automatically when they expire.
- **PushPlus WeChat notifications**: Sends an instant WeChat notification when sign-in is complete.
- **Course filtering**: Supports filtering to specific course directories to reduce unnecessary polling.

---
