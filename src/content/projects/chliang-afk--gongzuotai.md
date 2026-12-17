---
repo: "ChLiang-afk/gongzuotai"
name: "gongzuotai"
description: "Creation Workbench: WeChat Official Account AI writing, viral-article-to-image-card conversion, hot-topic plaza"
originalDescription: "创作工作台：公众号 AI 写作、爆文转贴图、热点广场"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/ChLiang-afk/gongzuotai"
language: "HTML"
languages: ["HTML", "Python"]
languagePcts: [61, 35]
stars: 5
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-11-13T04:19:00Z"
lastCommitAt: "2026-12-17T10:20:43Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 80
undervaluedScore: 47
maintainers: ["github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/5e9e967745e5db43ef6eabb47ea18507f3618a167b2144b8132dd009fe316136/ChLiang-afk/gongzuotai"
---

# Creation Workbench

[Creation Workbench](https://jjhbsai.com/gongzuotai/) provides local creation tools, automatically updated hot-topic data, and WeChat draft import. Browsing and the local creation tools work directly; WeChat import uses a separate workbench password.

## Core Features

- **Find inspiration**: Hot-topic plaza, topic inspiration library (today's picks, browse by category, random pick), low-follower viral articles and viral images.
- **Ranking timeliness**: Rankings keep the source update time, and the top of the page shows the collection check time. Old snapshots are kept for up to 24 hours; Hupu and Kuaishou have been discontinued. Finance sources are sorted by update time, and duplicate titles are merged.
- **Creation**: WeChat writing desk, title workshop, image card production (splitting long articles into images, and image cards for short copy).
- **Low-follower viral articles & images** ([lowfan.js](https://github.com/ChLiang-afk/gongzuotai/blob/HEAD/lowfan.js)): Based on each account's normal reading baseline over the past 90 days (`max(median, mean × 35%)`), filters breakout articles and covers.
