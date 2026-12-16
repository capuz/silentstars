---
repo: "AstrBotDevs/astrbot-sdk"
name: "astrbot-sdk"
description: "ALMOST DONE"
readmeQualityOk: true
url: "https://github.com/AstrBotDevs/astrbot-sdk"
language: "Python"
languages: ["Python"]
languagePcts: [100]
stars: 13
forks: 5
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 11
recentReleases: 0
createdAt: "2025-11-10T16:23:57Z"
lastCommitAt: "2026-12-15T17:51:50Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 65
undervaluedScore: 63
maintainers: ["Soulter"]
openGraphImageUrl: "https://opengraph.githubassets.com/1fcfe1897f0fa95223099b1925f5aca2b76254a6e69008e4caf8a06fb51a26b4/AstrBotDevs/astrbot-sdk"
---

# AstrBot SDK

This package contains the public API and transport-independent runtime used by
AstrBot SDK plugins.

This alpha requires Python 3.12+. The Runner's installed `astrbot-sdk` version
must satisfy both the Host's supported range and the plugin's `runtime.sdk_version`.
The [Hello plugin](https://github.com/AstrBotDevs/astrbot-sdk/tree/main/examples/hello)
accepts `>=0.0.1a1,<0.1`. The Host and Runner negotiate RPC protocol v1 separately.

The current minimum implementation includes:
