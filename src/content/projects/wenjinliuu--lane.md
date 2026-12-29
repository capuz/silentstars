---
repo: "wenjinliuu/Lane"
name: "Lane"
description: "Nine-platform declarative routing configurations and .mrs/.srs binary rule sets for Stash, Loon, Shadowrocket, Surge, Quantumult X, Egern, FlClash, Clash Verge Rev, and sing-box."
originalDescription: "面向 Stash、Loon、Shadowrocket、Surge、Quantumult X、Egern、FlClash、Clash Verge Rev 与 sing-box 的九端声明式分流配置与 .mrs/.srs 二进制规则集。"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/wenjinliuu/Lane"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["clash", "egern", "loon", "mihomo", "proxy-rules", "quantumult-x", "shadowrocket", "sing-box", "stash", "surge"]
stars: 83
forks: 5
openIssues: 0
closedIssues: 3
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-08-26T05:58:26Z"
lastCommitAt: "2026-12-29T14:35:31Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 99
undervaluedScore: 34
maintainers: ["github-actions[bot]", "wenjinliuu", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/2a09e07dd887f66a5b3226db924b12be38fe3ca6f2a0ec414623f9ec533d3f23/wenjinliuu/Lane"
---

Region-aware smart node selection · 10 precise routing groups · Pure BGP China dual-stack direct connection · Daily automatic sync

---

## Download Configs

Daily builds and two download entry points are published on the [`release`](https://github.com/wenjinliuu/Lane/tree/release) branch. **The same app across operating systems (iOS / macOS / Android / Windows / Linux) shares the same config file**. Just pick it by app name.

| Client | China Accelerated (recommended) | GitHub Raw | Where to enter the subscription node |
| :--- | :---: | :---: | :--- |
| **Stash** <sub>≥ 5.1</sub> | [Download YAML](https://fastly.jsdelivr.net/gh/wenjinliuu/Lane@release/dist-cn/stash/Lane_stash.yaml) | [Download YAML](https://raw.githubusercontent.com/wenjinliuu/Lane/release/dist/stash/Lane_stash.yaml) | `proxy-providers → Subscription1 → url` |
| **Surge** <sub>≥ 5 / 6</sub> | [Download CONF](https://fastly.jsdelivr.net/gh/wenjinliuu/Lane@release/dist-cn/surge/Lane_surge.conf) | [Download CONF](https://raw.githubusercontent.com/wenjinliuu/Lane/release/dist/surge/Lane_surge.conf) | `[Proxy Group] → Subscription1 → policy-path` |
