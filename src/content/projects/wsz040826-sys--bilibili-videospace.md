---
repo: "wsz040826-sys/Bilibili_Videospace"
name: "Bilibili_Videospace"
description: "Merge multiple Bilibili video tabs into a single page: switching only swaps the video/comments/recommendations without fully reloading the page"
originalDescription: "把多个 Bilibili 视频标签页合并进一个页面：切换时只换视频/评论/推荐，不完整刷新页面"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/wsz040826-sys/Bilibili_Videospace"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [96]
stars: 5
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-11-09T12:22:52Z"
lastCommitAt: "2026-12-29T14:36:13Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 88
undervaluedScore: 48
maintainers: ["wsz040826-sys", "jun1mo1xiao"]
openGraphImageUrl: "https://opengraph.githubassets.com/90d016ca7d6754e5d86ff4d5965aaab0640cf698b527876af9029ecacbacb1e9/wsz040826-sys/Bilibili_Videospace"
---

# Bilibili Workspace (Bilibili_Videospace)

> Merge multiple Bilibili video tabs into **one real Bilibili page**: switching only swaps the video, comments, and recommendations, without reloading the page.
> Apart from an extra tab bar at the top, the interface and features remain Bilibili's own.
> Greatly saves memory when many video pages are open at once.

## What is this

Keeping many Bilibili video tabs open in the browser can easily consume a lot of memory, because every tab is a full Bilibili page (player, danmaku, comment section, recommendations, various JS states).

**Bilibili Workspace** keeps only **one** real Bilibili video page as the “host” and gathers the other Bilibili videos into a tab bar at the top of that page. When switching tabs:

- No new page is opened and no full-page reload happens;
- The player, comments, recommendations, danmaku, etc. are all updated in place;
- Bilibili's native features (like, coin, favorite, send danmaku, episode selection, subtitles...) and various extensions all keep working.
