---
repo: "NZNL31/Shadowrocket-Ad-DNS-Leak-Rules"
name: "Shadowrocket-Ad-DNS-Leak-Rules"
description: "Shadowrocket rules: ad filtering with DNS information protection."
originalDescription: "Shadowrocket 规则，Ad广告过滤兼容DNS信息保护。"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/NZNL31/Shadowrocket-Ad-DNS-Leak-Rules"
homepage: "https://nznl31.github.io/Shadowrocket-Ad-DNS-Leak-Rules/"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["adblock", "dns", "proxy", "shadowrocket", "v2ray"]
stars: 35
forks: 6
openIssues: 0
closedIssues: 3
watchers: 0
contributors: 1
recentReleases: 1
createdAt: "2025-08-25T08:09:53Z"
lastCommitAt: "2026-12-28T07:55:41Z"
lastReleaseAt: "2026-11-13T18:43:30Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 90
undervaluedScore: 65
maintainers: ["github-actions[bot]", "NZNL31"]
openGraphImageUrl: "https://opengraph.githubassets.com/5ce49fbd13baf65ac0e8334b1c7a0c08d67e6e2e22099e7cc85b50ca103ad198/NZNL31/Shadowrocket-Ad-DNS-Leak-Rules"
---

> **Important**
>
> **2026-11-14 Architecture adjustment (v2.1.0)**: Fixed three issues that actually affect usage.
>
> - **Telegram / Disney+ / Prime Video / Amazon were mistakenly configured as direct connections**; they now go through the proxy again (added `proxy.list`).
> - **IP rules in the rule set were the source of DNS leaks**: clients resolve domains in advance to match IP rules. All IP rules have been removed from the rule set and now remain only at the end of the configuration, with `no-resolve`.
> - **DNS switched back to DoH** (`223.5.5.5` / `1.12.12.12`, IP literals), no longer using the system DNS.
>
> The subscription URL is unchanged; updating the subscription takes effect immediately. If you forked this project, please Sync your fork, otherwise your copy still has the old logic.

## Eliminating ad annoyance while resolving the DNS leak issue that Shadowrocket may have in config mode

Based on the [Shadowrocket-ADBlock-Rules-Forever](https://github.com/Johnshall/Shadowrocket-ADBlock-Rules-Forever) project, combined with the `a-nomad.conf` designed by colin-chang for personal optimization. **Rules are automatically updated daily at 09:00 Beijing time.**
