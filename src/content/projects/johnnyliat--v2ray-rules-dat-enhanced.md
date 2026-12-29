---
repo: "johnnyliat/v2ray-rules-dat-enhanced"
name: "v2ray-rules-dat-enhanced"
description: "Smart split-routing rules for v2rayN / v2rayNG covering domestic and overseas traffic: domestic sites connect directly, overseas sites go through a proxy, and ads are blocked. Google and overseas AI go through the proxy, game downloads prefer a direct connection, and sites whose domains are not in the list are then judged by IP. Supports both Xray and sing-box cores. The desktop version provides three routing presets, and the routing data is checked for updates daily."
originalDescription: "v2rayN / v2rayNG 国内外智能分流规则，国内直连、境外代理、广告拦截。Google 与境外 AI 走代理，游戏下载优先直连，未收录的网站按 IP 再判断。支持 Xray 与 sing-box 双内核，电脑版提供三套路由预设，分流数据每日检查更新。"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/johnnyliat/v2ray-rules-dat-enhanced"
homepage: "https://github.com/johnnyliat/v2ray-rules-dat-enhanced"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["adblock", "diversion", "dns", "doh", "routing", "v2rayn", "windows", "android", "v2rayng"]
stars: 96
forks: 11
openIssues: 0
closedIssues: 1
watchers: 0
contributors: 1
recentReleases: 10
createdAt: "2026-12-09T10:27:04Z"
lastCommitAt: "2026-12-29T14:35:48Z"
lastReleaseAt: "2026-12-29T12:55:23Z"
status: "newborn"
tags: ["hidden_gem", "release_machine"]
healthScore: 90
undervaluedScore: 41
maintainers: ["johnnyliat", "github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/c11d174a8900c83632972463925f4161d00e9d5259380df556169422d8631db9/johnnyliat/v2ray-rules-dat-enhanced"
---

Google and overseas AI use the proxy by default, game downloads prefer a direct connection, and sites whose domains are not in the list are then judged by IP.<br>
  The desktop v2rayN supports Xray and sing-box, the Android v2rayNG can import by direct copy-paste, and the routing data is updated automatically every day.

---

## Quick start for desktop v2rayN

Open **v2rayN → Settings → Parameter Settings → v2rayN Settings**, find the three items below, and paste each address into the corresponding field. Keep `{0}` and `{1}` as they are; you don't need to fill in any numbers yourself.

The first two addresses are used to download the domain and IP lists, and the third is used to import the routing rules. **Fill in all three** so you won't need to change addresses when you switch cores later.

**Geo file source** (Xray uses `.dat`)

```text
https://github.com/johnnyliat/v2ray-rules-dat-enhanced/releases/latest/download/{0}.dat
```

**sing-box ruleset file source** (sing-box / TUN uses `.srs`)

```text
https://raw.githubusercontent.com/johnnyliat/v2ray-rules-dat-enhanced/release/sing-box/rule-set-{0}/{1}.srs
```

**Routing ruleset source**
