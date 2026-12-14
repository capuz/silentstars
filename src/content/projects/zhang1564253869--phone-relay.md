---
repo: "zhang1564253869/phone-relay"
name: "phone-relay"
description: "Remotely operate an Android phone from a chat session: read the screen, tap, swipe, type, and take screenshots, using an accessibility service app plus an HTTPS relay. The phone exposes no ports."
originalDescription: "在聊天会话里远程操作安卓手机：读屏、点击、滑动、输入、截图——无障碍服务应用 + HTTPS 中继，手机不暴露任何端口"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/zhang1564253869/phone-relay"
language: "Kotlin"
languages: ["Kotlin", "JavaScript"]
languagePcts: [58, 28]
topics: ["accessibility", "ai-agent", "android", "cloudflare-workers", "remote-control"]
stars: 52
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 2
createdAt: "2026-11-30T12:28:10Z"
lastCommitAt: "2026-12-14T09:37:05Z"
lastReleaseAt: "2026-12-14T09:37:18Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 76
undervaluedScore: 12
maintainers: ["zhang1564253869"]
openGraphImageUrl: "https://opengraph.githubassets.com/43b9e6898d84adab1bc0a983d0978769bc642977207d614b279b55e1819b1027/zhang1564253869/phone-relay"
---

# Muse Phone Relay

Remotely operate an Android phone from within a chat session: read the screen, tap, swipe, type, open apps, and take screenshots. This works through a small accessibility service app on the phone, plus an intermediate relay.

The phone only initiates outbound HTTPS connections to the relay and never exposes any ports. The controller (for example, an AI assistant on a Linux host) submits commands to the relay and then waits for the results to come back.

Current version: **v1.6** (`versionCode` 7).

## How It Works

```
Controller (phone_ctl.py) ──HTTPS──> Relay ──long polling──> Phone app
   POST /agent/cmd                  Command queue        RelayService
   GET  /agent/result/<id>          (token auth)         + accessibility service
```
