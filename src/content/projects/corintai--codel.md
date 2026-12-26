---
repo: "corintai/Codel"
name: "Codel"
description: "A YAML-based decision language and Rust policy engine for risk management, fraud prevention, security, and AI agent governance."
readmeQualityOk: true
url: "https://github.com/corintai/Codel"
homepage: "https://corint.ai/codel"
language: "Rust"
languages: ["Rust"]
languagePcts: [83]
topics: ["agent-security", "ai-agents", "ai-governance", "authorization", "business-rules", "decision-engine", "dsl", "fraud-detection", "fraud-prevention", "policy-as-code"]
stars: 9
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 3
recentReleases: 4
createdAt: "2026-11-02T05:17:36Z"
lastCommitAt: "2026-12-26T10:31:09Z"
lastReleaseAt: "2026-12-25T04:12:29Z"
status: "newborn"
tags: ["hidden_gem"]
healthScore: 90
undervaluedScore: 55
maintainers: ["yikebocai", "corintai"]
openGraphImageUrl: "https://opengraph.githubassets.com/dfe83b5ae58393caa5de96d5da1df46115105f588cf659ab2b85b0ab4f34a7a8/corintai/Codel"
---

Codel is an open-source decision language and Rust engine. People and AI
agents write YAML policies that specify what data to fetch, which rules
to apply and what action to request. Run the same policy in the CLI and
your application to decide whether to approve a loan, challenge a login
or let an agent spend a budget.

[Install](#install-the-cli) · [First decision](#run-your-first-decision) · [CLI test cases](#try-codel-in-your-terminal) · [Web Playground](#try-codel-playground) · [Plugins](#edit-drools-rules-with-codel) · [Documentation](https://github.com/corintai/Codel/blob/HEAD/docs/README.md) · [Specification](https://github.com/corintai/Codel/blob/HEAD/spec/README.md) · [简体中文](https://github.com/corintai/Codel/blob/HEAD/docs/guides/quickstart-zh.md)

## Six core features

1. **AI-native.** Codel is designed for LLMs. AI agents can use the
   [language specification](https://github.com/corintai/Codel/blob/HEAD/spec/0.1/overall.md), [schemas](https://github.com/corintai/Codel/blob/HEAD/spec/0.1/schema/authoring.json)
   and [toolkit](https://github.com/corintai/Codel/blob/HEAD/skills/codel-toolkit/SKILL.md) to generate, edit and test policies.
