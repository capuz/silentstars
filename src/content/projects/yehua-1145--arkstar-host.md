---
repo: "Yehua-1145/Arkstar-Host"
name: "Arkstar-Host"
description: "An integrated framework host based on Android. It currently supports the AstrBot, Koishi, NoneBot, and Trss-Yunzai frameworks, with host-level support for sharing plugin capabilities."
originalDescription: "基于安卓的集成式框架宿主端，目前已经支持Astrbot，koishi，NoneBot，Trss-Yunzai框架，宿主级支持插件能力共享"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/Yehua-1145/Arkstar-Host"
homepage: "https://yehua-1145.github.io/Arkstar Host/"
language: "Python"
languages: ["Python", "Java"]
languagePcts: [50, 33]
topics: ["ai-agent", "android", "automation", "chatbot", "deepseek", "napcat", "no-root", "openai", "qqbot", "termux"]
stars: 6
forks: 2
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 10
createdAt: "2026-11-04T14:56:22Z"
lastCommitAt: "2026-12-07T10:28:45Z"
lastReleaseAt: "2026-11-10T16:59:16Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 80
undervaluedScore: 64
maintainers: ["Yehua-1145"]
openGraphImageUrl: "https://opengraph.githubassets.com/48dbd739e7d1836368b63f5eb5364a0896d25fb87d0d2d0a0caeca1cb539d26d/Yehua-1145/Arkstar-Host"
---

# Arkstar Host

> Let useful bot frameworks run on an idle, low-end Android phone.
> One APK, ready to use once installed: no root, no Shizuku, and no always-on computer required.

> **Non-commercial license**: The source code is visible, but any commercial use is prohibited (see [LICENSE](https://github.com/Yehua-1145/Arkstar-Host/blob/HEAD/LICENSE)).
> This is not an OSI open-source project. Do not promote it as "open source".

## What problem we solve

```
Useful bot frameworks (AstrBot / NoneBot2 / Koishi / Yunzai) by default need an always-on computer or VPS.
Old phones, which could be the lowest-cost server, are wasted sitting idle because "the environment won't install / won't run after installing / no way to keep it alive".
```

What Arkstar Host does: **it implements no bot logic; it only acts as the host**.
It handles the container, runtime, keep-alive, self-healing, QR-code login, configuration, and remote access, so the frameworks can focus on being frameworks.
When a framework goes down entirely, the built-in bot can still take over.
