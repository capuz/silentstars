---
repo: "liwei9745/tvbox-lan"
name: "tvbox-lan"
description: "Turn TVBox/FongMi Python sources into a LAN server: web test-play, playability detection, multi-format import/export, and multiple shell-app interfaces for TVBox / OK影视 / 天光云影 / 猫影视"
originalDescription: "把 TVBox/FongMi Python 源变成局域网服务端：网页试播、可播性检测、多格式导入导出、TVBox/OK影视/天光云影/猫影视 多空壳接口"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/liwei9745/tvbox-lan"
language: "Python"
languages: ["Python", "JavaScript"]
languagePcts: [58, 34]
topics: ["docker", "fnos", "fongmi", "iptv", "self-hosted", "tvbox"]
stars: 26
forks: 8
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 1
recentReleases: 10
createdAt: "2026-12-04T08:33:05Z"
lastCommitAt: "2026-12-28T16:12:36Z"
lastReleaseAt: "2026-12-19T04:04:51Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 80
undervaluedScore: 45
maintainers: ["liwei9745"]
openGraphImageUrl: "https://opengraph.githubassets.com/bb5c1d454fb41b48f84a8b89d6e72ddaf4099ce7cbf8dd5961fe166019ae0bf7/liwei9745/tvbox-lan"
---

# TVBox-LAN

Turns a batch of **TVBox / FongMi Python sources** (`from base.spider import Spider`) into a LAN server. TV clients only need to enter one address to use it. The admin backend can check source liveness, **test-play in the browser**, manage sources in bulk, and import/export in multiple formats. It also outputs four configs that **TVBox / OK影视 / 天光云影 / 猫影视** shell apps can read.

> Serves only the local network. The built-in Python engine runs on the server. TV clients need no root and no Python installation.

---

## What problem it solves

You have a pile of `.py` spider sources. Dropping them straight onto a TV causes three problems:

1. Sources are scattered across folders, and nobody knows which ones still work and which are dead;
2. To add, remove, or change a source, you have to redo the configuration on your phone or TV;
3. Different shell apps (TVBox, OK影视, 天光云影, 猫影视) use different config formats.

TVBox-LAN moves all three into the server. Run three containers on a NAS, and configuration, import, test-play, and export all happen in the browser.
