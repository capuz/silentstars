---
repo: "kaixin88/kuaiying"
name: "kuaiying"
description: "A film and TV aggregate search and automatic series-tracking tool installed on a NAS. It searches Douban and multiple cloud drive resources at once, verifies them, then transfers or downloads them. After you track a series, it periodically checks for new episodes and updates automatically."
originalDescription: "装在 NAS 上的影视聚合搜索 + 自动追剧工具：一次搜豆瓣与多个网盘资源，校验后转存/下载；追剧后定时巡检，有新集自动更新。"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/kaixin88/kuaiying"
language: "Python"
languages: ["Python"]
languagePcts: [89]
stars: 13
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-12-05T15:09:29Z"
lastCommitAt: "2026-12-16T02:10:00Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 80
undervaluedScore: 42
maintainers: ["kaixin88"]
openGraphImageUrl: "https://opengraph.githubassets.com/24b6710ea3963558e49fe28920e5afff33a1e6d25e5d4adf8520506cc594054f/kaixin88/kuaiying"
---

# Kuaiying Auto Series Tracker

A film and TV aggregate search and automatic series-tracking tool installed on your own NAS. It puts Douban movies, multiple cloud drive resources, and download tasks in one web page.

**Supported cloud drives: Quark, Baidu, Guangya.** Quark and Baidu authorize with a QR code scan or a Cookie. Baidu supports only QR scan and Cookie. Official account and password login is blocked by captcha and phone binding, so it has been removed. Guangya requires Node.js 20+ on the NAS and uses QR code scanning with the official client. All three drives can be used as the receiving drive. Guangya does not yet support deleting cloud files, so you need to delete them manually in the client.

You can do everything from the web page: **search Douban → view available drive resources → transfer or download → series tracking automatically fills in new episodes**. You don't need to install a client on your phone or computer. Configuration, authorization, and task records all stay on the NAS itself.
