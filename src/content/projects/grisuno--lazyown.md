---
repo: "grisuno/LazyOwn"
name: "LazyOwn"
description: "1101 CLI commands. Multi-operator C2. 838 MCP tools for AI agents. The First OSS C2 with Linux native c BOF support + built-in YARA/Nuclei marketplaces."
readmeQualityOk: true
url: "https://github.com/grisuno/LazyOwn"
homepage: "https://grisuno.github.io/LazyOwn/"
language: "Python"
languages: ["Python"]
languagePcts: [84]
topics: ["pentesting-tools", "assistant-cli", "interactive", "metadata-extraction", "nmap-scan", "reverse-shell", "suid-enumeration", "implants", "c2-ai-powered", "autonomous-agents"]
stars: 312
forks: 66
openIssues: 0
closedIssues: 5
watchers: 12
contributors: 5
recentReleases: 0
createdAt: "2024-05-21T04:00:51Z"
lastCommitAt: "2026-12-20T14:51:49Z"
lastReleaseAt: "2024-06-20T10:21:30Z"
status: "thriving"
tags: ["solo_builder", "funded", "community_hub"]
healthScore: 100
undervaluedScore: 41
maintainers: ["grisuno", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/b4831e060c4ced90110a2f4f24268923ffd0cc30f82742c13e2887808b8881b5/grisuno/LazyOwn"
fundingLinks: ["PATREON:https://patreon.com/LazyOwn", "KO_FI:https://ko-fi.com/grisuno", "CUSTOM:https://github.com/grisuno/LazyOwn", "CUSTOM:https://grisuno.github.io/LazyOwn/", "CUSTOM:https://www.reddit.com/r/LazyOwn/", "CUSTOM:https://web.facebook.com/profile.php?id=61560596232150"]
discussionCount: 98
---

# LazyOwn RedTeam Framework v0.5.4

LazyOwn is an authorized red-team framework and purple-team validation lab:
operator CLI and C2, AI-assisted autonomy under explicit contracts, defensive
detection artifacts, repeatable gyms and an evidence-first EDR measurement
oracle. It is for authorized penetration tests, isolated labs and assets you
own or have written permission to test.

This page describes **v0.5.4**. Counts and capability claims are checked
against source and tests in this repository; the expansion of each claim is
in [`docs/capability-matrix.md`](https://github.com/grisuno/LazyOwn/blob/HEAD/docs/capability-matrix.md) and security
status is in [`docs/security-posture.md`](https://github.com/grisuno/LazyOwn/blob/HEAD/docs/security-posture.md).

## Start here

| Try in 60 seconds | Golden path | Autonomous loop |
|---|---|---|
| `docker run -it ghcr.io/grisuno/lazyown:latest` | `ping > lazynmap > auto_populate > facts_show > recommend_next` | `auto_loop --target 10.10.11.5` |

```bash
curl -fsSL https://raw.githubusercontent.com/grisuno/LazyOwn/main/bootstrap.sh -o /tmp/bootstrap.sh \
  && bash /tmp/bootstrap.sh
```

Or from a checkout:
