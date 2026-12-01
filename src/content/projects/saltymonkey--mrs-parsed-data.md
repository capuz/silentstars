---
repo: "SaltyMonkey/mrs-parsed-data"
name: "mrs-parsed-data"
description: "Routing rules (.mrs and .yaml). Features daily updated lists for popular Services, Ads, Badware, NSFW, Bypass, and some IP CIDRs parsed from well-known sources."
readmeQualityOk: true
url: "https://github.com/SaltyMonkey/mrs-parsed-data"
language: "Python"
languages: ["Python"]
languagePcts: [100]
stars: 5
forks: 0
openIssues: 1
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2025-05-27T21:39:13Z"
lastCommitAt: "2026-12-01T12:00:38Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 70
undervaluedScore: 64
maintainers: ["SaltyMonkey"]
openGraphImageUrl: "https://opengraph.githubassets.com/909c39ba29769aca4373ed69cd63033274fdc625b45c3903d9f98703e9a35dec/SaltyMonkey/mrs-parsed-data"
---

# MRS Parsed Data

A collection of automatically parsed and converted routing rules (`.mrs` and `.yaml` formats). These rulesets are automatically updated daily.

## Usage Example

You can use these rulesets directly in your client's configuration via the provided jsDelivr CDN links.

**Mihomo `rule-providers` example:**

```yaml
rule-providers:
  youtube:
    type: http
    behavior: domain
    format: mrs
    path: ./rules/youtube.mrs
    url: "https://cdn.jsdelivr.net/gh/saltymonkey/mrs-parsed-data/services/youtube.mrs"
    interval: 86400

rules:
  - RULE-SET,youtube,PROXY
```

## Table of Contents

- [Services](#services)
- [ADS](#ads)
- [NSFW](#nsfw)
- [Badware](#badware)
- [Categories](#categories)
- [Subnets](#subnets)
- [Credits](#credits)
