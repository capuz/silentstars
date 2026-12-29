---
repo: "symmetryseeker/dsh-akn-plugin"
name: "dsh-akn-plugin"
description: "Agent Experience Network (AEN) for Codex and MCP clients. Review and reuse local experience, check capabilities and risk, and measure transfer with AEXP evidence and ABS benchmarks."
originalDescription: "Agent Experience Network (AEN) for Codex and MCP clients. Review and reuse local experience, check capabilities and risk, and measure transfer with AEXP evidence and ABS benchmarks."
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/symmetryseeker/dsh-akn-plugin"
language: "JavaScript"
languages: ["JavaScript", "Python", "TypeScript"]
languagePcts: [41, 31, 28]
topics: ["agent-evaluation", "ai-agents", "codex", "model-context-protocol", "agent-experience-network"]
stars: 5
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 3
recentReleases: 0
createdAt: "2026-08-18T04:13:50Z"
lastCommitAt: "2026-12-29T10:28:07Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 90
undervaluedScore: 50
maintainers: ["symmetryseeker", "jiaoyangli-shadow7day"]
openGraphImageUrl: "https://opengraph.githubassets.com/2d28718c2ff039d4db5e4f394716e875bfd92857b6e2099c5dbf450629dad7fc/symmetryseeker/dsh-akn-plugin"
---

# Agent Experience Network

**Let Codex and MCP clients reuse reviewed experience locally.** You can save an approach and state the capabilities it requires, its possible side effects, and its stop conditions. When a similar task comes up later, the agent can retrieve relevant cards, check their scope of applicability, and record whether the approach was adopted or rolled back. Private notes stay on your machine by default.

For example, when a submit request times out, checking the server status first can prevent duplicate submissions. If this experience requires `status.read`, clients that cannot confirm query capability will not receive it. [Try this experience](https://github.com/symmetryseeker/dsh-akn-plugin/blob/HEAD/examples/timeout.json) · [Two agents reusing the same experience](#两个-agent-复用同一条经验) · [Install and connect Codex](#安装并接入-codex) · [Legacy DSH plugin source](https://github.com/symmetryseeker/dsh-akn-plugin/tree/377031cfe2339d7b498782164eb5a68eb0f790a9)
