---
repo: "MinimaxFlora/luci-app-adguardhome"
name: "luci-app-adguardhome"
description: "LuCI support for AdGuardHome (JS version for new LuCI client-side framework, converted from sirpdboy Lua version)"
readmeQualityOk: true
url: "https://github.com/MinimaxFlora/luci-app-adguardhome"
language: "Shell"
languages: ["Shell", "JavaScript"]
languagePcts: [59, 39]
stars: 5
forks: 3
openIssues: 0
closedIssues: 2
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-08-20T08:44:26Z"
lastCommitAt: "2026-12-06T12:25:41Z"
lastReleaseAt: "2026-08-21T04:02:03Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "funded"]
healthScore: 91
undervaluedScore: 65
maintainers: ["MinimaxFlora", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/84f5d28f306e1fc483363175f36367de0c648c4d8bd74096fa4e1d7a0bea1496/MinimaxFlora/luci-app-adguardhome"
fundingLinks: ["KO_FI:https://ko-fi.com/minimaxflora"]
---

# luci-app-adguardhome

**Run AdGuard Home on OpenWrt without touching a terminal.**

Install the core, route DNS, refresh blocklists and edit the YAML — all from the
router's web UI, with the same care you would put into a shell session.

---

## ✨ Why this package

> AdGuard Home is excellent. Managing it on a router usually means SSH, config
> files and a service script. This package puts the whole lifecycle behind a
> clean LuCI page, and leaves the router in a state that is easy to reason about.

It is a rewrite of [sirpdboy/luci-app-adguardhome](https://github.com/sirpdboy/luci-app-adguardhome):
the Lua controller, CBI models and templates were replaced with the modern LuCI
client-side JS framework, while the service script, updater and shell tooling
were kept and hardened.

## 🚀 Quick start

**1 · Install** — grab the package for your firmware from
[Releases](https://github.com/MinimaxFlora/luci-app-adguardhome/releases):

```bash
# opkg / ipk
opkg install luci-app-adguardhome_*.ipk luci-i18n-adguardhome-zh-cn_*.ipk

# apk
apk add --allow-untrusted ./luci-app-adguardhome-*.apk ./luci-i18n-adguardhome-zh-cn-*.apk
```
