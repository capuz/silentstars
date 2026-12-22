---
repo: "suirindo/agent-role-contracts"
name: "agent-role-contracts"
description: "Catch out-of-scope coding-agent tasks, declared self-review, and stale handoffs before execution. Offline, model-agnostic Node.js CLI."
readmeQualityOk: true
url: "https://github.com/suirindo/agent-role-contracts"
homepage: "https://netsujo.jp/en/products/agent-role-contracts"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [98]
topics: ["agent-governance", "ai-agents", "cli", "developer-tools", "multi-agent", "nodejs", "validation", "workflow", "agent-handoffs", "coding-agents"]
stars: 11
forks: 0
openIssues: 21
closedIssues: 18
watchers: 0
contributors: 3
recentReleases: 5
createdAt: "2026-09-30T06:35:51Z"
lastCommitAt: "2026-12-20T14:26:25Z"
lastReleaseAt: "2026-11-04T03:51:45Z"
status: "thriving"
tags: ["solo_builder", "needs_contributors", "hidden_gem", "funded", "release_machine"]
healthScore: 86
undervaluedScore: 52
maintainers: ["suirindo", "claude"]
openGraphImageUrl: "https://opengraph.githubassets.com/e711c574502648df749a5becd004ba12e654f6eca108d9bee6c944932dd1641d/suirindo/agent-role-contracts"
fundingLinks: ["GITHUB:https://github.com/netsujo-inc"]
discussionCount: 1
postedAt: "2026-10-31T07:53:30.293Z"
---

# Agent Role Contracts

[日本語](https://github.com/suirindo/agent-role-contracts/blob/HEAD/README.ja.md)

**Catch out-of-scope agent tasks, self-review, and stale handoffs before execution.**

Choose a starting point: [run the demo](#quick-start--three-minutes), [use the checker in your own repository](https://github.com/suirindo/agent-role-contracts/tree/main/experiments/adoption), or [evaluate a real workflow](https://github.com/suirindo/agent-role-contracts/blob/e84a5a19063bd7bde031dd021da845ec128586a2/experiments/external-evaluation/README.md).

The checker validates declarations. A PASS does not grant execution permission.

In the [recorded T4 results](https://github.com/suirindo/agent-role-contracts/blob/e84a5a19063bd7bde031dd021da845ec128586a2/experiments/external-evaluation/acs-conformance/README.md), changing only a fictional tool definition left the declared subject unchanged. The binding check passed. As expected, it did not detect the external change (`EXPECTED_MISS`). At the resource server, compare the actual operation and parameters with what the user confirmed and the authorization permits. The offline example does not test that step.
