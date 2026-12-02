---
repo: "chnnic/jiwo-probe"
name: "jiwo-probe"
description: "Jiwo Status Dashboard - Unofficial modified fork of MMWX Probe (Liquid Glass theme / multi-dimensional leaderboards / search / enhanced detail page)"
originalDescription: "鸡窝状态站 - MMWX Probe 非官方魔改 fork（液态玻璃主题/多维榜单/搜索/详情页增强）"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/chnnic/jiwo-probe"
homepage: "https://status.dmit.to/"
language: "TypeScript"
languages: ["TypeScript", "CSS"]
languagePcts: [68, 22]
stars: 35
forks: 73
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 3
recentReleases: 0
createdAt: "2026-08-05T17:44:42Z"
lastCommitAt: "2026-12-01T23:54:01Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "fork_magnet"]
healthScore: 69
undervaluedScore: 48
maintainers: []
openGraphImageUrl: "https://opengraph.githubassets.com/0ede53dc27685e161b03675c3bde65dd2f22e8c02fe1d9d08fa876f452f56082/chnnic/jiwo-probe"
---

# Jiwo Probe（鸡窝状态站）

Unofficial modified fork of the standalone server probe by MiaoMiaoWuX (妙妙屋 X), based on [mmwx-probe](https://github.com/mmwx-group/mmwx-probe) (feature baseline `e6f3a11`, 2026-09-11; later changes are selectively ported to this fork's architecture. As of 2026-10-06, it has integrated multi-day history from the master controller, two-year / three-year / permanent renewal cycles, and adapted Premium Platinum readability and filter bar fixes; it retains Jiwo's custom layout and features and is not equivalent to a full upstream merge).

## Quick Install

The probe does not need to be installed on the server: it is a web page deployed in your own Cloudflare account that reads data from your MiaoMiaoWuX X master controller, and the reporting program on the server is still installed in the master controller as usual. Everything is done on the web, with no need to install Node.js locally; it takes about ten minutes.
