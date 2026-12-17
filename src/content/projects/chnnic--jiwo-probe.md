---
repo: "chnnic/jiwo-probe"
name: "jiwo-probe"
description: "Jiwo Probe (Chicken Nest Status Station) - Unofficial modified fork of the MMWX Probe (liquid glass theme / multi-dimensional leaderboards / search / enhanced detail pages)"
originalDescription: "鸡窝状态站 - MMWX Probe 非官方魔改 fork（液态玻璃主题/多维榜单/搜索/详情页增强）"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/chnnic/jiwo-probe"
homepage: "https://status.dmit.to/"
language: "TypeScript"
languages: ["TypeScript", "CSS"]
languagePcts: [71, 20]
stars: 37
forks: 83
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 3
recentReleases: 0
createdAt: "2026-08-05T17:44:42Z"
lastCommitAt: "2026-12-17T05:29:39Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "fork_magnet"]
healthScore: 69
undervaluedScore: 48
maintainers: []
openGraphImageUrl: "https://opengraph.githubassets.com/15871925b03d1e0a248361b048031dea596a221472de55de795013d5ee16761d/chnnic/jiwo-probe"
---

# Jiwo Probe（鸡窝状态站）

An **unofficial modified fork** of the MiaoMiaoWu X (妙妙屋 X) standalone server probe, based on [mmwx-probe](https://github.com/mmwx-group/mmwx-probe) (feature baseline `e6f3a11`, 2026-09-11; later changes are selectively ported according to this fork's architecture. As of 2026-10-06, it has integrated multi-day history from the master controller, two-year / three-year / permanent renewal cycles, and adapted Premium platinum readability and filter bar fixes. It retains Jiwo's custom layout and features and is not equivalent to a full merge with upstream).

## Quick Install

The probe does not need to be installed on the server. It is a web page deployed in your own Cloudflare account that reads data from your MiaoMiaoWu X master controller; the reporting program on the server is still installed in the master controller as usual. Everything is done through the web interface, with no need to install Node.js locally. It takes about ten minutes.
