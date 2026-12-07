---
repo: "byx020119/Shadowrocket-Siri"
name: "Shadowrocket-Siri"
description: "Siri 2 (Apple Intelligence / ChatGPT), Siri 3 (Siri AI) and common software proxy rules"
originalDescription: "Siri 2（Apple Intelligence / ChatGPT）、Siri 3（Siri AI）与常用软件代理规则"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/byx020119/Shadowrocket-Siri"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["apple-intelligence", "siri-ai", "proxy", "shadowsocks", "muse", "telegram"]
stars: 23
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-08-26T16:40:58Z"
lastCommitAt: "2026-12-07T14:05:08Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 80
undervaluedScore: 12
maintainers: ["byx020119", "github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/8b9c4c5d8f273a5a59a1c41cb308a09e73aa6929b32b350d10492b05f6c00269/byx020119/Shadowrocket-Siri"
---

# Shadowrocket Siri / Muse / Telegram / Claude Rules

Exports Apple Intelligence / Siri / Meta Muse / Telegram push / Claude (Anthropic) traffic with Shadowrocket on mainland China networks.
Rebuilds the full configuration daily based on the [Johnshall](https://github.com/Johnshall/Shadowrocket-ADBlock-Rules-Forever) whitelist plus ad blocking. US or Singapore residential nodes are recommended.

## Recommended: Combined Rules (import everything at once)

Covers: Siri 2 + Siri 3 (Siri AI) + Meta Muse + Telegram push + Claude

```
https://raw.githubusercontent.com/byx020119/Shadowrocket-Siri/main/configs/sr_top500_whitelist_ad_all.conf
```

Shadowrocket: Configuration → **+ → Download from URL** → paste or scan the QR code → **Use Configuration**.

### Telegram Push Instructions

After using these rules, Telegram push works normally.

**Test results (2026-11-17)**:
- **No need** to enable "Include All Networks" or "Include APNs" to receive push notifications normally.
- Enabling "Include All Networks" causes Apple Watch network connection problems.
- It is recommended to keep both of these switches turned off.

---
