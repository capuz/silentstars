---
repo: "reyzzxx/efira"
name: "efira"
description: "A mobile network monitor for Android that reads straight from the modem: every carrier, signalling, maps, logs."
readmeQualityOk: true
url: "https://github.com/reyzzxx/efira"
homepage: "https://efira.app"
language: "Kotlin"
languages: ["Kotlin"]
languagePcts: [71]
stars: 49
forks: 21
openIssues: 2
closedIssues: 3
watchers: 3
contributors: 6
recentReleases: 8
createdAt: "2026-12-12T12:57:33Z"
lastCommitAt: "2026-12-28T14:40:40Z"
lastReleaseAt: "2026-12-26T17:43:30Z"
status: "newborn"
tags: ["hidden_gem", "funded", "release_machine"]
healthScore: 91
undervaluedScore: 44
maintainers: ["reyzzxx", "Hi5Glaceon", "lorenzo-cmyk"]
openGraphImageUrl: "https://opengraph.githubassets.com/e689efd2a61e1c05047394895ba5e20d2bac98ce40f882c8128a73a3941388fa/reyzzxx/efira"
fundingLinks: ["GITHUB:https://github.com/reyzzxx", "CUSTOM:https://paypal.me/reyzzx"]
discussionCount: 1
---

A mobile network monitor for Android that reads straight from the modem.

[efira.app](https://efira.app) &nbsp;·&nbsp; [Download](https://github.com/reyzzxx/efira/releases/latest) &nbsp;·&nbsp; [Log viewer](https://github.com/reyzzxx/efira/blob/HEAD/viewer) &nbsp;·&nbsp; [What's new](https://github.com/reyzzxx/efira/blob/HEAD/CHANGELOG.md) &nbsp;·&nbsp; [Telegram](https://t.me/mtbtoolapp/2606)

> **Note**
>
> Efira is in beta: some parts are unfinished, and you may run into bugs. Reports are welcome in
> [Issues](https://github.com/reyzzxx/efira/issues) or in the [Telegram discussion](https://t.me/mtbtoolapp/2606).

## What it reads

| With | On | Efira reads |
|---|---|---|
| **Root** | Qualcomm, Samsung Exynos, Google Tensor, MediaTek; UNISOC(?) | The modem's own diagnostics |
| **Shizuku**, no root | Samsung with Exynos or Snapdragon, UNISOC, MediaTek phones with a built-in modem logger (Xiaomi, vivo, Samsung) | The modem's own log, live: carriers, speeds, signalling and calls |
| | Other phones | The carriers in use and radio events |
| **Neither** | Any phone | What Android reports, through [NetMonster Core](https://github.com/mroczis/netmonster-core) |
