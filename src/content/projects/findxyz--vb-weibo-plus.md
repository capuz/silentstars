---
repo: "findxyz/vb-weibo-plus"
name: "vb-weibo-plus"
description: "A local Weibo group chat client"
originalDescription: "一个本地微博群聊客户端"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/findxyz/vb-weibo-plus"
language: "Java"
languages: ["Java", "TypeScript", "HTML"]
languagePcts: [30, 25, 24]
stars: 18
forks: 4
openIssues: 0
closedIssues: 1
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-07-12T16:17:55Z"
lastCommitAt: "2026-12-18T15:06:08Z"
lastReleaseAt: "2026-09-06T15:00:17Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 99
undervaluedScore: 48
maintainers: ["findxyz", "rxg9527"]
openGraphImageUrl: "https://opengraph.githubassets.com/b89967afee4e85695449f84b4c0fb300ea211bc0e480f931105ef9ad204c2329/findxyz/vb-weibo-plus"
---

# vb-weibo-plus

A local, single-user Weibo client. After scanning to log in, the service syncs group chat messages and blogger Weibo posts incrementally in the background into local SQLite, and provides two web pages:

- **Local Weibo**: add bloggers; locate posts by calendar, scroll to the bottom to keep loading earlier dates; sync historical posts by time range. For visible posts, you can query the latest liked status, like count, and comment count on demand, expand hot comments and nested replies in place, and like or unlike posts, first-level comments, and nested replies with the current account.
- **Weibo Group Chat**: view group chat messages, with per-group toggles for background auto-sync; supports non-nested multi-level quote timelines, admin highlighting, interactive reactions and quick quote replies, and in-place preview of forwarded Weibo posts with mixed image/multi-video layouts; supports sending text, images, and videos, and searching chat history. Optionally connects to OpenAI-compatible models for AI group chat analysis, or to a local ACP agent for multi-turn group chat Q&A.
