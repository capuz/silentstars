---
repo: "BeacherZ/CDT-Management"
name: "CDT-Management"
description: "🔖 A web management panel built with Docker: single-instance keep-alive for Alibaba Cloud CDT instances + joint shift rotation across multiple instances + traffic balancing across multiple instances + DDNS + notifications."
originalDescription: "🔖 Docker 搭建的网页管理面板：阿里云 CDT 实例的单机保活 + 多机联合换班 + 多机流量均衡 + DDNS + 通知。"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/BeacherZ/CDT-Management"
language: "Python"
languages: ["Python", "TypeScript"]
languagePcts: [53, 29]
topics: ["aliyun", "cdt", "cloudflare-ddns", "docker", "fastapi", "keepalive", "self-hosted", "spot-instance", "telegram-bot"]
stars: 140
forks: 30
openIssues: 0
closedIssues: 10
watchers: 0
contributors: 2
recentReleases: 10
createdAt: "2026-10-26T10:20:37Z"
lastCommitAt: "2026-12-19T09:33:41Z"
lastReleaseAt: "2026-10-26T17:05:10Z"
status: "newborn"
tags: ["solo_builder", "release_machine"]
healthScore: 99
undervaluedScore: 36
maintainers: ["BeacherZ"]
openGraphImageUrl: "https://opengraph.githubassets.com/548f38637d0dddb1af5396ee4890af18a789b75659efbdf27ee3349e75ed2c88/BeacherZ/CDT-Management"
---

# CDT-Management

**A web management panel built with Docker: single-instance keep-alive for Alibaba Cloud CDT instances + joint shift rotation across multiple instances + traffic balancing across multiple instances + DDNS + notifications.**

Four modules, each handling its own part, without interfering with each other:

| Module | Function |
| --- | --- |
| **Single-instance keep-alive** | One instance hosted on its own; automatically restarted if it goes offline, with a freely configurable running window |
| **Joint shift rotation** | Several instances form a group and take turns on duty by working hours or days; only one stays on at any moment |
| **Traffic balancing** | Several instances share one service; the domain points to the instance with the lowest cumulative usage, rotating periodically |
| **DNS** | One record bound to an instance, shift group, or balancing group; automatically synced when the IP changes |

On top of these workflows sits a highest-priority layer of **traffic protection**: each instance has its own threshold, and when it is exceeded, the instance stops.
