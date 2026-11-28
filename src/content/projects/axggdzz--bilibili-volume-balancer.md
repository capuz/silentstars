---
repo: "axggdzz/bilibili-volume-balancer"
name: "bilibili-volume-balancer"
description: "A Bilibili web video loudness-balancing extension: measures per EBU R128 and levels the volume across different videos."
originalDescription: "B站网页视频响度均衡扩展：按 EBU R128 测量并拉齐不同视频的音量。"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/axggdzz/bilibili-volume-balancer"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [94]
topics: ["bilibili", "chrome-extension", "ebu-r128", "edge-extension", "loudness", "web-audio"]
stars: 10
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 4
createdAt: "2026-11-22T15:04:48Z"
lastCommitAt: "2026-11-28T12:07:27Z"
lastReleaseAt: "2026-11-28T12:07:50Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 79
undervaluedScore: 22
maintainers: ["axggdzz"]
openGraphImageUrl: "https://opengraph.githubassets.com/dc5828d11f95b910c25f2b55a195e3651bca304e4a15f7c820f8542b7b3ec24b/axggdzz/bilibili-volume-balancer"
---

# B站 Volume Balancer

A Chrome / Edge / Firefox extension that automatically measures the loudness of Bilibili web videos and livestreams, and pulls “this UP host's voice is very quiet, that one's very loud” back to the same level.

[GitHub repository](https://github.com/axggdzz/bilibili-volume-balancer) · [Firefox version (addons.mozilla.org)](https://addons.mozilla.org/firefox/addon/b%E7%AB%99%E9%9F%B3%E9%87%8F%E5%9D%87%E8%A1%A1%E5%99%A8/) · [Download latest Release](https://github.com/axggdzz/bilibili-volume-balancer/releases/latest)

Rather than simply turning the volume up, it measures each video's overall loudness (LUFS) according to **EBU R128 / ITU-R BS.1770**, applies an overall gain, and uses a limiter to protect against peaks. This avoids flattening the video's own dynamic range.
