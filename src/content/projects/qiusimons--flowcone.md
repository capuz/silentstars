---
repo: "QiuSimons/FlowCone"
name: "FlowCone"
description: "Dual-stack RFC 4787 Full-Cone NAT using eBPF and TCX"
originalDescription: "Dual-stack RFC 4787 Full-Cone NAT using eBPF and TCX"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/QiuSimons/FlowCone"
language: "Rust"
languages: ["Rust"]
languagePcts: [89]
stars: 6
forks: 0
openIssues: 0
closedIssues: 1
watchers: 0
contributors: 1
recentReleases: 3
createdAt: "2026-10-22T09:03:08Z"
lastCommitAt: "2026-12-28T07:59:26Z"
lastReleaseAt: "2026-12-25T08:41:37Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 99
undervaluedScore: 62
maintainers: ["QiuSimons", "github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/e2f210b90884c5872db20b7715636d5373194114b562c86a25fe3f67735c97d5/QiuSimons/FlowCone"
---

# FlowCone

Dual-stack UDP Full-Cone NAT for Linux / OpenWrt based on eBPF TCX.

## Overview

FlowCone performs UDP address translation on the TCX ingress and egress chains of the WAN interface, providing the Endpoint-Independent Mapping and Filtering (EIM/EIF) defined in RFC 4787. The data plane uses `aya-ebpf`, and the daemon uses `aya`.

Supports standalone operation and OpenWrt package installation. On OpenWrt, services are managed by procd, and a LuCI configuration page is provided.
