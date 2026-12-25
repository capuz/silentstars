---
repo: "Vardven/xiaomi-community-auto"
name: "xiaomi-community-auto"
description: "某米社区 task automation: a Cloudflare Workers dashboard with QR-code login for multiple accounts, scheduled automatic completion of mini-program check-ins, post browsing, and radish-pulling (拔萝卜)."
originalDescription: "某米社区任务自动化：Cloudflare Workers 面板扫码登录多账号，定时自动完成小程序签到、浏览帖子、拔萝卜"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/Vardven/xiaomi-community-auto"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [83]
topics: ["automation", "checkin", "cloudflare-workers", "docker", "nas", "self-hosted", "xiaomi", "xiaomi-community"]
stars: 6
forks: 2
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-12-15T20:08:34Z"
lastCommitAt: "2026-12-25T03:51:43Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 90
undervaluedScore: 51
maintainers: ["Vardven"]
openGraphImageUrl: "https://opengraph.githubassets.com/14ebf3e985e63159dc85367d15cdf7ee46fea6b359203f1b1577bc54ffef58bf/Vardven/xiaomi-community-auto"
---

# 社区任务自动化

A self-hosted **community task automation dashboard**: scan QR codes in the web dashboard to log in to multiple accounts, set a random daily execution time window for each account, and at the scheduled time automatically complete daily check-ins, mini-program check-ins, post browsing, radish-pulling and other tasks, accumulating growth points and coins. All data is stored only on your own device or in private storage.

> Recommended deployment: on a home NAS / always-on device. Requests go over the home broadband network, which looks most like a normal user and carries the lowest risk-control risk. Cloudflare Workers deployment is also supported (datacenter network, comparatively higher risk).
