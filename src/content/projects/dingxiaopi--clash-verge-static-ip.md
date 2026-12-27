---
repo: "dingxiaopi/clash-verge-static-ip"
name: "clash-verge-static-ip"
description: "Clash Verge Rev desktop static IP traffic-splitting script, supports X, AI and YouTube traffic splitting and automatic node selection"
originalDescription: "Clash Verge Rev 电脑版静态 IP 分流脚本，支持 X、AI 和 YouTube 分流及自动选线"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/dingxiaopi/clash-verge-static-ip"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [100]
stars: 155
forks: 34
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 1
recentReleases: 0
createdAt: "2026-11-14T03:24:34Z"
lastCommitAt: "2026-12-27T15:42:41Z"
status: "newborn"
tags: []
healthScore: 72
undervaluedScore: 8
maintainers: ["dingxiaopi"]
openGraphImageUrl: "https://opengraph.githubassets.com/47a3d5bfbc586046dae9acf1cd8ff03f858f733de57c080910b75b5525ed7bea/dingxiaopi/clash-verge-static-ip"
---

# Clash Verge Static IP Traffic Splitting

For Clash Verge Rev on desktop. Connect an HTTP or SOCKS5 static proxy through your own proxy subscription to provide a fixed exit for services such as X, ChatGPT, Claude, Gemini, etc.

| Traffic | Exit |
| --- | --- |
| X (including video), ChatGPT, Claude, Gemini, Cursor and other domains listed in the script | Static proxy |
| YouTube (including video, API and images) | Regular proxy |
| Douyin, WeChat, Xiaohongshu, Bilibili and other common domestic services, `.cn` and GeoSite CN domains | Resolved via domestic DNS, direct connection |
| Mainland China IPs not matched by the rules above | GeoIP CN direct connection |
| Other traffic | Prefer the subscription's own rules; proxy fallback uses regular auto-select |

[View FAQ (static chain timeouts, wrong exit IP, etc.)](#常见问题)

## Adjusting as Needed

This script provides a traffic-splitting approach of 'subscription nodes as a front hop, then connect to a static proxy'. The rules above can serve as a starting point; you can adjust them based on your subscription, static proxy and daily usage.
