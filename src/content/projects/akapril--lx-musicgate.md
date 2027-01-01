---
repo: "akapril/LX-MusicGate"
name: "LX-MusicGate"
description: "An OpenSubsonic music gateway centered on LX (Luoxue) custom music source scripts, with pluggable support for multiple sources. Compatible with clients such as 音流, Symfonium, and Feishin. Supports Docker/NAS and Cloudflare Workers + D1."
originalDescription: "以 LX（洛雪）自定义音源为核心、支持可插拔多音源的 OpenSubsonic 音乐网关（兼容音流、Symfonium、Feishin 等客户端，支持 Docker/NAS 与 Cloudflare Workers + D1）"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/akapril/LX-MusicGate"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [100]
stars: 6
forks: 3
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-12-29T03:03:20Z"
lastCommitAt: "2027-01-01T11:41:05Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 80
undervaluedScore: 54
maintainers: []
openGraphImageUrl: "https://opengraph.githubassets.com/e25d61733a2a1e64d11028051a131fc84058de4e7677b6d92cc019570650583c/akapril/LX-MusicGate"
---

# LX-MusicGate

Connects LX (Luoxue) custom music source scripts (`.js`) to Subsonic / OpenSubsonic players. Supports multiple users, search-and-request playback, synced lyrics, daily recommendations, personal radio, and subscribing to public NetEase Cloud Music playlists. Optionally connects to a local music library and WebDAV.

**Listen online with a NAS**: Follow the [NAS deployment guide](https://github.com/akapril/LX-MusicGate/blob/HEAD/docs/nas.md) to start the service, then open `/settings` on your phone through [Tailscale Serve](https://github.com/akapril/LX-MusicGate/blob/HEAD/docs/tailscale.md#serve-私网访问). Log in with the main account `lx`, import trusted LX scripts you are authorized to use under "Music source management," and enable "Custom source online playback." Copy the dashboard's private network root address into your player. No music files are needed.

[One-click deployment](#一键部署) · [Connect a player](#连接播放器) · [Admin dashboard](#管理后台) · [Playlists and backup](#歌单与备份) · [Playback diagnostics](#播放诊断) · [Development and testing](#目录与入口)
