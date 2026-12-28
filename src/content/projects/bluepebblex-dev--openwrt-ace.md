---
repo: "bluepebblex-dev/openwrt-ace"
name: "openwrt-ace"
description: "ACE — Cloudflare WARP / AmneziaWG / MASQUE client. The Go engine runs directly on the router, with whole-home TUN takeover and a LuCI interface (same design as the macOS desktop client)."
originalDescription: "ACE — Cloudflare WARP / AmneziaWG / MASQUE 客户端，Go 引擎直接跑在路由器上，整屋 TUN 接管 + LuCI 界面（与 macOS 桌面端同构）"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/bluepebblex-dev/openwrt-ace"
language: "Go"
languages: ["Go"]
languagePcts: [78]
topics: ["amneziawg", "cloudflare-warp", "golang", "immortalwrt", "luci", "masque", "mihomo", "openwrt", "openwrt-package", "tun"]
stars: 9
forks: 1
openIssues: 1
closedIssues: 1
watchers: 0
contributors: 1
recentReleases: 10
createdAt: "2026-11-18T11:07:38Z"
lastCommitAt: "2026-12-28T07:58:59Z"
lastReleaseAt: "2026-11-19T07:02:08Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 88
undervaluedScore: 52
maintainers: ["bluepebblex-dev"]
openGraphImageUrl: "https://opengraph.githubassets.com/c62e266662db70dbabfcc6517369b4d1f2a93bfee623f191f88da7036396d65d/bluepebblex-dev/openwrt-ace"
---

# ACE for OpenWrt

**Put your whole home network into one router: Cloudflare WARP as a whole-home exit, connected with one click**

[安装](#安装) · [首次连接](#首次连接两步走) · [界面](#界面) · [视觉](#视觉符号从橙色待命到青绿就绪) · [协议](#支持的协议) · [设计取舍](#设计取舍) · [排障](#排障) · [上游与致谢](#上游与致谢)

> This project is the OpenWrt router edition of [usque-app](https://github.com/GeorgeXie2333/usque-app). Thanks to the upstream authors and contributors. For the **Android / Windows / macOS / Linux** versions, download directly from the [upstream Releases](https://github.com/GeorgeXie2333/usque-app/releases). For iOS, see [usque-ios](https://github.com/huangyebiaoke/usque-ios). See [上游与致谢](#上游与致谢) for details.

## Why ACE

If you have tinkered with proxy plugins on OpenWrt, you have probably run into these:
