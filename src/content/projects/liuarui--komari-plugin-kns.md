---
repo: "liuarui/komari-plugin-kns"
name: "komari-plugin-kns"
description: "Komari Server plugin for managing OneBox proxy nodes on Linux and publishing token-protected Clash/Mihomo, sing-box, V2Ray and multi-client subscription links."
originalDescription: "Komari Server plugin for managing OneBox proxy nodes on Linux and publishing token-protected Clash/Mihomo, sing-box, V2Ray and multi-client subscription links."
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/liuarui/komari-plugin-kns"
language: "JavaScript"
languages: ["JavaScript", "HTML"]
languagePcts: [69, 30]
stars: 16
forks: 5
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 10
createdAt: "2026-11-08T06:19:05Z"
lastCommitAt: "2026-12-23T10:41:26Z"
lastReleaseAt: "2026-11-11T07:01:01Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 76
undervaluedScore: 48
maintainers: ["liuarui"]
openGraphImageUrl: "https://opengraph.githubassets.com/dfe73195128d3f7de7dcb5be9715ee8e8180e24c10ddd234510c3186f5ff7974/liuarui/komari-plugin-kns"
---

# Komari KNS: OneBox Nodes and Subscriptions

Komari KNS is the node management and subscription plugin for Komari. You can view machines, manage OneBox nodes, check remote tasks, and generate subscription links for different clients on a single page.

[🖥️ Workbench](#workbench) · [🚀 Install](#install-node) · [🔄 Claim](#claim-node) · [📋 Tasks](#task-status) · [🔗 Subscriptions](#subscriptions) · [🛡️ Security](#security)

## 🔌 About OneBox

OneBox is responsible for installing and running proxy nodes on Linux machines; KNS centrally manages these nodes through Komari and generates subscriptions. See the [OneBox project introduction and usage documentation](https://github.com/liuarui/onebox).

> The diagram below is an operational illustration. Do not publicly share subscription addresses, machine addresses, or node credentials.

```mermaid
flowchart LR
  A[Admin browser] --> B[Komari / KNS]
  B --> C[Komari Agent]
  C --> D[OneBox CLI]
  D --> E[Shared sing-box Runtime]
  D -. Tsubasa .-> T[Standalone tsubasa-tun Runtime]
  B --> F[Subscription endpoint]
  F -. optional .-> G[External SubConverter]
```
