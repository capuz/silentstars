---
repo: "OMSociety/Flandora"
name: "Flandora"
description: "Flandora: turns a personal WeChat account into an OneBot v11 server."
originalDescription: "Flandora：把微信个人号接成 OneBot v11 服务端。"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/OMSociety/Flandora"
language: "Python"
languages: ["Python"]
languagePcts: [78]
topics: ["bridge", "onebot", "onebot-v11", "wechat", "wechat-bot", "windows"]
stars: 13
forks: 5
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 8
createdAt: "2026-10-22T19:32:52Z"
lastCommitAt: "2026-12-21T14:29:02Z"
lastReleaseAt: "2026-12-16T06:29:38Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 78
undervaluedScore: 53
maintainers: ["OMSociety"]
openGraphImageUrl: "https://opengraph.githubassets.com/2b56c992c8b7763e72d922a7c41956f848cfa80b997f8a2aab16cd1fe16baab9/OMSociety/Flandora"
---

Flandora is a Windows bridge for the WeChat PC client. It reads incoming messages by read-only decryption of the chat database, and delivers replies on an isolated desktop. It exposes four kinds of endpoints per [OneBot v11](https://github.com/botuniverse/onebot-11): a forward WS server, an HTTP server, reverse WS, and HTTP reporting. It is configured through a panel (default port: 4950).

> **Caution**
>
> Flandora is an independent third-party project with no affiliation with or authorization from Tencent / WeChat. The project is for learning and technical research only. Please comply with the WeChat Software License and Service Agreement and applicable laws. Driving your own client through automation carries a risk of account restriction or ban. The software is provided “as is”, and you use it at your own risk. By default, the sender checks and, when necessary, enables accessibility controls by writing to runtime memory, which may cause client abnormalities. For risks and failure handling, see [Configuration notes](https://github.com/OMSociety/Flandora/blob/HEAD/docs/config.md#发送与隔离桌面).
