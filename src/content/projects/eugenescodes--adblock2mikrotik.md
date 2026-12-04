---
repo: "eugenescodes/adblock2mikrotik"
name: "adblock2mikrotik"
description: "Convert AdBlock filter lists to MikroTik RouterOS DNS adlist format"
readmeQualityOk: true
url: "https://github.com/eugenescodes/adblock2mikrotik"
language: "Python"
languages: ["Python"]
languagePcts: [95]
stars: 6
forks: 1
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 2
recentReleases: 0
createdAt: "2024-11-03T16:55:39Z"
lastCommitAt: "2026-12-04T20:26:29Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 89
undervaluedScore: 72
maintainers: ["eugenescodes", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/0134ceefbd8d5acaca48f3d5351646b7e9d23472f82fd876962225e157097117/eugenescodes/adblock2mikrotik"
---

# adblock2mikrotik

Convert ad-blocking filter lists to MikroTik RouterOS DNS adlist format.

> **Tip**
>
> Ready-to-use URL for RouterOS:

```text
https://eugenescodes.github.io/adblock2mikrotik/hosts.txt
```

## Overview

Transforms popular ad-blocking filter lists (Hagezi) into a compact format
compatible with the MikroTik RouterOS 7.15+ DNS adlist feature. Optimized for
memory-constrained low-resource devices like the
[RB951Ui-2nD hAP](https://mikrotik.com/product/RB951Ui-2nD) (which has 16 MB
storage).

### Sources

| List | Description |
| --- | --- |
| [Hagezi Multi PRO mini](https://github.com/hagezi/dns-blocklists?tab=readme-ov-file#promini) | General ad/tracker blocking |
| [Hagezi TIF mini](https://github.com/hagezi/dns-blocklists?tab=readme-ov-file#tifmini) | Threat intelligence feeds |
