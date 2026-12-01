---
repo: "nicokempe/secscore"
name: "secscore"
description: "🔍 PoC that enriches CVEs from public sources (NVD, EPSS, CISA, ExploitDB) and returns a time-aware SecScore for practical prioritization."
readmeQualityOk: true
url: "https://github.com/nicokempe/secscore"
homepage: "https://secscore.net/"
language: "TypeScript"
languages: ["TypeScript", "Vue"]
languagePcts: [70, 29]
topics: ["cvss", "nitro", "nuxt", "security", "typescript", "vulnerability-management", "secscore", "threat-scoring"]
stars: 15
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2025-09-26T13:50:15Z"
lastCommitAt: "2026-12-01T11:59:56Z"
status: "thriving"
tags: ["hidden_gem", "funded"]
healthScore: 85
undervaluedScore: 34
maintainers: ["nicokempe"]
openGraphImageUrl: "https://opengraph.githubassets.com/65cd73065c03197e6a46b9b4efecbab711d89856b538d6664188e689df9f522d/nicokempe/secscore"
fundingLinks: ["GITHUB:https://github.com/nicokempe"]
discussionCount: 0
---

## Description

This Security Score Proof of Concept is a lightweight Nuxt + Nitro web app that lets you paste any CVE ID and returns a time-aware threat score (SecScore) enriched with public signals (NVD, EPSS, CISA KEV, ExploitDB, OSV). After reading the paper [SecScore: Enhancing the CVSS Threat Metric Group with Empirical Evidences](https://arxiv.org/abs/2405.08539) and searching for an open, usable proof-of-concept I could not find one that matched the paper’s approach or my practical needs, so I decided to build this PoC to experiment with the model, combine it with real public feeds, and adapt the scoring and UX for realistic vulnerability prioritization. The project intentionally avoids a database (using Nitro caching and routeRules), exposes a simple UI and API, and keeps the model, parameters and evidence fully transparent for reproducible research and extension.
