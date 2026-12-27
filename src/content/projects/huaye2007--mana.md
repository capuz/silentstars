---
repo: "huaye2007/mana"
name: "mana"
description: "Open-source game server framework components"
readmeQualityOk: true
url: "https://github.com/huaye2007/mana"
language: "Java"
languages: ["Java"]
languagePcts: [100]
stars: 5
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-07-03T15:51:39Z"
lastCommitAt: "2026-12-27T10:27:30Z"
lastReleaseAt: "2026-07-23T03:01:57Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 89
undervaluedScore: 47
maintainers: ["huaye2007"]
openGraphImageUrl: "https://opengraph.githubassets.com/96f5faf668c36a7795720e1f9d275fa0d9b163fe04decc380aafb0653dec0b33/huaye2007/mana"
---

English | [中文](https://github.com/huaye2007/mana/blob/HEAD/README.zh-CN.md)

# managame

Game server components on Java 25 and Netty 4.2. Each is a project of its own, so an application takes only the
ones it needs:

| Project | Depends on | What it is |
| --- | --- | --- |
| [managame-common](https://github.com/huaye2007/mana/blob/HEAD/managame-common/README.md) | nothing | `Metadata`, `MetadataKey`, unique id generators, the shared error codes, and `Metrics`: counters, gauges and timers an application binds to its own backend |
| [managame-network](https://github.com/huaye2007/mana/blob/HEAD/managame-network/README.md) | common, Netty (the modules it uses) | TCP / TLS / ws / wss servers, an HTTP/1.1 server and a reconnecting client, with any Netty handler |
| [managame-runtime](https://github.com/huaye2007/mana/blob/HEAD/managame-runtime/README.md) | common, network | Every piece of business logic through one entry, with tasks of one domain and route key run one at a time: routing per domain, annotated handlers (`Dispatcher`, `EventBus`, `HttpRoutes`), interceptors and timers |
