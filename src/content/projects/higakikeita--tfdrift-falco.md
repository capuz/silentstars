---
repo: "higakikeita/tfdrift-falco"
name: "tfdrift-falco"
description: "Event-driven Terraform drift detector with Falco integration - Monitor CloudTrail, compare with IaC state, and alert on manual changes"
readmeQualityOk: true
url: "https://github.com/higakikeita/tfdrift-falco"
homepage: "https://tfdrift-falco.vercel.app"
language: "Go"
languages: ["Go", "TypeScript"]
languagePcts: [59, 34]
topics: ["aws", "azure", "cloud-security", "devops", "drift-detection", "falco", "gcp", "infrastructure-as-code", "security", "terraform"]
stars: 25
forks: 3
openIssues: 25
closedIssues: 79
watchers: 0
contributors: 4
recentReleases: 0
createdAt: "2025-11-10T06:40:13Z"
lastCommitAt: "2026-12-29T11:26:24Z"
lastReleaseAt: "2026-07-20T05:30:23Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 84
undervaluedScore: 56
maintainers: ["higakikeita", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/62ae331be3d86feadcd176f21a61a89599b5eb4c1901c02a52ee4ec467e26cb3/higakikeita/tfdrift-falco"
discussionCount: 0
---

# TFDrift-Falco

**Proof of change for Terraform infrastructure, powered by Falco**

> **v0.14.0** (2026-07-20) — OpenTofu support (`auto_import.tool: terraform|tofu`)
> [Release Notes](https://github.com/higakikeita/tfdrift-falco/blob/HEAD/docs/release-notes/v0.14.0.md) | [CHANGELOG](https://github.com/higakikeita/tfdrift-falco/blob/HEAD/CHANGELOG.md) | [Roadmap](https://github.com/higakikeita/tfdrift-falco/blob/HEAD/PROJECT_ROADMAP.md)

**[English]** | [日本語](https://github.com/higakikeita/tfdrift-falco/blob/HEAD/README.ja.md)

---

## What is TFDrift-Falco?

TFDrift-Falco is a **proof-of-change** tool. Terraform declares what *should* exist; the cloud shows what *actually* exists; Falco witnesses *what happened* at runtime. TFDrift-Falco binds those three together so a change can be reconstructed after the fact — not just detected, but **proven**: what changed, who changed it, when, and how the result differs from the declared state.
